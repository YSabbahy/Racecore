import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import ProductCard from "../components/ProductCard";
import { useProducts } from "../hooks/useProducts";
import useSEO from "../hooks/useSEO";
import { filterAndSortProducts } from "../lib/shop";

const CATEGORIES = [
  { key: "all", label: "All" },
  { key: "superbikes", label: "Superbikes" },
  { key: "gear", label: "Gear" },
  { key: "parts", label: "Parts" },
];

export default function Shop() {
  const products = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const category = searchParams.get("category") || "all";
  const sub = searchParams.get("sub") || "";
  const q = searchParams.get("q") || "";
  const [sort, setSort] = useState("featured");

  const categoryLabel = CATEGORIES.find((c) => c.key === category)?.label;
  useSEO({
    title: q
      ? `Results for "${q}"`
      : category !== "all"
        ? `${sub || categoryLabel}`
        : "Shop All Gear",
    description:
      "Browse superbikes, race-ready gear, and performance parts — all built to cross the line first.",
  });

  const filtered = useMemo(
    () => filterAndSortProducts(products, { category, sub, q, sort }),
    [products, category, sub, q, sort]
  );

  // Kept in the URL so "back" from a product restores the same list.
  const shown = Number(searchParams.get("show")) || 12;
  const loadMore = () => {
    const next = new URLSearchParams(searchParams);
    next.set("show", String(shown + 12));
    setSearchParams(next, { replace: true, preventScrollReset: true });
  };

  const setCategory = (key: string) => {
    const next = new URLSearchParams(searchParams);
    if (key === "all") next.delete("category");
    else next.set("category", key);
    next.delete("sub");
    next.delete("show");
    setSearchParams(next);
  };

  return (
    <>
      <PageBanner
        eyebrow="Catalog"
        title={q ? `Results for "${q}"` : "Shop All Gear"}
        subtitle="Superbikes, race-ready gear, and performance parts — all built to cross the line first."
      />

      <div className="max-w-[1200px] mx-auto px-5 py-10">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => (
              <button
                key={c.key}
                onClick={() => setCategory(c.key)}
                aria-pressed={category === c.key}
                className={`px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-wide border transition-colors ${
                  category === c.key
                    ? "bg-red border-red text-white"
                    : "border-line text-text-muted hover:text-white hover:border-red"
                }`}
              >
                {c.label}
              </button>
            ))}
            {sub && (
              <span className="px-4 py-2 text-xs sm:text-sm font-bold uppercase tracking-wide border border-red text-red">
                {sub}
                <button
                  onClick={() => {
                    const next = new URLSearchParams(searchParams);
                    next.delete("sub");
                    setSearchParams(next);
                  }}
                  className="ml-2"
                  aria-label="Clear subcategory filter"
                >
                  ×
                </button>
              </span>
            )}
          </div>

          <select
            aria-label="Sort products"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-panel border border-line text-text-muted text-sm px-4 py-2 outline-none"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        <p className="text-text-muted text-sm mb-4" aria-live="polite">
          Showing {Math.min(shown, filtered.length)} of {filtered.length} products
        </p>

        {filtered.length ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-[30px]">
            {filtered.slice(0, shown).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-text-muted text-lg mb-6">
              No products match your filters yet.
            </p>
            <button type="button" onClick={() => setSearchParams({})} className="px-5 py-2 border border-red text-red font-bold rounded hover:bg-red hover:text-white transition-colors">
              Clear all filters
            </button>
          </div>
        )}

        {shown < filtered.length && (
          <div className="text-center mt-10">
            <button type="button" onClick={loadMore} className="px-8 py-3 border border-red text-white font-bold uppercase tracking-wide hover:bg-red transition-colors">
              Load more products
            </button>
          </div>
        )}
      </div>
    </>
  );
}
