import type { CartItem, ResolvedCartItem } from "../types";

// Pure cart math, pulled out of Cart.jsx and Checkout.jsx (which had this
// same subtotal/shipping/total logic duplicated verbatim). Keeping it here
// means both pages stay in sync automatically, and it can be unit tested
// without rendering any React component.

export const FREE_SHIPPING_THRESHOLD = 200;
export const SHIPPING_COST = 15;

/**
 * Resolves raw cart entries ({ id, qty }) against the product catalog,
 * attaching the full product record and dropping any line whose product
 * no longer exists (e.g. it was removed from the catalog after being added
 * to a cart persisted in localStorage).
 */
export function resolveCartItems<P extends { id: number }>(
  cart: CartItem[],
  products: P[]
): ResolvedCartItem<P>[] {
  return cart
    .map((item) => ({ ...item, product: products.find((p) => p.id === item.id) }))
    .filter((item): item is ResolvedCartItem<P> => Boolean(item.product));
}

/**
 * Computes subtotal / shipping / total for a set of resolved cart items.
 * Shipping is free above FREE_SHIPPING_THRESHOLD, and also free for an
 * empty cart (so an empty order summary doesn't show a shipping charge).
 */
export function computeCartTotals(items: { qty: number; product: { price: number } }[]) {
  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.qty, 0);
  const shipping = subtotal > FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;
  return { subtotal, shipping, total };
}
