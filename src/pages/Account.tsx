import type { ChangeEvent, FormEvent } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { useStore } from "../context/StoreContext";
import useSEO from "../hooks/useSEO";

const EMPTY_FORM = { name: "", email: "", password: "" };
type FormErrors = Partial<Record<keyof typeof EMPTY_FORM, string>>;

interface User {
  name: string;
  email: string;
}

function loadUser(): User | null {
  try {
    const raw = window.localStorage.getItem("racecore_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function Account() {
  const { showToast } = useStore();
  const [user, setUser] = useState<User | null>(loadUser);
  useSEO({
    title: user ? "My Account" : "Sign In",
    description: "Sign in to your RaceCore account.",
  });
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => setForm({ ...form, [e.target.name]: e.target.value });

  const validate = () => {
    const next: FormErrors = {};
    if (mode === "register" && !form.name.trim()) next.name = "Required";
    if (!/\S+@\S+\.\S+/.test(form.email)) next.email = "Enter a valid email";
    if (form.password.length < 4) next.password = "At least 4 characters";
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    const profile = { name: form.name || form.email.split("@")[0], email: form.email };
    window.localStorage.setItem("racecore_user", JSON.stringify(profile));
    setUser(profile);
    showToast(mode === "login" ? "Welcome back!" : "Account created — welcome!");
  };

  const logout = () => {
    window.localStorage.removeItem("racecore_user");
    setUser(null);
    showToast("Signed out");
  };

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
          <button
            type="submit"
            className="w-full py-3 px-6 text-sm font-bold text-white uppercase tracking-wide bg-red hover:bg-red-dark transition-colors"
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
        <p className="text-text-dim text-xs text-center mt-4">
          Demo account system — stored on this device only, no real backend.
        </p>
      </div>
    </>
  );
}
