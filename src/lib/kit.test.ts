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
});
