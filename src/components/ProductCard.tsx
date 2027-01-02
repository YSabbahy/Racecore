import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../data/products";
import type { Product } from "../types";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const { title, image, price, oldPrice, slug, stock } = product;
  const wishlisted = isWishlisted(product.id);
  const outOfStock = stock === 0;
  const discount =
    oldPrice && oldPrice > price
      ? Math.round(((oldPrice - price) / oldPrice) * 100)
      : 0;

  return (
    <div className="product-card relative bg-panel border border-line rounded-lg p-3 sm:p-4 overflow-hidden flex flex-col">
      <Link to={`/product/${slug}`} className="block flex-1 flex flex-col">
        <div className="relative w-full aspect-square overflow-hidden bg-[#181a1f] rounded">
          {outOfStock ? (
            <span className="absolute bottom-2.5 left-2.5 z-[4] bg-[#1a1a1a]/90 border border-line text-text-muted text-[10px] sm:text-[11px] font-bold uppercase tracking-wide px-2 py-0.5 rounded">
              Out of Stock
            </span>
          ) : discount > 0 ? (
            <span className="absolute bottom-2.5 left-2.5 z-[4] bg-red text-white text-[10px] sm:text-[11px] font-bold uppercase tracking-wide px-2 py-0.5 rounded">
              -{discount}%
            </span>
          ) : null}
          <img
            src={image}
            loading="lazy"
            decoding="async"
            alt={title}
            className="product-img w-full h-full object-contain transition-transform duration-500"
          />
        </div>
        <div className="product-info mt-4 text-center px-1 sm:px-2 flex-1 flex flex-col justify-between">
          <h3 className="text-text text-sm sm:text-base font-extrabold uppercase tracking-wide mb-2 line-clamp-2 leading-snug min-h-[2.8em]">
            {title}
          </h3>
          <div className="flex gap-2 sm:gap-3 items-center justify-center">
            <span className="text-red font-black text-sm sm:text-lg">
              {formatPrice(price)}
            </span>
            {oldPrice && oldPrice > price && (
              <span className="text-text-dim line-through text-xs sm:text-sm">
                {formatPrice(oldPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
      <div className="product-icons absolute top-[20px] right-[20px] sm:top-6 sm:right-6 flex flex-col gap-1.5 sm:gap-2 z-[5]">
        <button
          type="button"
          disabled={outOfStock}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            addToCart(product);
          }}
          aria-label={outOfStock ? "Out of stock" : `Add ${title} to cart`}
          className="w-8 h-8 sm:w-9 sm:h-9 bg-bg/90 backdrop-blur-sm border border-line text-text flex justify-center items-center no-underline text-xs sm:text-sm rounded hover:bg-red hover:border-red hover:shadow-[0_0_10px_rgba(204,21,32,0.5)] transition-all disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-bg/90 disabled:hover:border-line"
        >
          <i className="fas fa-shopping-cart"></i>
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleWishlist(product);
          }}
          aria-label={wishlisted ? `Remove ${title} from wishlist` : `Add ${title} to wishlist`}
          className={`w-8 h-8 sm:w-9 sm:h-9 bg-bg/90 backdrop-blur-sm border flex justify-center items-center no-underline text-xs sm:text-sm rounded transition-all ${
            wishlisted
              ? "border-red text-red"
              : "border-line text-text hover:bg-red hover:border-red hover:shadow-[0_0_10px_rgba(204,21,32,0.5)]"
          }`}
        >
          <i className="fas fa-heart"></i>
        </button>
      </div>
    </div>
  );
}
