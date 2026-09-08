import { Link, useLocation, Navigate } from "react-router-dom";
import { formatPrice } from "../data/products";
import useSEO from "../hooks/useSEO";

export default function OrderConfirmation() {
  const { state } = useLocation();
  useSEO({ title: "Order Confirmed", description: "Your RaceCore order has been placed." });

  if (!state?.orderId) {
    return <Navigate to="/" replace />;
  }

  return (
    <div className="max-w-[600px] mx-auto text-center py-24 px-5">
      <i className="fas fa-check-circle text-6xl text-red mb-6"></i>
      <h1 className="text-white text-2xl sm:text-3xl font-black uppercase mb-3">
        Order Confirmed
      </h1>
      <p className="text-text-muted mb-1">
        Thanks{state.name ? `, ${state.name}` : ""} — your order is locked in.
      </p>
      <p className="text-text-dim text-sm mb-8">
        Order ID: <span className="text-white font-bold">{state.orderId}</span>
        {typeof state.total === "number" && (
          <> · Total: <span className="text-white font-bold">{formatPrice(state.total)}</span></>
        )}
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          to="/shop"
          className="inline-block py-3 px-8 text-sm font-bold text-white uppercase tracking-wide border-2 border-red hover:bg-red transition-all"
        >
          Continue Shopping
        </Link>
        <Link
          to="/"
          className="inline-block py-3 px-8 text-sm font-bold text-text-muted uppercase tracking-wide border border-line hover:text-white transition-all"
        >
          Back Home
        </Link>
      </div>
    </div>
  );
}
