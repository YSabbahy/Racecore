import type { FormEvent } from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { footerColumns } from "../data/siteData";
import { useStore } from "../context/StoreContext";
import { api } from "../lib/api";

export default function Footer() {
  const { showToast } = useStore();
  const [email, setEmail] = useState("");

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) {
      showToast("Enter a valid email");
      return;
    }
    try {
      await api("/api/newsletter", { method: "POST", body: JSON.stringify({ email }) });
      showToast("You're subscribed!");
      setEmail("");
    } catch (error) {
      showToast(error instanceof Error ? error.message : "Couldn't subscribe, try again");
    }
  };

  return (
    <footer className="bg-[#050505] py-16 sm:py-20 px-5 sm:px-[5%] border-t border-red">
      <section className="flex flex-col md:flex-row justify-between items-center md:items-center gap-6 border-b border-[#1a1a1a] pb-10 mb-12">
        <div className="text-center md:text-left">
          <h2 className="text-xl sm:text-2xl tracking-[2px]">GET UPDATES</h2>
          <p className="text-text-muted mt-1">New gear and track day news in your inbox.</p>
        </div>
        <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-2.5 w-full md:w-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Your email"
            aria-label="Email address for newsletter"
            autoComplete="email"
            className="bg-panel2 border border-[#333] py-3 px-5 text-white w-full sm:w-[300px] outline-none rounded"
          />
          <button type="submit" className="bg-red text-white border-none py-3 px-8 font-bold cursor-pointer transition-colors hover:bg-red-dark rounded">
            Subscribe
          </button>
        </form>
      </section>

      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] gap-8 sm:gap-10">
        <div className="col-span-2 sm:col-span-3 lg:col-span-1">
          <Link to="/" className="text-3xl sm:text-[32px] text-white block mb-3">
            <span className="text-red">RACE</span>CORE
          </Link>
          <p className="text-[#8a8a8a] text-sm max-w-[220px]">
            Precision-engineered motorcycles and race gear for riders who accept nothing less than the podium.
          </p>
        </div>

        {footerColumns.map((col) => (
          <div key={col.title}>
            <h4 className="text-white mb-5 uppercase text-sm border-l-2 border-red pl-2.5">
              {col.title}
            </h4>
            <ul className="list-none p-0">
              {col.items.map((item) => (
                <li key={item.label} className="py-1.5">
                  <Link
                    to={item.href}
                    className="footer-link text-[#999] text-sm hover:text-red transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <p className="text-center text-[#8a8a8a] text-xs mt-12">
        © {new Date().getFullYear()} RaceCore. All rights reserved.
      </p>
    </footer>
  );
}
