// Pure filter/sort logic, pulled out of Shop.jsx's useMemo so it can be
// unit tested directly without rendering the page or touching the router's
// search params.

export interface ShopFilters {
  category?: string;
  sub?: string;
  q?: string;
  sort?: string;
}

type Filterable = { title: string; category: string; subcategory: string; price: number };

export function filterAndSortProducts<P extends Filterable>(
  products: P[],
  { category = "all", sub = "", q = "", sort = "featured" }: ShopFilters = {}
): P[] {
  let list = [...products];

  if (category !== "all") {
    list = list.filter((p) => p.category === category);
  }
  if (sub) {
    list = list.filter((p) => p.subcategory === sub);
  }
  if (q.trim()) {
    const term = q.trim().toLowerCase();
    list = list.filter(
      (p) =>
        p.title.toLowerCase().includes(term) ||
        p.subcategory.toLowerCase().includes(term) ||
        p.category.toLowerCase().includes(term)
    );
  }

  if (sort === "price-asc") list.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") list.sort((a, b) => b.price - a.price);

  return list;
}
