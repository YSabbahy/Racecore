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

  const setCategory = (key: string) => {
    const next = new URLSearchParams(searchParams);
    if (key === "all") next.delete("category");
    else next.set("category", key);
    next.delete("sub");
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
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="bg-panel border border-line text-text-muted text-sm px-4 py-2 outline-none"
          >
            <option value="featured">Featured</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        {filtered.length ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-[30px]">
            {filtered.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-text-muted text-lg">
              No products match your filters yet.
            </p>
          </div>
        )}
      </div>
    </>
  );
}
