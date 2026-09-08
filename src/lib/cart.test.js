import { describe, expect, it } from "vitest";
import { resolveCartItems, computeCartTotals, FREE_SHIPPING_THRESHOLD, SHIPPING_COST } from "./cart";

const CATALOG = [
  { id: 1, title: "Helmet", price: 100 },
  { id: 2, title: "Gloves", price: 50 },
  { id: 3, title: "Exhaust", price: 500 },
];

describe("resolveCartItems", () => {
  it("attaches the matching product to each cart entry", () => {
    const cart = [{ id: 1, qty: 2 }, { id: 2, qty: 1 }];
    const items = resolveCartItems(cart, CATALOG);

    expect(items).toHaveLength(2);
    expect(items[0]).toMatchObject({ id: 1, qty: 2, product: CATALOG[0] });
    expect(items[1]).toMatchObject({ id: 2, qty: 1, product: CATALOG[1] });
  });

  it("drops cart lines whose product no longer exists in the catalog", () => {
    // Simulates a cart persisted in localStorage that references a product
    // which has since been removed/renamed in the catalog.
    const cart = [{ id: 1, qty: 1 }, { id: 999, qty: 3 }];
    const items = resolveCartItems(cart, CATALOG);

    expect(items).toHaveLength(1);
    expect(items[0].id).toBe(1);
  });

  it("returns an empty array for an empty cart", () => {
    expect(resolveCartItems([], CATALOG)).toEqual([]);
  });
});

describe("computeCartTotals", () => {
  it("sums price * qty across all items for the subtotal", () => {
    const items = [
      { product: CATALOG[0], qty: 2 }, // 100 * 2 = 200
      { product: CATALOG[1], qty: 3 }, // 50 * 3 = 150
    ];
    const { subtotal } = computeCartTotals(items);
    expect(subtotal).toBe(350);
  });

  it("charges shipping when the subtotal is below the free-shipping threshold", () => {
    const items = [{ product: CATALOG[1], qty: 1 }]; // subtotal = 50
    const { subtotal, shipping, total } = computeCartTotals(items);

    expect(subtotal).toBeLessThan(FREE_SHIPPING_THRESHOLD);
    expect(shipping).toBe(SHIPPING_COST);
    expect(total).toBe(subtotal + SHIPPING_COST);
  });

  it("gives free shipping once the subtotal passes the threshold", () => {
    const items = [{ product: CATALOG[2], qty: 1 }]; // subtotal = 500
    const { subtotal, shipping, total } = computeCartTotals(items);

    expect(subtotal).toBeGreaterThan(FREE_SHIPPING_THRESHOLD);
    expect(shipping).toBe(0);
    expect(total).toBe(subtotal);
  });

  it("gives free shipping exactly at the threshold boundary (not free at, free above)", () => {
    // FREE_SHIPPING_THRESHOLD is 200 and the rule is "> threshold", so a
    // cart totalling exactly 200 should still be charged shipping.
    const items = [{ product: { price: FREE_SHIPPING_THRESHOLD }, qty: 1 }];
    const { shipping } = computeCartTotals(items);
    expect(shipping).toBe(SHIPPING_COST);
  });

  it("charges no shipping for an empty cart", () => {
    const { subtotal, shipping, total } = computeCartTotals([]);
    expect(subtotal).toBe(0);
    expect(shipping).toBe(0);
    expect(total).toBe(0);
  });
});
