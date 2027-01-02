import { Router } from 'express';
import { z } from 'zod';
import { requireUser, sha256 } from '../auth.js';
import { transaction } from '../db.js';
import { email, HttpError, id, parse, text } from '../http.js';

// Same rules as the storefront (src/lib/cart.ts), in cents.
const FREE_SHIPPING_ABOVE = 20000;
const SHIPPING_COST = 1500;

const schema = z.strictObject({
  items: z.array(z.strictObject({ id, qty: z.number().int().min(1).max(20) })).min(1).max(50),
  shipping: z.strictObject({ name: text(100), email, address: text(200), city: text(100), zip: text(20) }),
});

const statusSchema = z.strictObject({
  status: z.enum(['pending', 'confirmed', 'shipped', 'delivered', 'cancelled']),
});

const SELECT = `SELECT o.id, o.user_id, o.shipping, o.subtotal_cents, o.shipping_cents, o.total_cents, o.status, o.created_at,
  (SELECT json_agg(json_build_object('product_id', i.product_id, 'title', i.title, 'price_cents', i.price_cents, 'qty', i.qty)
   ORDER BY i.product_id) FROM order_items i WHERE i.order_id = o.id) AS items FROM orders o`;

const formatOrder = (row) => row && ({
  ...row,
  subtotal_cents: Number(row.subtotal_cents),
  total_cents: Number(row.total_cents),
});

export function orderRoutes(pool) {
  const router = Router();
  router.use(requireUser(pool));

  router.post('/', async (req, res) => {
    const key = parse(z.string('Idempotency-Key header is required').min(8).max(100), req.get('Idempotency-Key'));
    const body = parse(schema, req.body);
    // Merge repeated products and sort them: a fixed lock order prevents deadlocks.
    const quantities = new Map();
    for (const item of body.items) {
      const totalQty = (quantities.get(item.id) ?? 0) + item.qty;
      if (totalQty > 20) throw new HttpError(400, `items: Maximum quantity per product is 20 (product ${item.id})`);
      quantities.set(item.id, totalQty);
    }
    const items = [...quantities].sort((a, b) => a[0] - b[0]);
    const hash = sha256(JSON.stringify([items, body.shipping]));

    const result = await transaction(pool, async (db) => {
      // A parallel request with the same key waits here until the first one finishes.
      const inserted = await db.query(
        `INSERT INTO orders (user_id, idempotency_key, request_hash, shipping) VALUES ($1,$2,$3,$4)
         ON CONFLICT (user_id, idempotency_key) DO NOTHING RETURNING id`,
        [req.user.id, key, hash, body.shipping]);

      if (!inserted.rows[0]) {
        const { rows } = await db.query(
          'SELECT id, request_hash FROM orders WHERE user_id = $1 AND idempotency_key = $2', [req.user.id, key]);
        if (rows[0].request_hash !== hash) throw new HttpError(422, 'Idempotency-Key was used for a different order');
        return { status: 200, orderId: rows[0].id };
      }

      const orderId = inserted.rows[0].id;
      let subtotal = 0;
      for (const [productId, qty] of items) {
        const { rows } = await db.query(
          `UPDATE products SET stock = stock - $2 WHERE id = $1 AND stock >= $2 AND NOT deleted
           RETURNING title, price_cents`, [productId, qty]);
        if (!rows[0]) throw new HttpError(409, `Product ${productId} is unavailable or out of stock`);
        await db.query('INSERT INTO order_items VALUES ($1,$2,$3,$4,$5)',
          [orderId, productId, rows[0].title, rows[0].price_cents, qty]);
        subtotal += rows[0].price_cents * qty;
      }
      const shipping = subtotal > FREE_SHIPPING_ABOVE ? 0 : SHIPPING_COST;
      await db.query('UPDATE orders SET subtotal_cents = $2, shipping_cents = $3, total_cents = $4 WHERE id = $1',
        [orderId, subtotal, shipping, subtotal + shipping]);
      return { status: 201, orderId };
    });

    const { rows } = await pool.query(`${SELECT} WHERE o.id = $1`, [result.orderId]);
    res.status(result.status).json({ order: formatOrder(rows[0]) });
  });

  router.get('/', async (req, res) => {
    const page = parse(z.coerce.number().int().min(1).max(100000), req.query.page ?? 1);
    const { rows } = await pool.query(
      `${SELECT} WHERE $1 OR o.user_id = $2 ORDER BY o.id DESC LIMIT 50 OFFSET $3`,
      [req.user.role === 'admin', req.user.id, (page - 1) * 50]);
    res.json({ orders: rows.map(formatOrder), page, hasMore: rows.length === 50 });
  });

  router.get('/:id', async (req, res) => {
    const { rows } = await pool.query(`${SELECT} WHERE o.id = $1 AND ($2 OR o.user_id = $3)`,
      [parse(id, req.params.id), req.user.role === 'admin', req.user.id]);
    if (!rows[0]) throw new HttpError(404, 'Order not found');
    res.json({ order: formatOrder(rows[0]) });
  });

  router.patch('/:id/status', async (req, res) => {
    if (req.user.role !== 'admin') throw new HttpError(403, 'Admin only');
    const orderId = parse(id, req.params.id);
    const { status } = parse(statusSchema, req.body);
    const updated = await pool.query('UPDATE orders SET status = $2 WHERE id = $1 RETURNING id', [orderId, status]);
    if (!updated.rows[0]) throw new HttpError(404, 'Order not found');
    const { rows } = await pool.query(`${SELECT} WHERE o.id = $1`, [orderId]);
    res.json({ order: formatOrder(rows[0]) });
  });
  return router;
}
