import type { Product } from "../types";

export const styles = {
  track: { label: "Track day", parts: ["Helmets", "Racing Suits", "Gloves", "Boots"] },
  street: { label: "City riding", parts: ["Helmets", "Jackets", "Gloves", "Boots"] },
  travel: { label: "Long trips", parts: ["Helmets", "Jackets", "Gloves", "Boots", "Accessories"] },
};
export type Style = keyof typeof styles;

const total = (items: Product[]) => items.reduce((sum, p) => sum + p.price, 0);

// One product per part. Among the kits within budget, take the best rated,
// then the most premium. Uses branch-and-bound DFS instead of building the
// full Cartesian product so large catalogs stay fast and low-memory.
export const optionsFor = (products: Product[], style: Style, part: string) =>
  products.filter(
    (p) =>
      p.subcategory === part &&
      p.hasPhoto !== false &&
      (p.stock === undefined || p.stock > 0) &&
      !(style === "track" && p.trackApproved === false)
  );

export function buildKit(products: Product[], style: Style, budget: number) {
  const partLists = styles[style].parts
    .map((part) => optionsFor(products, style, part))
    .filter((list) => list.length > 0);

  if (!partLists.length) {
    return { items: [] as Product[], total: 0, fits: budget >= 0 };
  }

  // Precompute suffix minimums and maximums for pruning.
  const n = partLists.length;
  const minRestPrice = new Array<number>(n + 1).fill(0);
  const maxRestScore = new Array<number>(n + 1).fill(0);
  for (let i = n - 1; i >= 0; i--) {
    minRestPrice[i] = minRestPrice[i + 1] + Math.min(...partLists[i].map((p) => p.price));
    maxRestScore[i] = maxRestScore[i + 1] + Math.max(...partLists[i].map((p) => p.rating));
  }

  let bestFit: Product[] | null = null;
  let bestFitScore = -Infinity;
  let bestFitPrice = -Infinity;
  const chosen: Product[] = new Array(n);

  function search(i: number, priceSum: number, scoreSum: number) {
    if (priceSum + minRestPrice[i] > budget) return;
    if (bestFit && scoreSum + maxRestScore[i] < bestFitScore) return;
    if (i === n) {
      if (
        !bestFit ||
        scoreSum > bestFitScore ||
        (scoreSum === bestFitScore && priceSum > bestFitPrice)
      ) {
        bestFit = chosen.slice();
        bestFitScore = scoreSum;
        bestFitPrice = priceSum;
      }
      return;
    }
    const list = partLists[i];
    for (let j = 0; j < list.length; j++) {
      const p = list[j];
      chosen[i] = p;
      search(i + 1, priceSum + p.price, scoreSum + p.rating);
    }
  }

  search(0, 0, 0);

  if (bestFit) {
    return { items: bestFit, total: bestFitPrice, fits: true };
  }

  // Nothing fits within budget: return the cheapest combination per part.
  const cheapest = partLists.map((list) =>
    list.reduce((a, b) => (b.price < a.price ? b : a))
  );
  return { items: cheapest, total: total(cheapest), fits: false };
}
