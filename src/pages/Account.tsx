import type { ChangeEvent, FormEvent } from "react";
import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { useStore } from "../context/StoreContext";
import useSEO from "../hooks/useSEO";
import { api } from "../lib/api";

const EMPTY_FORM = { name: "", email: "", password: "" };
type FormErrors = Partial<Record<keyof typeof EMPTY_FORM, string>>;

interface User {
  name: string;
  email: string;
}

export default function Account() {
  const { showToast } = useStore();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [serverError, setServerError] = useState("");
  const navigate = useNavigate();
  const from: string | undefined = useLocation().state?.from;
  useSEO({
    title: user ? "My Account" : "Sign In",
    description: "Sign in to your RaceCore account.",
  });
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});

  useEffect(() => {
    api<{ user: User }>("/api/auth/me")
      .then((data) => setUser(data.user))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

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

  const logout = async () => {
    try {
      await api("/api/auth/logout", { method: "POST" });
      setUser(null);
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
        <PageBanner eyebrow="Account" title={`Welcome, ${user.name}`} />
        <div className="max-w-[500px] mx-auto px-5 py-14 text-center">
          <p className="text-text-muted mb-8">{user.email}</p>
          <div className="flex flex-col gap-3">
            <Link
              to="/cart"
              className="py-3 px-6 text-sm font-bold text-white uppercase tracking-wide border border-line hover:border-red transition-colors"
            >
              View Cart
            </Link>
            <Link
              to="/wishlist"
              className="py-3 px-6 text-sm font-bold text-white uppercase tracking-wide border border-line hover:border-red transition-colors"
            >
              View Wishlist
            </Link>
            <button
              onClick={logout}
              className="py-3 px-6 text-sm font-bold text-white uppercase tracking-wide bg-red hover:bg-red-dark transition-colors"
            >
              Sign Out
            </button>
          </div>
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
              <input id="account-name" name="name" value={form.name} onChange={handleChange} className="w-full bg-panel border border-line px-4 py-3 text-white outline-none focus:border-red" />
              {errors.name && <p className="text-red text-xs mt-1">{errors.name}</p>}
            </div>
          )}
          <div>
            <label htmlFor="account-email" className="block text-text-muted text-xs uppercase mb-2">Email</label>
            <input id="account-email" name="email" value={form.email} onChange={handleChange} className="w-full bg-panel border border-line px-4 py-3 text-white outline-none focus:border-red" />
            {errors.email && <p className="text-red text-xs mt-1">{errors.email}</p>}
          </div>
          <div>
            <label htmlFor="account-password" className="block text-text-muted text-xs uppercase mb-2">Password</label>
            <input id="account-password" type="password" name="password" value={form.password} onChange={handleChange} className="w-full bg-panel border border-line px-4 py-3 text-white outline-none focus:border-red" />
            {errors.password && <p className="text-red text-xs mt-1">{errors.password}</p>}
          </div>
          {serverError && <p role="alert" className="text-red text-sm">{serverError}</p>}
          <button
            type="submit"
            disabled={busy}
            className="disabled:opacity-50 w-full py-3 px-6 text-sm font-bold text-white uppercase tracking-wide bg-red hover:bg-red-dark transition-colors"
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
