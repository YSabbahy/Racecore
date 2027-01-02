import { Router } from 'express';
import { z } from 'zod';
import { requireAdmin, requireUser } from '../auth.js';
import { HttpError, id, parse, text } from '../http.js';

const fields = {
  title: text(150),
  description: text(2000),
  category: z.enum(['gear', 'parts', 'superbikes']),
  subcategory: text(80),
  price_cents: z.number().int().positive().max(100_000_000),
  stock: z.number().int().min(0).max(1_000_000),
};
const createSchema = z.strictObject(fields);
const updateSchema = createSchema.partial().refine((v) => Object.keys(v).length, 'Nothing to update');
const COLUMNS = `id, ${Object.keys(fields).join(', ')}`;

export function productRoutes(pool) {
  const router = Router();
  const admin = [requireUser(pool), requireAdmin];
  const one = (rows) => {
    if (!rows[0]) throw new HttpError(404, 'Product not found');
    return { product: rows[0] };
  };

  router.get('/', async (req, res) => {
    const conditions = ['NOT deleted'];
    const params = [];
    const { category, sub, q, limit, offset } = req.query;

    if (category && ['gear', 'parts', 'superbikes'].includes(String(category))) {
      params.push(String(category));
      conditions.push(`category = $${params.length}`);
    }
    if (sub && String(sub).trim()) {
      params.push(String(sub).trim());
      conditions.push(`subcategory = $${params.length}`);
    }
    if (q && String(q).trim()) {
      params.push(`%${String(q).trim()}%`);
      conditions.push(`(title ILIKE $${params.length} OR description ILIKE $${params.length} OR subcategory ILIKE $${params.length})`);
    }

    let pagination = '';
    if (limit !== undefined) {
      const lim = parse(z.coerce.number().int().min(1).max(200), limit);
      const off = offset !== undefined ? parse(z.coerce.number().int().min(0).max(100000), offset) : 0;
      params.push(lim, off);
      pagination = ` LIMIT $${params.length - 1} OFFSET $${params.length}`;
    }

    const { rows } = await pool.query(
      `SELECT ${COLUMNS} FROM products WHERE ${conditions.join(' AND ')} ORDER BY id${pagination}`,
      params
    );
    res.json({ products: rows });
  });

  router.get('/:id', async (req, res) => {
    const { rows } = await pool.query(`SELECT ${COLUMNS} FROM products WHERE id = $1 AND NOT deleted`, [parse(id, req.params.id)]);
    res.json(one(rows));
  });

  router.post('/', admin, async (req, res) => {
    const body = parse(createSchema, req.body);
    const { rows } = await pool.query(
      `INSERT INTO products (${Object.keys(fields).join(', ')}) VALUES ($1,$2,$3,$4,$5,$6) RETURNING ${COLUMNS}`,
      Object.keys(fields).map((key) => body[key]));
    res.status(201).json(one(rows));
  });

  router.patch('/:id', admin, async (req, res) => {
    const productId = parse(id, req.params.id);
    const entries = Object.entries(parse(updateSchema, req.body));
    // Column names are safe: the strict schema only lets known keys through.
    const set = entries.map(([key], i) => `${key} = $${i + 2}`).join(', ');
    const { rows } = await pool.query(
      `UPDATE products SET ${set} WHERE id = $1 AND NOT deleted RETURNING ${COLUMNS}`,
      [productId, ...entries.map(([, value]) => value)]);
    res.json(one(rows));
  });

  // Soft delete, so old orders keep their product.
  router.delete('/:id', admin, async (req, res) => {
    const { rows } = await pool.query(
      'UPDATE products SET deleted = true WHERE id = $1 AND NOT deleted RETURNING id', [parse(id, req.params.id)]);
    one(rows);
    res.status(204).end();
  });
  return router;
}
