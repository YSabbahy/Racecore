import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import ProductCard from "../components/ProductCard";
import { useStore } from "../context/StoreContext";
import { useProducts } from "../hooks/useProducts";
import useSEO from "../hooks/useSEO";

export default function Wishlist() {
  const products = useProducts();
  const { wishlist } = useStore();
  const items = products.filter((p) => wishlist.includes(p.id));
  useSEO({ title: "Your Wishlist", description: "Products you've saved on RaceCore." });

  return (
    <>
      <PageBanner eyebrow="Saved" title="Your Wishlist" />
      <div className="max-w-[1200px] mx-auto px-5 py-10">
        {items.length ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
            {items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <i className="far fa-heart text-5xl text-[#333] mb-6"></i>
            <p className="text-text-muted mb-6">
              Nothing saved yet. Tap the heart icon on any product to save it here.
            </p>
            <Link
              to="/shop"
              className="inline-block py-3 px-8 text-sm font-bold text-white uppercase tracking-wide border-2 border-red hover:bg-red transition-all"
            >
              Browse the Shop
            </Link>
          </div>
        )}
      </div>
    </>
  );
}
