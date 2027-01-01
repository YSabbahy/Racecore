import request from 'supertest';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createApp } from '../src/create-app.js';
import { createPool, migrate } from '../src/db.js';

const url = process.env.TEST_DATABASE_URL;
// The tests empty every table, so refuse anything that is not a test database.
if (!url || !new URL(url).pathname.endsWith('_test')) throw new Error('TEST_DATABASE_URL must end with _test');

const ORIGIN = 'http://shop.test';
const pool = createPool(url);
const app = createApp(pool, { origins: [ORIGIN], secureCookies: false, limits: { global: 1000, auth: 1000, forms: 3 } });
const post = (agent, path) => agent.post(path).set('Origin', ORIGIN);
const shipping = { name: 'Ali', email: 'ali@x.com', address: '1 Road', city: 'Fayoum', zip: '63511' };
const password = 'password123';

async function user(email, role) {
  const agent = request.agent(app);
  await post(agent, '/api/auth/register').send({ name: 'U', email, password }).expect(201);
  if (role) await pool.query('UPDATE users SET role = $1 WHERE email = $2', [role, email]);
  return agent;
}
const product = async (stock = 5, price_cents = 10000) => (await pool.query(
  `INSERT INTO products (title, description, category, subcategory, price_cents, stock)
   VALUES ('Helmet','d','gear','Helmets',$1,$2) RETURNING id`, [price_cents, stock])).rows[0].id;
const order = (agent, id, key = 'key-00000001', qty = 1) =>
  post(agent, '/api/orders').set('Idempotency-Key', key).send({ items: [{ id, qty }], shipping });
const stockOf = async (id) => (await pool.query('SELECT stock FROM products WHERE id = $1', [id])).rows[0].stock;

beforeAll(() => migrate(pool));
beforeEach(() => pool.query('TRUNCATE rate_limits, users, sessions, products, orders, order_items, contact_messages, newsletter_subscribers RESTART IDENTITY CASCADE'));
afterAll(() => pool.end());

describe('accounts', () => {
  it('registers, reads the session, and logs out', async () => {
    const res = await post(request(app), '/api/auth/register').send({ name: 'A', email: 'A@x.com', password }).expect(201);
    expect(res.headers['set-cookie'][0]).toMatch(/HttpOnly/);
    const cookie = res.headers['set-cookie'][0].split(';')[0];
    await request(app).get('/api/auth/me').set('Cookie', cookie).expect(200);
    await post(request(app), '/api/auth/logout').set('Cookie', cookie).expect(204);
    await request(app).get('/api/auth/me').set('Cookie', cookie).expect(401);
  });

  it('locks after 5 wrong passwords, then unlocks when the time passes', async () => {
    await user('a@x.com');
    const login = (pw) => post(request(app), '/api/auth/login').send({ email: 'a@x.com', password: pw });
    for (let i = 0; i < 5; i++) await login('wrong').expect(401);
    await login(password).expect(401);
    await pool.query("UPDATE users SET locked_until = now() - interval '1 second'");
    await login('wrong').expect(401);
    await login(password).expect(200);
  });
});

describe('products and permissions', () => {
  it('lets only an admin create, update and delete', async () => {
    const body = { title: 'T', description: 'd', category: 'gear', subcategory: 's', price_cents: 100, stock: 1 };
    await post(request(app), '/api/products').send(body).expect(401);
    await post(await user('u@x.com'), '/api/products').send(body).expect(403);
    const admin = await user('admin@x.com', 'admin');
    const { product: p } = (await post(admin, '/api/products').send(body).expect(201)).body;
    await admin.patch(`/api/products/${p.id}`).set('Origin', ORIGIN).send({ stock: 9 }).expect(200);
    await admin.patch(`/api/products/${p.id}`).set('Origin', ORIGIN).send({ deleted: true }).expect(400);
    await admin.delete(`/api/products/${p.id}`).set('Origin', ORIGIN).expect(204);
    await request(app).get(`/api/products/${p.id}`).expect(404);
  });
});

describe('orders', () => {
  it('computes totals on the server and takes stock', async () => {
    const id = await product(5, 10000);
    const res = await order(await user('a@x.com'), id).expect(201);
    expect(res.body.order).toMatchObject({ subtotal_cents: 10000, shipping_cents: 1500, total_cents: 11500 });
    expect(await stockOf(id)).toBe(4);
  });

  it('sells the last item only once', async () => {
    const id = await product(1);
    const [a, b] = [await user('a@x.com'), await user('b@x.com')];
    const results = await Promise.all([order(a, id), order(b, id)]);
    expect(results.map((r) => r.status).sort()).toEqual([201, 409]);
    expect(await stockOf(id)).toBe(0);
  });

  it('does not repeat an order with the same Idempotency-Key', async () => {
    const id = await product(5);
    const a = await user('a@x.com');
    const results = await Promise.all([order(a, id), order(a, id)]);
    expect(results.map((r) => r.status).sort()).toEqual([200, 201]);
    expect(results[0].body.order.id).toBe(results[1].body.order.id);
    await order(a, id, 'key-00000001', 2).expect(422);
    expect(await stockOf(id)).toBe(4);
  });

  it('rolls everything back if one item fails', async () => {
    const [ok, empty] = [await product(5), await product(0)];
    const a = await user('a@x.com');
    await post(a, '/api/orders').set('Idempotency-Key', 'key-00000002')
      .send({ items: [{ id: ok, qty: 1 }, { id: empty, qty: 1 }], shipping }).expect(409);
    expect(await stockOf(ok)).toBe(5);
    expect((await a.get('/api/orders')).body.orders).toEqual([]);
  });

  it('shows users their own orders and admins all of them', async () => {
    const id = await product();
    const a = await user('a@x.com');
    const { order: o } = (await order(a, id)).body;
    const b = await user('b@x.com');
    await b.get(`/api/orders/${o.id}`).expect(404);
    expect((await b.get('/api/orders')).body.orders).toHaveLength(0);
    const admin = await user('admin@x.com', 'admin');
    expect((await admin.get('/api/orders')).body.orders).toHaveLength(1);
  });
});

describe('forms and protection', () => {
  it('rejects a missing or foreign Origin', async () => {
    await request(app).post('/api/newsletter').send({ email: 'a@x.com' }).expect(403);
    await request(app).post('/api/newsletter').set('Origin', 'http://evil.test').send({ email: 'a@x.com' }).expect(403);
  });

  it('validates, saves, and rate limits', async () => {
    const send = (path, body) => post(request(app), path).send(body);
    await send('/api/contact', { name: 'A', email: 'bad', message: 'hi' }).expect(400);
    await send('/api/contact', { name: 'A', email: 'a@x.com', message: 'hi' }).expect(201);
    await send('/api/newsletter', { email: 'a@x.com' }).expect(201);
    await send('/api/newsletter', { email: 'a@x.com' }).expect(429);
  });
});
