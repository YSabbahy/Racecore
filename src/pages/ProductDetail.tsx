import { useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { formatPrice } from "../data/products";
import { useProducts } from "../hooks/useProducts";
import { useStore } from "../context/StoreContext";
import ProductCard from "../components/ProductCard";
import useSEO from "../hooks/useSEO";

export default function ProductDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const products = useProducts();
  const product = products.find((p) => p.slug === slug);
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);

  useSEO({
    title: product ? product.title : "Product Not Found",
    description: product?.description,
    image: product?.image,
  });

  if (!product) {
    return (
      <div className="max-w-[600px] mx-auto text-center py-24 px-5">
        <h1 className="text-white text-2xl font-bold mb-4">Product not found</h1>
        <p className="text-text-muted mb-6">
          This product may have been removed or the link is incorrect.
        </p>
        <Link
          to="/shop"
          className="inline-block py-3 px-8 text-sm font-bold text-white uppercase tracking-wide border-2 border-red hover:bg-red transition-all"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  const related = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  const wishlisted = isWishlisted(product.id);

  return (
    <div className="max-w-[1200px] mx-auto px-5 py-10">
      <button
        onClick={() => navigate(-1)}
        className="text-text-muted text-sm mb-8 hover:text-red transition-colors"
      >
        <i className="fas fa-arrow-left mr-2"></i> Back
      </button>

      <div className="grid md:grid-cols-2 gap-10">
        <div>
          <div className="w-full aspect-square bg-[#020202] rounded overflow-hidden border border-line mb-3">
            <img
              src={product.images[activeImage]}
              alt={product.title}
              fetchPriority="high"
              decoding="async"
              className="w-full h-full object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`w-16 h-16 sm:w-20 sm:h-20 rounded overflow-hidden border-2 transition-colors ${
                    i === activeImage ? "border-red" : "border-line"
                  }`}
                >
                  <img src={img} alt="" loading="lazy" decoding="async" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-red text-xs font-bold uppercase tracking-[2px] mb-2">
            {product.category} / {product.subcategory}
          </p>
          <h1 className="text-white text-2xl sm:text-3xl font-black uppercase mb-4">
            {product.title}
          </h1>

          <div className="flex items-center gap-1 mb-4">
            {Array.from({ length: 5 }).map((_, i) => (
              <i
                key={i}
                className={`fas fa-star text-sm ${
                  i < Math.round(product.rating) ? "text-red" : "text-[#333]"
                }`}
              ></i>
            ))}
            <span className="text-text-dim text-xs ml-2">({product.rating.toFixed(1)})</span>
          </div>

          <div className="flex items-center gap-4 mb-6">
            <span className="text-red font-black text-2xl">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="text-text-dim line-through text-lg">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>

          <p className="text-text-muted leading-relaxed mb-8">{product.description}</p>

          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center border border-line">
              <button
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                className="w-10 h-10 text-white hover:bg-red/20 transition-colors"
              >
                −
              </button>
              <span className="w-12 text-center text-white">{qty}</span>
              <button
                onClick={() => setQty((q) => q + 1)}
                className="w-10 h-10 text-white hover:bg-red/20 transition-colors"
              >
                +
              </button>
            </div>

            <button
              onClick={() => addToCart(product, qty)}
              className="flex-1 py-3 px-6 text-sm font-bold text-white uppercase tracking-wide bg-red hover:bg-red-dark transition-colors"
            >
              <i className="fas fa-shopping-cart mr-2"></i> Add to Cart
            </button>

            <button
              onClick={() => toggleWishlist(product)}
              aria-label="Toggle wishlist"
              className={`w-12 h-12 flex items-center justify-center border transition-colors ${
                wishlisted ? "border-red text-red" : "border-line text-text-muted hover:text-red hover:border-red"
              }`}
            >
              <i className="fas fa-heart"></i>
            </button>
          </div>

          <ul className="text-text-dim text-sm space-y-2 border-t border-line pt-6">
            <li><i className="fas fa-truck text-red mr-2"></i> Free express shipping on orders over $200</li>
            <li><i className="fas fa-undo-alt text-red mr-2"></i> 30-day track-tested returns</li>
            <li><i className="fas fa-shield-alt text-red mr-2"></i> Secure checkout, encrypted end to end</li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-20">
          <h2 className="text-white text-xl sm:text-2xl font-black uppercase mb-8 border-b-2 border-red pb-4">
            You Might Also Like
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
