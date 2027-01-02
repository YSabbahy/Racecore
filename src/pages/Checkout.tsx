import type { ChangeEvent, FormEvent } from "react";
import { useEffect, useRef, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../data/products";
import { useProducts } from "../hooks/useProducts";
import { resolveCartItems, computeCartTotals } from "../lib/cart";
import useSEO from "../hooks/useSEO";
import { api, ApiError } from "../lib/api";

const EMPTY_FORM = { name: "", email: "", address: "", city: "", zip: "", card: "" };
type FormErrors = Partial<Record<keyof typeof EMPTY_FORM, string>>;

export default function Checkout() {
  const products = useProducts();
  const { cart, clearCart } = useStore();
  const navigate = useNavigate();
  useSEO({ title: "Checkout", description: "Complete your RaceCore order." });
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  // Same order retried = same key, so the server never creates it twice.
  const attempt = useRef({ body: "", key: "" });

  const goToLogin = () => navigate("/account", { replace: true, state: { from: "/checkout" } });

  // Orders need an account: ask for sign-in before the user fills the form.
  useEffect(() => {
    if (!cart.length) return;
    api("/api/auth/me").catch((error) => {
      if (error instanceof ApiError && error.status === 401) goToLogin();
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const items = resolveCartItems(cart, products);
  const { shipping, total } = computeCartTotals(items);

  if (!items.length) {
    return (
      <>
        <PageBanner eyebrow="Checkout" title="Checkout" />
        <div className="max-w-[600px] mx-auto text-center py-24 px-5">
          <p className="text-text-muted mb-6">Your cart is empty — add something before checking out.</p>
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

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = "Required";
    if (!/\S+@\S+\.\S+/.test(form.email)) next.email = "Enter a valid email";
    if (!form.address.trim()) next.address = "Required";
    if (!form.city.trim()) next.city = "Required";
    if (!/^\d{4,10}$/.test(form.zip)) next.zip = "Enter a valid postal code";
    if (!/^\d{12,19}$/.test(form.card.replace(/\s/g, ""))) next.card = "Enter a valid card number";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (submitting || !validate()) return;

    // The card number stays in the browser: the server rejects card data.
    const { card: _card, ...shippingDetails } = form;
    const body = JSON.stringify({
      items: items.map(({ product, qty }) => ({ id: product.id, qty })),
      shipping: shippingDetails,
    });
    if (attempt.current.body !== body) attempt.current = { body, key: crypto.randomUUID() };

    setSubmitting(true);
    setServerError("");
    try {
      const { order } = await api<{ order: { id: number; total_cents: number } }>("/api/orders", {
        method: "POST",
        headers: { "Idempotency-Key": attempt.current.key },
        body,
      });
      navigate("/order-confirmation", {
        state: { orderId: order.id, total: order.total_cents / 100, name: form.name },
      });
      clearCart();
    } catch (error) {
      if (error instanceof ApiError && error.status === 401) return goToLogin();
      setServerError(error instanceof Error ? error.message : "Something went wrong");
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageBanner eyebrow="Checkout" title="Complete Your Order" />
      <div className="max-w-[1000px] mx-auto px-5 py-10 grid lg:grid-cols-[1fr_320px] gap-10">
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="checkout-name" className="block text-text-muted text-xs uppercase mb-2">Full Name</label>
              <input id="checkout-name" name="name" autoComplete="name" value={form.name} onChange={handleChange} className="w-full bg-panel border border-line rounded px-4 py-3 text-white outline-none focus:border-red" />
              {errors.name && <p className="text-red text-xs mt-1">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="checkout-email" className="block text-text-muted text-xs uppercase mb-2">Email</label>
              <input id="checkout-email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} className="w-full bg-panel border border-line rounded px-4 py-3 text-white outline-none focus:border-red" />
              {errors.email && <p className="text-red text-xs mt-1">{errors.email}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="checkout-address" className="block text-text-muted text-xs uppercase mb-2">Address</label>
            <input id="checkout-address" name="address" autoComplete="street-address" value={form.address} onChange={handleChange} className="w-full bg-panel border border-line rounded px-4 py-3 text-white outline-none focus:border-red" />
            {errors.address && <p className="text-red text-xs mt-1">{errors.address}</p>}
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label htmlFor="checkout-city" className="block text-text-muted text-xs uppercase mb-2">City</label>
              <input id="checkout-city" name="city" autoComplete="address-level2" value={form.city} onChange={handleChange} className="w-full bg-panel border border-line rounded px-4 py-3 text-white outline-none focus:border-red" />
              {errors.city && <p className="text-red text-xs mt-1">{errors.city}</p>}
            </div>
            <div>
              <label htmlFor="checkout-zip" className="block text-text-muted text-xs uppercase mb-2">Postal Code</label>
              <input id="checkout-zip" name="zip" autoComplete="postal-code" inputMode="numeric" value={form.zip} onChange={handleChange} className="w-full bg-panel border border-line rounded px-4 py-3 text-white outline-none focus:border-red" />
              {errors.zip && <p className="text-red text-xs mt-1">{errors.zip}</p>}
            </div>
          </div>

          <div>
            <label htmlFor="checkout-card" className="block text-text-muted text-xs uppercase mb-2">Card Number</label>
            <input id="checkout-card" name="card" autoComplete="cc-number" inputMode="numeric" value={form.card} onChange={handleChange} placeholder="4242 4242 4242 4242" className="w-full bg-panel border border-line rounded px-4 py-3 text-white outline-none focus:border-red" />
            {errors.card && <p className="text-red text-xs mt-1">{errors.card}</p>}
            <p className="text-text-dim text-xs mt-2">This is a demo store — no real payment is processed.</p>
          </div>

          {serverError && <p role="alert" className="text-red text-sm">{serverError}</p>}

          <button
            type="submit"
            disabled={submitting}
            className="disabled:opacity-50 w-full py-3.5 px-6 text-sm font-bold text-white uppercase tracking-wide bg-red hover:bg-red-dark transition-colors"
          >
            {submitting ? "Placing order..." : `Place Order — ${formatPrice(total)}`}
          </button>
        </form>

        <div className="bg-panel border border-line p-6 h-fit">
          <h2 className="text-white font-bold uppercase text-lg mb-5 border-b border-line pb-4">
            Order Summary
          </h2>
          {items.map(({ product, qty }) => (
            <div key={product.id} className="flex justify-between text-sm text-text-muted mb-2">
              <span className="truncate pr-3">{product.title} × {qty}</span>
              <span className="flex-shrink-0">{formatPrice(product.price * qty)}</span>
            </div>
          ))}
          <div className="flex justify-between text-text-muted text-sm mt-4 pt-4 border-t border-line">
            <span>Shipping</span>
            <span>{shipping === 0 ? "FREE" : formatPrice(shipping)}</span>
          </div>
          <div className="flex justify-between text-white font-black text-lg border-t border-line pt-4 mt-2">
            <span>Total</span>
            <span>{formatPrice(total)}</span>
          </div>
        </div>
      </div>
    </>
  );
}
