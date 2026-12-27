import { describe, expect, it } from "vitest";
import { filterAndSortProducts } from "./shop";

const PRODUCTS = [
  { id: 1, title: "Fox Racing V3 Pro Helmet", category: "gear", subcategory: "Helmets", price: 500 },
  { id: 2, title: "Titanium Dual Exhaust System", category: "parts", subcategory: "Exhaust", price: 1250 },
  { id: 3, title: "GP Force Leather Suit", category: "gear", subcategory: "Racing Suits", price: 900 },
  { id: 4, title: "Superbike Track Edition", category: "superbikes", subcategory: "Track Series", price: 22000 },
  { id: 5, title: "Carbon Race Gloves", category: "gear", subcategory: "Gloves", price: 150 },
];

describe("filterAndSortProducts", () => {
  it("returns every product when no filters are applied", () => {
    expect(filterAndSortProducts(PRODUCTS)).toHaveLength(PRODUCTS.length);
  });

  it("filters by category", () => {
    const result = filterAndSortProducts(PRODUCTS, { category: "gear" });
    expect(result).toHaveLength(3);
    expect(result.every((p) => p.category === "gear")).toBe(true);
  });

  it("filters by subcategory within a category", () => {
    const result = filterAndSortProducts(PRODUCTS, { category: "gear", sub: "Gloves" });
    expect(result).toEqual([PRODUCTS[4]]);
  });

  it("matches a search query against title, category, or subcategory, case-insensitively", () => {
    expect(filterAndSortProducts(PRODUCTS, { q: "helmet" })).toEqual([PRODUCTS[0]]);
    expect(filterAndSortProducts(PRODUCTS, { q: "EXHAUST" })).toEqual([PRODUCTS[1]]);
    expect(filterAndSortProducts(PRODUCTS, { q: "gear" }).length).toBeGreaterThan(0);
  });

  it("ignores leading/trailing whitespace in the search query", () => {
    expect(filterAndSortProducts(PRODUCTS, { q: "  helmet  " })).toEqual([PRODUCTS[0]]);
  });

  it("returns an empty list when nothing matches the search query", () => {
    expect(filterAndSortProducts(PRODUCTS, { q: "nonexistent-widget" })).toEqual([]);
  });

  it("sorts by price ascending", () => {
    const result = filterAndSortProducts(PRODUCTS, { sort: "price-asc" });
    const prices = result.map((p) => p.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  it("sorts by price descending", () => {
    const result = filterAndSortProducts(PRODUCTS, { sort: "price-desc" });
    const prices = result.map((p) => p.price);
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  it("leaves catalog order untouched for the default 'featured' sort", () => {
    const result = filterAndSortProducts(PRODUCTS, { sort: "featured" });
    expect(result.map((p) => p.id)).toEqual(PRODUCTS.map((p) => p.id));
  });

  it("combines category, subcategory, search, and sort together", () => {
    const result = filterAndSortProducts(PRODUCTS, {
      category: "gear",
      q: "e", // matches Helmet, Leather Suit, Gloves (via "gear")
      sort: "price-asc",
    });
    expect(result.every((p) => p.category === "gear")).toBe(true);
    const prices = result.map((p) => p.price);
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  it("does not mutate the input array", () => {
    const original = [...PRODUCTS];
    filterAndSortProducts(PRODUCTS, { sort: "price-desc" });
    expect(PRODUCTS).toEqual(original);
  });
});
