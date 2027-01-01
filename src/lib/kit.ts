import type { Product } from "../types";

export const styles = {
  track: { label: "Track day", parts: ["Helmets", "Racing Suits", "Gloves", "Boots"] },
  street: { label: "City riding", parts: ["Helmets", "Jackets", "Gloves", "Boots"] },
  travel: { label: "Long trips", parts: ["Helmets", "Jackets", "Gloves", "Boots", "Accessories"] },
};
export type Style = keyof typeof styles;

// Adventure and flip-up helmets are not track helmets.
const notForTrack = [1, 14];

const total = (items: Product[]) => items.reduce((sum, p) => sum + p.price, 0);
const score = (items: Product[]) => items.reduce((sum, p) => sum + p.rating, 0);

export const optionsFor = (products: Product[], style: Style, part: string) =>
  products.filter((p) => p.subcategory === part && !(style === "track" && notForTrack.includes(p.id)));

// One product per part. Among the kits within budget, take the best rated,
// then the most premium. If none fits, return the cheapest and flag it.
export function buildKit(products: Product[], style: Style, budget: number) {
  let kits: Product[][] = [[]];
  for (const part of styles[style].parts) {
    const options = optionsFor(products, style, part);
    if (options.length) kits = kits.flatMap((kit) => options.map((p) => [...kit, p]));
  }
  const fits = kits.filter((k) => total(k) <= budget);
  const items = fits.length
    ? fits.reduce((a, b) => (score(b) - score(a) || total(b) - total(a)) > 0 ? b : a)
    : kits.reduce((a, b) => (total(b) < total(a) ? b : a));
  return { items, total: total(items), fits: fits.length > 0 };
}
