import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { tabMenu } from "../data/siteData";
import { trendingProducts } from "../data/products";
import { useProducts } from "../hooks/useProducts";
import ProductCard from "./ProductCard";

export default function ProductSection() {
  const [activeTab, setActiveTab] = useState("01");

  const activeFilter = tabMenu.find((t) => t.num === activeTab)?.filter;

  const products = useProducts();

  const filteredProducts = useMemo(() => {
    const trending = products.filter((p) => trendingProducts.some((t) => t.id === p.id));
    if (!activeFilter) return trending;
    return trending.filter((p) => {
      if (activeFilter.category) return p.category === activeFilter.category;
      if (activeFilter.subcategory) return p.subcategory === activeFilter.subcategory;
      return true;
    });
  }, [activeFilter, products]);

  return (
    <section className="bg-bg py-16 sm:py-24 font-poppins">
      <div className="max-w-[1200px] mx-auto mb-8 px-5 pb-4 flex flex-col md:flex-row justify-between items-start md:items-end flex-wrap gap-5 border-b-2 border-red">
        <h2 className="text-text text-[1.7rem] sm:text-[2.2rem] font-black uppercase tracking-wide m-0">
          <span className="text-red mr-1">HOT</span> RELEASES
        </h2>

        <div className="flex gap-4 sm:gap-[35px] flex-wrap">
          {tabMenu.map((tab) => (
            <a
              key={tab.num}
              href="#"
              onClick={(e) => {
                e.preventDefault();
                setActiveTab(tab.num);
              }}
              className={`no-underline text-[0.85rem] sm:text-[0.95rem] font-extrabold uppercase flex items-start gap-1 transition-colors ${
                activeTab === tab.num ? "text-white" : "text-text-dim hover:text-white"
              }`}
            >
              <span
                className={`text-[0.65rem] font-bold relative -top-1 ${
                  activeTab === tab.num ? "text-red" : "text-text-dimmer"
                }`}
              >
                {tab.num}
              </span>{" "}
              {tab.label}
            </a>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 lg:gap-[30px] max-w-[1200px] mx-auto px-5 sm:px-5">
        {filteredProducts.length ? (
          filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))
        ) : (
          <p className="col-span-full text-center text-text-muted py-10">
            No products found in this category yet.
          </p>
        )}
      </div>

      <div className="max-w-[1200px] mx-auto px-5 mt-10 text-center">
        <Link
          to="/shop"
          className="inline-block py-3 px-8 text-sm font-bold text-white uppercase tracking-wide border-2 border-red hover:bg-red transition-all"
        >
          View All Products
        </Link>
      </div>
    </section>
  );
}
