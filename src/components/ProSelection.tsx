import { Link } from "react-router-dom";
import { useProducts } from "../hooks/useProducts";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../data/products";

export default function ProSelection() {
  const { addToCart } = useStore();
  const featured = useProducts().filter((p) => p.id >= 7 && p.id <= 10);

  return (
    <section className="max-w-[1200px] mx-auto py-16 sm:py-24 px-5 font-poppins">
      <div className="mb-10 text-center">
        <h2 className="text-white text-2xl sm:text-[32px] uppercase tracking-[2px] mb-2.5">
          <span className="text-red">The Pro</span> Selection
        </h2>
        <p className="text-[#888] text-base">Gear designed for peak performance</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-[25px]">
        {featured.map((item) => {
          const hasHoverImage = item.images.length > 1;
          const outOfStock = item.stock === 0;
          const discount =
            item.oldPrice && item.oldPrice > item.price
              ? Math.round(((item.oldPrice - item.price) / item.oldPrice) * 100)
              : 0;
          return (
            <div
              key={item.id}
              className="slider-card bg-panel border border-line rounded-lg overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1.5 hover:border-red"
            >
              <Link to={`/product/${item.slug}`} className="relative w-full overflow-hidden aspect-square bg-[#181a1f] block">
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
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className={`absolute inset-0 object-contain w-full h-full ${hasHoverImage ? "slider-img-main" : "transition-transform duration-500 hover:scale-105"}`}
                />
                {hasHoverImage && (
                  <img
                    src={item.images[1]}
                    alt={`${item.title} detail`}
                    loading="lazy"
                    decoding="async"
                    className="absolute inset-0 object-contain w-full h-full slider-img-hover"
                  />
                )}
              </Link>
              <div className="p-3 text-center sm:p-5 bg-panel flex-1 flex flex-col">
                <Link to={`/product/${item.slug}`} className="block mb-2 text-xs font-bold text-white uppercase sm:text-sm line-clamp-2 min-h-[2.8em] hover:text-red transition-colors">
                  {item.title}
                </Link>
                <div className="flex items-center justify-center gap-2 mb-3">
                  <p className="text-sm font-extrabold text-red sm:text-lg">{formatPrice(item.price)}</p>
                  {item.oldPrice && item.oldPrice > item.price && (
                    <span className="text-text-dim line-through text-xs">{formatPrice(item.oldPrice)}</span>
                  )}
                </div>
                <button
                  onClick={() => addToCart(item)}
                  disabled={outOfStock}
                  className="mt-auto bg-transparent text-white border border-[#333] rounded py-1.5 sm:py-2 px-4 sm:px-6 cursor-pointer text-[11px] sm:text-xs font-bold uppercase transition-colors hover:bg-red hover:border-red disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {outOfStock ? "Out of Stock" : "Add to Cart"}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
