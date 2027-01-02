import { useState } from "react";
import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";
import { formatPrice } from "../data/products";
import { useProducts } from "../hooks/useProducts";
import useSEO from "../hooks/useSEO";
import { buildKit, optionsFor, styles, type Style } from "../lib/kit";

const names: Record<string, string> = {
  Helmets: "Helmet", "Racing Suits": "Suit", Jackets: "Jacket",
  Gloves: "Gloves", Boots: "Boots", Accessories: "Backpack",
};

export default function Kit() {
  useSEO({ title: "Build Your Kit", description: "Pick your riding style and budget, get a full gear kit." });
  const products = useProducts();
  const { addManyToCart } = useStore();
  const [style, setStyle] = useState<Style>("track");
  const [budget, setBudget] = useState(2000);
  const [swaps, setSwaps] = useState<Record<string, number>>({});

  // The suggested kit, with any piece the rider swapped by hand.
  const items = buildKit(products, style, budget).items.map(
    (p) => products.find((x) => x.id === swaps[p.subcategory]) ?? p
  );
  const total = items.reduce((sum, p) => sum + p.price, 0);
  const saved = items.reduce((sum, p) => sum + Math.max(0, (p.oldPrice ?? p.price) - p.price), 0);
  const left = budget - total;

  const swap = (part: string, currentId: number) => {
    const options = optionsFor(products, style, part);
    if (options.length < 2) return;
    const next = options[(options.findIndex((p) => p.id === currentId) + 1) % options.length];
    setSwaps((s) => ({ ...s, [part]: next.id }));
  };

  return (
    <div className="max-w-[1200px] mx-auto px-5 py-10 sm:py-14">
      <header className="mb-8 border-l-4 border-red pl-5">
        <h1 className="text-white text-3xl sm:text-5xl font-black uppercase leading-none">Build your kit</h1>
        <p className="text-text-muted mt-3">Set how you ride and what you want to spend, then swap any piece.</p>
      </header>

      <div className="grid sm:grid-cols-2 gap-6 bg-panel border border-line rounded-lg p-5 sm:p-6 mb-8">
        <fieldset>
          <legend className="text-white font-bold mb-3">Riding style</legend>
          <div className="grid grid-cols-3 gap-2">
            {(Object.keys(styles) as Style[]).map((key) => (
              <button key={key} type="button" aria-pressed={key === style}
                onClick={() => { setStyle(key); setSwaps({}); }}
                className={`py-3 px-2 text-xs sm:text-sm font-bold rounded border transition-colors ${key === style ? "bg-red border-red text-white" : "border-line text-text-muted hover:border-red"}`}>
                {styles[key].label}
              </button>
            ))}
          </div>
        </fieldset>
        <label className="text-white font-bold">
          Budget <span className="float-right text-red">{formatPrice(budget)}</span>
          <input type="range" min={600} max={3000} step={50} value={budget}
            onChange={(e) => { setBudget(Number(e.target.value)); setSwaps({}); }}
            className="block w-full mt-6 accent-[#cc1520]" />
        </label>
      </div>

      {items.length ? (
        <div className="grid lg:grid-cols-[1fr_320px] gap-6 items-start">
          <ul className={`grid grid-cols-2 gap-4 ${items.length === 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
            {items.map((p) => (
              <li key={p.subcategory} className="flex flex-col bg-panel border border-line rounded-lg p-3 hover:border-red transition-colors">
                <h2 className="text-white text-sm font-bold mb-2">{names[p.subcategory]}</h2>
                <Link to={`/product/${p.slug}`} className="block">
                  <div className="w-full aspect-square bg-[#181a1f] rounded overflow-hidden">
                    <img src={p.image} alt={p.title} className="w-full h-full object-contain" />
                  </div>
                  <p className="text-text-muted text-xs sm:text-sm mt-3 line-clamp-2 min-h-[2.8em]">{p.title}</p>
                </Link>
                <div className="flex items-center gap-2 my-2">
                  <p className="text-red font-black">{formatPrice(p.price)}</p>
                  {p.oldPrice && p.oldPrice > p.price && (
                    <span className="text-text-dim line-through text-xs">{formatPrice(p.oldPrice)}</span>
                  )}
                </div>
                {optionsFor(products, style, p.subcategory).length > 1 && (
                  <button type="button" onClick={() => swap(p.subcategory, p.id)}
                    aria-label={`Change ${names[p.subcategory]}`}
                    className="mt-auto py-2 text-xs font-bold text-white border border-line rounded hover:border-red transition-colors">
                    Change
                  </button>
                )}
              </li>
            ))}
          </ul>

          <aside className="bg-panel border border-line border-t-4 border-t-red rounded-lg p-6 lg:sticky lg:top-28">
            <h2 className="text-white text-lg font-black uppercase mb-4">Your kit</h2>
            <ul className="space-y-2 text-sm border-b border-line pb-4">
              {items.map((p) => (
                <li key={p.subcategory} className="flex justify-between text-text-muted">
                  <span>{names[p.subcategory]}</span><span>{formatPrice(p.price)}</span>
                </li>
              ))}
            </ul>
            <p className="flex justify-between text-white text-xl font-black mt-4">
              <span>Total</span><span>{formatPrice(total)}</span>
            </p>
            {saved > 0 && <p className="text-text-dim text-xs mt-1">You save {formatPrice(saved)}</p>}
            <div className="h-1.5 bg-line rounded mt-4 overflow-hidden">
              <div className="h-full bg-red transition-all" style={{ width: `${Math.min(100, (total / budget) * 100)}%` }} />
            </div>
            <p role="status" className={`text-sm mt-2 ${left < 0 ? "text-red font-bold" : "text-text-muted"}`}>
              {left < 0 ? `${formatPrice(-left)} over budget` : `${formatPrice(left)} left in budget`}
            </p>
            <button type="button" onClick={() => addManyToCart(items)}
              className="w-full mt-5 py-3.5 text-sm font-bold uppercase text-white bg-red rounded hover:bg-red-dark transition-colors">
              Add kit to cart
            </button>
          </aside>
        </div>
      ) : (
        <p className="text-center text-text-muted py-16">No in-stock gear available for this style right now.</p>
      )}
    </div>
  );
}
