import type { ChangeEvent, FormEvent } from "react";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../data/products";
import useSEO from "../hooks/useSEO";
import { api } from "../lib/api";

const EMPTY_FORM = { name: "", email: "", password: "" };
type FormErrors = Partial<Record<keyof typeof EMPTY_FORM, string>>;

interface User {
  id?: number;
  name: string;
  email: string;
  role?: "user" | "admin";
}

interface OrderItem {
  product_id: number;
  title: string;
  price_cents: number;
  qty: number;
}

interface Order {
  id: number;
  total_cents: number;
  shipping_cents: number;
  status?: string;
  created_at: string;
  items: OrderItem[] | null;
}

const STATUS_STYLE: Record<string, string> = {
  pending: "text-amber-400 border-amber-400/40 bg-amber-400/10",
  confirmed: "text-emerald-400 border-emerald-400/40 bg-emerald-400/10",
  shipped: "text-sky-400 border-sky-400/40 bg-sky-400/10",
  delivered: "text-white border-line bg-panel2",
  cancelled: "text-red border-red/40 bg-red/10",
};

export default function Account() {
  const { showToast } = useStore();
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>([]);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState("");
  const [pwForm, setPwForm] = useState({ currentPassword: "", newPassword: "" });
  const [pwBusy, setPwBusy] = useState(false);
  const [pwMsg, setPwMsg] = useState<{ text: string; ok: boolean } | null>(null);
  const navigate = useNavigate();
  const from: string | undefined = useLocation().state?.from;
  useSEO({
    title: user ? "My Account" : "Sign In",
    description: "Sign in to your RaceCore account and track your orders.",
  });
  const [mode, setMode] = useState<"login" | "register">("login");
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    api<{ user: User }>("/api/auth/me")
      .then((data) => setUser(data.user))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!user) return;
    let active = true;
    api<{ orders: Order[] }>("/api/orders")
      .then((data) => {
        if (active) setOrders(data.orders ?? []);
      })
      .catch(() => {
        if (active) setOrders([]);
      })
      .finally(() => {
        if (active) setOrdersLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const next: FormErrors = {};
    if (mode === "register" && !form.name.trim()) next.name = "Required";
    if (!/\S+@\S+\.\S+/.test(form.email)) next.email = "Enter a valid email";
    if (mode === "register" && form.password.length < 8) next.password = "At least 8 characters";
    else if (!form.password) next.password = "Required";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (busy || !validate()) return;
    setBusy(true);
    setServerError("");
    try {
      const { email, password, name } = form;
      await api(`/api/auth/${mode}`, {
        method: "POST",
        body: JSON.stringify(mode === "login" ? { email, password } : { name, email, password }),
      });
      // Fails if the browser blocked the session cookie.
      const data = await api<{ user: User }>("/api/auth/me").catch(() => {
        throw new Error("Signed in, but your browser blocked the session cookie.");
      });
      setOrdersLoading(true);
      setUser(data.user);
      setForm(EMPTY_FORM);
      showToast(mode === "login" ? "Welcome back!" : "Account created — welcome!");
      if (from) navigate(from, { replace: true });
    } catch (error) {
      setServerError(error instanceof Error ? error.message : "Something went wrong");
    } finally {
      setBusy(false);
    }
  };

  const handleChangePassword = async (e: FormEvent) => {
    e.preventDefault();
    if (pwBusy) return;
    if (pwForm.newPassword.length < 8) {
      setPwMsg({ text: "New password must be at least 8 characters.", ok: false });
      return;
    }
    setPwBusy(true);
    setPwMsg(null);
    try {
      await api("/api/auth/change-password", {
        method: "POST",
        body: JSON.stringify(pwForm),
      });
      setPwForm({ currentPassword: "", newPassword: "" });
      setPwMsg({ text: "Password updated.", ok: true });
      showToast("Password updated");
    } catch (error) {
      setPwMsg({ text: error instanceof Error ? error.message : "Couldn't update password", ok: false });
    } finally {
      setPwBusy(false);
    }
  };

  const logout = async () => {
    try {
      await api("/api/auth/logout", { method: "POST" });
      setUser(null);
      setOrders([]);
      showToast("Signed out");
    } catch {
      showToast("Couldn't sign out, try again");
    }
  };

  if (loading) {
    return <p className="text-text-muted text-center py-24">Loading...</p>;
  }

  if (user) {
    return (
      <>
        <PageBanner eyebrow="Account" title={`Welcome, ${user.name}`} subtitle={user.email} />
        <div className="max-w-[1000px] mx-auto px-5 py-12 grid lg:grid-cols-[1fr_320px] gap-8 items-start">
          {/* Order History */}
          <section className="bg-panel border border-line rounded-lg p-6">
            <h2 className="text-white text-lg font-black uppercase border-b border-line pb-4 mb-5">
              Order History
            </h2>
            {ordersLoading ? (
              <p className="text-text-muted text-sm py-6">Loading orders...</p>
            ) : orders.length === 0 ? (
              <div className="text-center py-10">
                <p className="text-text-muted text-sm mb-4">You haven't placed any orders yet.</p>
                <Link
                  to="/shop"
                  className="inline-block py-2.5 px-6 text-xs font-bold text-white uppercase border border-red rounded hover:bg-red transition-colors"
                >
                  Browse the Shop
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => {
                  const status = order.status ?? "confirmed";
                  return (
                    <article key={order.id} className="border border-line rounded-lg p-4 bg-bg/50">
                      <div className="flex flex-wrap justify-between items-center gap-2 mb-3">
                        <div>
                          <p className="text-white font-bold text-sm">Order #{order.id}</p>
                          <p className="text-text-dim text-xs">
                            {new Date(order.created_at).toLocaleDateString(undefined, {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })}
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className={`text-[11px] font-bold uppercase px-2.5 py-0.5 border rounded ${STATUS_STYLE[status] ?? STATUS_STYLE.confirmed}`}>
                            {status}
                          </span>
                          <span className="text-red font-black text-sm">
                            {formatPrice(order.total_cents / 100)}
                          </span>
                        </div>
                      </div>
                      {order.items?.length ? (
                        <ul className="space-y-1 text-xs text-text-muted border-t border-line pt-3">
                          {order.items.map((item) => (
                            <li key={item.product_id} className="flex justify-between gap-4">
                              <span className="truncate">{item.title} × {item.qty}</span>
                              <span className="shrink-0">{formatPrice((item.price_cents * item.qty) / 100)}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* Sidebar */}
          <aside className="space-y-6">
            <div className="bg-panel border border-line rounded-lg p-6 flex flex-col gap-3">
              {user.role === "admin" && (
                <Link
                  to="/admin"
                  className="text-center py-3 px-6 text-sm font-bold text-white uppercase tracking-wide border border-red bg-red/15 rounded hover:bg-red transition-colors"
                >
                  Admin Dashboard
                </Link>
              )}
              <Link
                to="/cart"
                className="text-center py-3 px-6 text-sm font-bold text-white uppercase tracking-wide border border-line rounded hover:border-red transition-colors"
              >
                View Cart
              </Link>
              <Link
                to="/wishlist"
                className="text-center py-3 px-6 text-sm font-bold text-white uppercase tracking-wide border border-line rounded hover:border-red transition-colors"
              >
                View Wishlist
              </Link>
              <button
                onClick={logout}
                className="py-3 px-6 text-sm font-bold text-white uppercase tracking-wide bg-red rounded hover:bg-red-dark transition-colors"
              >
                Sign Out
              </button>
            </div>

            <form onSubmit={handleChangePassword} className="bg-panel border border-line rounded-lg p-6 space-y-4">
              <h3 className="text-white text-sm font-black uppercase">Change Password</h3>
              <div>
                <label htmlFor="pw-current" className="block text-text-muted text-xs uppercase mb-1.5">Current Password</label>
                <input
                  id="pw-current"
                  type="password"
                  autoComplete="current-password"
                  value={pwForm.currentPassword}
                  onChange={(e) => setPwForm((f) => ({ ...f, currentPassword: e.target.value }))}
                  className="w-full bg-bg border border-line rounded px-3 py-2 text-sm text-white outline-none focus:border-red"
                />
              </div>
              <div>
                <label htmlFor="pw-new" className="block text-text-muted text-xs uppercase mb-1.5">New Password</label>
                <input
                  id="pw-new"
                  type="password"
                  autoComplete="new-password"
                  value={pwForm.newPassword}
                  onChange={(e) => setPwForm((f) => ({ ...f, newPassword: e.target.value }))}
                  className="w-full bg-bg border border-line rounded px-3 py-2 text-sm text-white outline-none focus:border-red"
                />
              </div>
              {pwMsg && (
                <p role="alert" className={`text-xs ${pwMsg.ok ? "text-emerald-400" : "text-red"}`}>
                  {pwMsg.text}
                </p>
              )}
              <button
                type="submit"
                disabled={pwBusy}
                className="w-full py-2.5 text-xs font-bold uppercase text-white border border-red rounded hover:bg-red transition-colors disabled:opacity-50"
              >
                {pwBusy ? "Updating..." : "Update Password"}
              </button>
            </form>
          </aside>
        </div>
      </>
    );
  }

  return (
    <>
      <PageBanner eyebrow="Account" title={mode === "login" ? "Sign In" : "Create Account"} />
      <div className="max-w-[420px] mx-auto px-5 py-14">
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          {mode === "register" && (
            <div>
              <label htmlFor="account-name" className="block text-text-muted text-xs uppercase mb-2">Name</label>
              <input id="account-name" name="name" autoComplete="name" value={form.name} onChange={handleChange} className="w-full bg-panel border border-line rounded px-4 py-3 text-white outline-none focus:border-red" />
              {errors.name && <p className="text-red text-xs mt-1">{errors.name}</p>}
            </div>
          )}
          <div>
            <label htmlFor="account-email" className="block text-text-muted text-xs uppercase mb-2">Email</label>
            <input id="account-email" name="email" type="email" autoComplete="email" value={form.email} onChange={handleChange} className="w-full bg-panel border border-line rounded px-4 py-3 text-white outline-none focus:border-red" />
            {errors.email && <p className="text-red text-xs mt-1">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="account-password" className="block text-text-muted text-xs uppercase mb-2">Password</label>
            <input id="account-password" type="password" name="password" autoComplete={mode === "login" ? "current-password" : "new-password"} value={form.password} onChange={handleChange} className="w-full bg-panel border border-line rounded px-4 py-3 text-white outline-none focus:border-red" />
            {errors.password && <p className="text-red text-xs mt-1">{errors.password}</p>}
          </div>
          {serverError && <p role="alert" className="text-red text-sm">{serverError}</p>}
          <button
            type="submit"
            disabled={busy}
            className="disabled:opacity-50 w-full py-3 px-6 text-sm font-bold text-white uppercase tracking-wide bg-red rounded hover:bg-red-dark transition-colors"
          >
            {mode === "login" ? "Sign In" : "Create Account"}
          </button>
        </form>
        <p className="text-text-muted text-sm text-center mt-6">
          {mode === "login" ? "New to RaceCore?" : "Already have an account?"}{" "}
          <button
            onClick={() => setMode(mode === "login" ? "register" : "login")}
            className="text-red font-bold hover:underline"
          >
            {mode === "login" ? "Create an account" : "Sign in"}
          </button>
        </p>
      </div>
    </>
  );
}
