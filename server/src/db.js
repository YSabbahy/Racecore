import { readFile } from 'node:fs/promises';
import { attachDatabasePool } from '@vercel/functions';
import pg from 'pg';

export function createPool(connectionString) {
  const pool = new pg.Pool({ connectionString, idleTimeoutMillis: 5000 });
  // Neon closes idle connections; without a listener that error would crash the process.
  pool.on('error', (err) => console.error('Idle database connection error', err.message));
  if (process.env.VERCEL) attachDatabasePool(pool);
  return pool;
}

export async function migrate(pool) {
  await pool.query(await readFile(new URL('./schema.sql', import.meta.url), 'utf8'));
}

export async function transaction(pool, work) {
  const client = await pool.connect();
  let broken;
  try {
    await client.query('BEGIN');
    const result = await work(client);
    await client.query('COMMIT');
    return result;
  } catch (err) {
    await client.query('ROLLBACK').catch((e) => { broken = e; });
    throw err;
  } finally {
    client.release(broken);
  }
}
