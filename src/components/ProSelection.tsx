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
        {featured.map((item) => (
          <div
            key={item.id}
            className="slider-card bg-panel border border-line rounded-lg overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-2.5 hover:border-red"
          >
            <Link to={`/product/${item.slug}`} className="relative w-full overflow-hidden aspect-square bg-panel2 block">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 object-cover w-full h-full slider-img-main"
              />
              <img
                src={item.images[1] || item.image}
                alt={`${item.title} detail`}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 object-cover w-full h-full slider-img-hover"
              />
            </Link>
            <div className="p-3 text-center sm:p-5 bg-panel">
              <Link to={`/product/${item.slug}`} className="block mb-2 text-xs text-white uppercase sm:text-base hover:text-red transition-colors">
                {item.title}
              </Link>
              <p className="mb-3 text-sm font-extrabold text-red sm:text-lg">{formatPrice(item.price)}</p>
              <button
                onClick={() => addToCart(item)}
                className="bg-transparent text-white border border-[#333] py-1.5 sm:py-2 px-4 sm:px-6 cursor-pointer text-[11px] sm:text-xs transition-colors hover:bg-red hover:border-red"
              >
                Shop Now
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
