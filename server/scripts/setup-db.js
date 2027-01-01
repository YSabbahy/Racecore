import { readFile } from 'node:fs/promises';
import { createPool, migrate } from '../src/db.js';

const pool = createPool(process.env.DATABASE_URL);
await migrate(pool);
const products = JSON.parse(await readFile(new URL('./products.json', import.meta.url), 'utf8'));
for (const p of products) {
  await pool.query(
    `INSERT INTO products (id, title, description, category, subcategory, price_cents, stock)
     VALUES ($1,$2,$3,$4,$5,$6,$7) ON CONFLICT (id) DO NOTHING`,
    [p.id, p.title, p.description, p.category, p.subcategory, p.price_cents, p.stock]);
}
await pool.query("SELECT setval(pg_get_serial_sequence('products','id'), (SELECT max(id) FROM products))");
await pool.end();
console.log('Database ready');
