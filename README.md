# RaceCore

A motorcycle and race gear store: React storefront with an Express + PostgreSQL API.

**Live demo:** https://racecore.vercel.app

![Home page](docs/home.jpg)
![Build Your Kit](docs/kit.jpg)

An educational project: the store, prices and reviews are not real.

## Features

- **Build Your Kit:** pick a riding style and budget, get a gear set, swap any piece, track the total against your budget, and add it all to the cart
- Product catalog with categories, search and price sorting
- Product pages, cart and wishlist (saved in the browser)
- Sign up and sign in with session cookies and hashed passwords
- Checkout that saves orders in the database, with server-side prices and stock checks
- Contact form and newsletter sign-up
- Responsive layout

## Tech stack

React, TypeScript, Tailwind CSS, React Router, Vite, Express, PostgreSQL (Neon), Vitest, Vercel

## Decisions worth a look

- Pages other than Home load on demand, so the first visit downloads less code.
- The server calculates order prices, so editing them in the browser changes nothing.
- The product page is keyed by slug, so quantity and selected photo reset between products.
- The kit logic is a pure function (`src/lib/kit.ts`) with its own tests.

## Run locally

```bash
npm install
npm run dev
```

The dev server uses the deployed API. To use another one, set `VITE_API_URL`.
The API lives in [`server/`](server/README.md).

```bash
npm test
npm run build
```

## Demo limits

- No real payments: do not enter a real card number. The card is never sent to the server.
- Events, track days and dealers use sample data.
