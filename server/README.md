# RaceCore API

Express 5 + PostgreSQL. Needs Node 22+.

```bash
cd server
npm install
createdb racecore && createdb racecore_test   # or use pgAdmin
cp .env.example .env                          # edit the database URLs
npm run setup-db                              # tables + 12 products
npm run dev
npm test                                      # empties the *_test database
npm run make-admin -- you@example.com         # after registering
```

| Method | Path | Access |
|---|---|---|
| POST | `/api/auth/register`, `/login`, `/logout` | public |
| GET | `/api/auth/me` | user |
| GET | `/api/products`, `/api/products/:id` | public |
| POST, PATCH, DELETE | `/api/products[/:id]` | admin |
| POST | `/api/orders` (header `Idempotency-Key`) | user |
| GET | `/api/orders?page=1`, `/api/orders/:id` | own; admin sees all |
| POST | `/api/contact`, `/api/newsletter` | public |

- Prices are in cents.
- Non-GET requests need an `Origin` header from `ALLOWED_ORIGINS` (add it with `-H` in curl).
- Auth and form rate limits are stored in Postgres; the global limit is per instance.
- No payment processing; card data is rejected.

## Deploy: Vercel + Neon

1. Create a Neon project and copy the **pooled** connection string (host contains `-pooler`).
2. Create the tables once, from your machine:
   `DATABASE_URL="<neon url>" node scripts/setup-db.js`
3. In Vercel, import the repo and set **Root Directory** to `server`.
4. Add `DATABASE_URL` (pooled) and `ALLOWED_ORIGINS` (the storefront's origin, no path), then deploy.
5. Admin: `DATABASE_URL="<neon url>" node scripts/make-admin.js you@example.com`

Never point `TEST_DATABASE_URL` at real data: tests empty every table.
