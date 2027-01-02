import { describe, expect, it } from "vitest";
import { buildKit, styles } from "./kit";
import { products } from "../data/products";

describe("buildKit", () => {
  it("picks one product per part within budget", () => {
    const kit = buildKit(products, "track", 3000);
    expect(kit.items.map((p) => p.subcategory)).toEqual(styles.track.parts);
    expect(kit.fits).toBe(true);
    expect(kit.total).toBeLessThanOrEqual(3000);
  });
  it("flags a budget that is too low", () => {
    expect(buildKit(products, "street", 10).fits).toBe(false);
  });
  it("excludes non-track helmets, out-of-stock items, and photo-less items", () => {
    const kit = buildKit(
      products.map((p) => (p.id === 7 ? { ...p, stock: 0 } : p)),
      "track",
      3000
    );
    expect(kit.items.some((p) => p.id === 1 || p.id === 14)).toBe(false);
    expect(kit.items.some((p) => p.id === 7)).toBe(false);
  });
  it("handles an empty product list cleanly", () => {
    expect(buildKit([], "track", 1000)).toEqual({ items: [], total: 0, fits: true });
  });
});
