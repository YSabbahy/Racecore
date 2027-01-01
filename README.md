# RaceCore

A motorcycle and race gear store: React storefront with an Express + PostgreSQL API.

**Live demo:** https://racecore.vercel.app

## Features

- Product catalog with categories, search and price sorting
- Product pages, cart and wishlist (saved in the browser)
- Sign up and sign in with session cookies and hashed passwords
- Checkout that saves orders in the database, with server-side prices and stock checks
- Contact form and newsletter sign-up
- Responsive layout

## Tech stack

React, TypeScript, Tailwind CSS, React Router, Vite, Express, PostgreSQL (Neon), Vitest, Vercel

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
