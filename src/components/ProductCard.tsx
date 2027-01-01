import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../data/products";
import type { Product } from "../types";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const { title, image, price, oldPrice, slug } = product;
  const wishlisted = isWishlisted(product.id);

  return (
    <div className="product-card relative bg-panel border border-line p-3 sm:p-4 overflow-hidden">
      <Link to={`/product/${slug}`} className="block">
        <div className="relative w-full aspect-square overflow-hidden bg-[#020202] rounded">
          <img
            src={image}
            loading="lazy"
            alt={title}
            className="product-img w-full h-full object-contain transition-all duration-500"
          />
        </div>
        <div className="product-info mt-4 text-center px-1 sm:px-2.5 transition-transform duration-500">
          <h3 className="text-text text-sm sm:text-base lg:text-lg font-extrabold uppercase tracking-wide mb-2 sm:mb-3 line-clamp-2 leading-snug min-h-[2.75em]">
            {title}
          </h3>
          <div className="flex gap-2 sm:gap-4 items-center justify-center">
            <span className="text-red font-black text-sm sm:text-lg">
              {formatPrice(price)}
            </span>
            {oldPrice && (
              <span className="text-text-dim line-through text-xs sm:text-sm">
                {formatPrice(oldPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
          <div className="product-icons absolute top-[22px] right-[22px] sm:top-7 sm:right-7 flex flex-col gap-1.5 sm:gap-2 z-[5]">
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                e.stopPropagation();
                addToCart(product);
              }}
              aria-label="Add to cart"
              className="w-8 h-8 sm:w-9 sm:h-9 bg-bg/90 backdrop-blur-sm border border-line text-text flex justify-center items-center no-underline text-xs sm:text-sm rounded hover:bg-red hover:border-red hover:shadow-[0_0_10px_rgba(204,21,32,0.5)] transition-all"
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
              aria-label="Toggle wishlist"
              className={`w-8 h-8 sm:w-9 sm:h-9 bg-bg/90 backdrop-blur-sm border flex justify-center items-center no-underline text-xs sm:text-sm rounded transition-all ${
                wishlisted
                  ? "border-red text-red"
                  : "border-line text-text hover:bg-red hover:border-red hover:shadow-[0_0_10px_rgba(204,21,32,0.5)]"
              }`}
            >
              <i className="fas fa-heart"></i>
            </button>
            <Link
              to={`/product/${slug}`}
              aria-label="View product"
              className="w-8 h-8 sm:w-9 sm:h-9 bg-bg/90 backdrop-blur-sm border border-line text-text flex justify-center items-center no-underline text-xs sm:text-sm rounded hover:bg-red hover:border-red hover:shadow-[0_0_10px_rgba(204,21,32,0.5)] transition-all"
            >
              <i className="fas fa-search"></i>
            </Link>
          </div>
    </div>
  );
}
