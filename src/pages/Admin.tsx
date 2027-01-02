import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../data/products";
import { invalidateProductsCache } from "../hooks/useProducts";
import useSEO from "../hooks/useSEO";
import { api } from "../lib/api";
import type { Category } from "../types";

interface ApiProduct {
  id: number;
  title: string;
  description: string;
  category: Category;
  subcategory: string;
  price_cents: number;
  stock: number;
}

interface AdminOrder {
  id: number;
  user_id: number;
  total_cents: number;
  status: string;
  created_at: string;
  shipping?: { name?: string; email?: string; city?: string };
}

const EMPTY_PRODUCT = {
  title: "",
  description: "",
  category: "gear" as Category,
  subcategory: "Helmets",
  price: "",
  stock: "10",
};

const ORDER_STATUSES = ["pending", "confirmed", "shipped", "delivered", "cancelled"];

export default function Admin() {
  useSEO({ title: "Admin Dashboard", description: "Manage RaceCore products and orders." });
  const { showToast } = useStore();
  const [allowed, setAllowed] = useState<boolean | null>(null);
  const [tab, setTab] = useState<"products" | "orders">("products");
  const [products, setProducts] = useState<ApiProduct[]>([]);
  const [orders, setOrders] = useState<AdminOrder[]>([]);
  const [form, setForm] = useState(EMPTY_PRODUCT);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [busy, setBusy] = useState(false);

  const loadData = async () => {
    const [pData, oData] = await Promise.all([
      api<{ products: ApiProduct[] }>("/api/products"),
      api<{ orders: AdminOrder[] }>("/api/orders"),
    ]);
    setProducts(pData.products);
    setOrders(oData.orders);
  };

  useEffect(() => {
    api<{ user: { role?: string } }>("/api/auth/me")
      .then((res) => {
        const isAdmin = res.user.role === "admin";
        setAllowed(isAdmin);
        if (isAdmin) loadData().catch(console.error);
      })
      .catch(() => setAllowed(false));
  }, []);

  if (allowed === null) {
    return <p className="text-text-muted text-center py-24">Checking permissions...</p>;
  }

  if (!allowed) {
    return (
      <>
        <PageBanner eyebrow="Restricted" title="Admin Only" />
        <div className="max-w-[500px] mx-auto px-5 py-20 text-center">
          <p className="text-text-muted mb-6">Sign in with an admin account to manage products and orders.</p>
          <Link to="/account" className="inline-block py-3 px-8 text-sm font-bold text-white uppercase bg-red rounded hover:bg-red-dark transition-colors">
            Go to Account
          </Link>
        </div>
      </>
    );
  }

  const submitProduct = async (e: FormEvent) => {
    e.preventDefault();
    if (busy) return;
    const priceCents = Math.round(Number(form.price) * 100);
    const stock = Number(form.stock);
    if (!form.title.trim() || !form.description.trim() || !form.subcategory.trim() || !(priceCents > 0) || !(stock >= 0)) {
      showToast("Fill in all fields with valid values");
      return;
    }
    setBusy(true);
    try {
      const payload = {
        title: form.title.trim(),
        description: form.description.trim(),
        category: form.category,
        subcategory: form.subcategory.trim(),
        price_cents: priceCents,
        stock: Math.floor(stock),
      };
      if (editingId) {
        await api(`/api/products/${editingId}`, { method: "PATCH", body: JSON.stringify(payload) });
        showToast("Product updated");
      } else {
        await api("/api/products", { method: "POST", body: JSON.stringify(payload) });
        showToast("Product created");
      }
      invalidateProductsCache();
      setForm(EMPTY_PRODUCT);
      setEditingId(null);
      await loadData();
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Failed to save product");
    } finally {
      setBusy(false);
    }
  };

  const startEdit = (p: ApiProduct) => {
    setEditingId(p.id);
    setForm({
      title: p.title,
      description: p.description,
      category: p.category,
      subcategory: p.subcategory,
      price: (p.price_cents / 100).toFixed(2),
      stock: String(p.stock),
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteProduct = async (id: number) => {
    try {
      await api(`/api/products/${id}`, { method: "DELETE" });
      invalidateProductsCache();
      setProducts((list) => list.filter((p) => p.id !== id));
      showToast("Product removed");
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Failed to delete");
    }
  };

  const updateOrderStatus = async (id: number, status: string) => {
    try {
      await api(`/api/orders/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) });
      setOrders((list) => list.map((o) => (o.id === id ? { ...o, status } : o)));
      showToast(`Order #${id} → ${status}`);
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Failed to update order");
    }
  };

  return (
    <>
      <PageBanner eyebrow="Admin" title="Store Management" />
      <div className="max-w-[1200px] mx-auto px-5 py-10">
        <div className="flex gap-3 mb-8">
          <button
            onClick={() => setTab("products")}
            className={`px-5 py-2.5 text-xs font-bold uppercase rounded border transition-colors ${tab === "products" ? "bg-red border-red text-white" : "border-line text-text-muted hover:border-red"}`}
          >
            Products ({products.length})
          </button>
          <button
            onClick={() => setTab("orders")}
            className={`px-5 py-2.5 text-xs font-bold uppercase rounded border transition-colors ${tab === "orders" ? "bg-red border-red text-white" : "border-line text-text-muted hover:border-red"}`}
          >
            Orders ({orders.length})
          </button>
        </div>

        {tab === "products" ? (
          <div className="grid lg:grid-cols-[360px_1fr] gap-8 items-start">
            <form onSubmit={submitProduct} className="bg-panel border border-line rounded-lg p-6 space-y-4">
              <h2 className="text-white font-black uppercase text-base">
                {editingId ? `Edit Product #${editingId}` : "Add Product"}
              </h2>
              <input placeholder="Title" value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="w-full bg-bg border border-line rounded px-3 py-2 text-sm text-white outline-none focus:border-red" />
              <textarea placeholder="Description" rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full bg-bg border border-line rounded px-3 py-2 text-sm text-white outline-none focus:border-red resize-none" />
              <div className="grid grid-cols-2 gap-3">
                <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value as Category })} className="bg-bg border border-line rounded px-3 py-2 text-sm text-white outline-none focus:border-red">
                  <option value="gear">gear</option>
                  <option value="parts">parts</option>
                  <option value="superbikes">superbikes</option>
                </select>
                <input placeholder="Subcategory" value={form.subcategory} onChange={(e) => setForm({ ...form, subcategory: e.target.value })} className="bg-bg border border-line rounded px-3 py-2 text-sm text-white outline-none focus:border-red" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <input type="number" step="0.01" placeholder="Price ($)" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="bg-bg border border-line rounded px-3 py-2 text-sm text-white outline-none focus:border-red" />
                <input type="number" min="0" placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className="bg-bg border border-line rounded px-3 py-2 text-sm text-white outline-none focus:border-red" />
              </div>
              <div className="flex gap-2">
                <button type="submit" disabled={busy} className="flex-1 py-2.5 text-xs font-bold uppercase text-white bg-red rounded hover:bg-red-dark disabled:opacity-50">
                  {editingId ? "Save Changes" : "Create Product"}
                </button>
                {editingId && (
                  <button type="button" onClick={() => { setEditingId(null); setForm(EMPTY_PRODUCT); }} className="px-4 py-2.5 text-xs font-bold uppercase text-text-muted border border-line rounded hover:text-white">
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="bg-panel border border-line rounded-lg overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-line text-text-dim text-xs uppercase">
                  <tr>
                    <th className="p-3">ID</th>
                    <th className="p-3">Product</th>
                    <th className="p-3">Category</th>
                    <th className="p-3">Price</th>
                    <th className="p-3">Stock</th>
                    <th className="p-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-line">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-bg/40">
                      <td className="p-3 text-text-dim">{p.id}</td>
                      <td className="p-3 text-white font-semibold">{p.title}</td>
                      <td className="p-3 text-text-muted text-xs">{p.category} / {p.subcategory}</td>
                      <td className="p-3 text-red font-bold">{formatPrice(p.price_cents / 100)}</td>
                      <td className={`p-3 font-bold ${p.stock === 0 ? "text-red" : "text-emerald-400"}`}>{p.stock}</td>
                      <td className="p-3 text-right space-x-2 whitespace-nowrap">
                        <button onClick={() => startEdit(p)} className="text-xs text-text-muted hover:text-white">Edit</button>
                        <button onClick={() => deleteProduct(p.id)} className="text-xs text-red hover:underline">Delete</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-panel border border-line rounded-lg overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-line text-text-dim text-xs uppercase">
                <tr>
                  <th className="p-3">Order</th>
                  <th className="p-3">Customer</th>
                  <th className="p-3">Date</th>
                  <th className="p-3">Total</th>
                  <th className="p-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {orders.map((o) => (
                  <tr key={o.id}>
                    <td className="p-3 text-white font-bold">#{o.id}</td>
                    <td className="p-3 text-text-muted">{o.shipping?.name ?? `User #${o.user_id}`}</td>
                    <td className="p-3 text-text-dim text-xs">{new Date(o.created_at).toLocaleDateString()}</td>
                    <td className="p-3 text-red font-bold">{formatPrice(o.total_cents / 100)}</td>
                    <td className="p-3">
                      <select
                        value={o.status ?? "confirmed"}
                        onChange={(e) => updateOrderStatus(o.id, e.target.value)}
                        className="bg-bg border border-line rounded px-2.5 py-1 text-xs text-white uppercase outline-none focus:border-red"
                      >
                        {ORDER_STATUSES.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </>
  );
}
