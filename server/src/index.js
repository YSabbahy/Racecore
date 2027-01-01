import express from 'express'; // Vercel looks for this import in the entry file
import { createApp } from './create-app.js';
import { createPool } from './db.js';

const { DATABASE_URL, ALLOWED_ORIGINS, PORT = 3000, NODE_ENV, VERCEL, COOKIE_SAMESITE = 'lax', TRUST_PROXY } = process.env;
if (!DATABASE_URL || !ALLOWED_ORIGINS) throw new Error('DATABASE_URL and ALLOWED_ORIGINS are required (see .env.example)');

const app = createApp(createPool(DATABASE_URL), {
  origins: ALLOWED_ORIGINS.split(',').map((o) => o.trim()),
  secureCookies: Boolean(VERCEL) || NODE_ENV === 'production' || COOKIE_SAMESITE === 'none',
  sameSite: COOKIE_SAMESITE,
  trustProxy: Number(TRUST_PROXY ?? (VERCEL ? 1 : 0)),
});

export default app;

if (!VERCEL) {
  app.listen(PORT, (err) => {
    if (err) throw err;
    console.log(`API on http://localhost:${PORT}`);
  });
}
