import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../data/products";
import { useProducts } from "../hooks/useProducts";
import { resolveCartItems, computeCartTotals } from "../lib/cart";
import useSEO from "../hooks/useSEO";

export default function Cart() {
  const products = useProducts();
  const { cart, updateQty, removeFromCart } = useStore();
  useSEO({ title: "Your Cart", description: "Review the items in your RaceCore cart." });

  const items = resolveCartItems(cart, products);
  const { subtotal, shipping, total } = computeCartTotals(items);

  if (!items.length) {
    return (
      <>
        <PageBanner eyebrow="Cart" title="Your Cart" />
        <div className="max-w-[600px] mx-auto text-center py-24 px-5">
          <i className="fas fa-shopping-cart text-5xl text-[#333] mb-6"></i>
          <p className="text-text-muted mb-6">Your cart is empty. Time to gear up.</p>
          <Link
            to="/shop"
            className="inline-block py-3 px-8 text-sm font-bold text-white uppercase tracking-wide border-2 border-red hover:bg-red transition-all"
          >
            Browse the Shop
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <PageBanner eyebrow="Cart" title="Your Cart" />
      <div className="max-w-[1000px] mx-auto px-5 py-10 grid lg:grid-cols-[1fr_320px] gap-10">
        <div>
          {items.map(({ product, qty }) => (
            <div
              key={product.id}
              className="flex items-center gap-4 border-b border-line py-5"
            >
              <Link to={`/product/${product.slug}`} className="w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 bg-[#020202] rounded overflow-hidden border border-line">
                <img src={product.image} alt={product.title} className="w-full h-full object-cover" />
              </Link>
              <div className="flex-1 min-w-0">
                <Link to={`/product/${product.slug}`} className="text-white font-bold uppercase text-sm sm:text-base hover:text-red transition-colors truncate block">
                  {product.title}
                </Link>
                <p className="text-red font-black mt-1">{formatPrice(product.price)}</p>
              </div>
              <div className="flex items-center border border-line">
                <button
                  onClick={() => updateQty(product.id, qty - 1)}
                  className="w-8 h-8 text-white hover:bg-red/20 transition-colors"
                >
                  −
                </button>
                <span className="w-8 text-center text-white text-sm">{qty}</span>
                <button
                  onClick={() => updateQty(product.id, qty + 1)}
                  className="w-8 h-8 text-white hover:bg-red/20 transition-colors"
                >
                  +
                </button>
              </div>
              <button
                onClick={() => removeFromCart(product.id)}
                aria-label="Remove item"
                className="text-text-dim hover:text-red transition-colors ml-2"
              >
                <i className="fas fa-trash"></i>
              </button>
            </div>
          ))}
        </div>

        <div className="bg-panel border border-line p-6 h-fit">
          <h2 className="text-white font-bold uppercase text-lg mb-5 border-b border-line pb-4">
            Order Summary
          </h2>
          <div className="flex justify-between text-text-muted text-sm mb-2">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between text-text-muted text-sm mb-4">
            <span>Shipping</span>
            <span>{shipping === 0 ? "FREE" : formatPrice(shipping)}</span>
          </div>
          <div className="flex justify-between text-white font-black text-lg border-t border-line pt-4 mb-6">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
          <Link
            to="/checkout"
            className="block text-center py-3 px-6 text-sm font-bold text-white uppercase tracking-wide bg-red hover:bg-red-dark transition-colors"
          >
            Proceed to Checkout
          </Link>
        </div>
      </div>
    </>
  );
}
