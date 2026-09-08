# RaceCore

A fully-wired React storefront demo built with Vite + Tailwind + React Router.

## Run it locally

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## What actually works

Every link in the header, footer, mobile menu, and product cards now goes to a real page — nothing is a dead `#` link anymore.

- **Shop** (`/shop`) — full catalog with category, subcategory, search (`?q=`), and price sorting.
- **Product pages** (`/product/:slug`) — image gallery, quantity picker, add to cart, wishlist toggle, related products.
- **Cart** (`/cart`) — persists in the browser (localStorage), quantity editing, live totals.
- **Checkout** (`/checkout`) → **Order Confirmation** — validated form, generates an order ID.
- **Wishlist** (`/wishlist`) — heart icon on any product saves it here.
- **Search** — the header search icon opens an overlay that filters the shop.
- **Account** (`/account`) — demo sign in / sign up, stored on-device (no real backend).
- **Contact**, **Events** (with working "Register" buttons), **Track Days**, **Warranty**, **Dealers** (searchable), and the footer's info pages (`/info/:slug`) are all real, readable pages.
- A proper **404 page** for any unknown URL.

## What's still a demo, by nature of not having a backend

- Checkout does not charge a real card — there is no payment processor wired up.
- The account system stores your name/email in `localStorage` on your device only; it isn't a real user database.
- Dealer/event data is illustrative placeholder content, not a live feed.

If you want real payments, real auth, or a real inventory database behind this, that needs a backend (e.g. Stripe for payments, a proper auth provider, and a database) — the frontend here is structured so wiring those in is a matter of swapping the demo logic in `src/context/StoreContext.jsx`, `src/pages/Checkout.jsx`, and `src/pages/Account.jsx` for real API calls.
