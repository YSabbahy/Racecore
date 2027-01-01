import { createPool } from '../src/db.js';

const email = process.argv[2]?.trim().toLowerCase();
const pool = createPool(process.env.DATABASE_URL);
const { rowCount } = await pool.query("UPDATE users SET role = 'admin' WHERE email = $1", [email]);
await pool.end();
console.log(rowCount ? `${email} is now an admin` : 'No such user (register first)');
