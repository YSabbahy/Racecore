import { useState } from "react";
import PageBanner from "../components/PageBanner";
import useSEO from "../hooks/useSEO";

const DEALERS = [
  { city: "London, UK", name: "RaceCore Central London", phone: "+44 20 7946 0958" },
  { city: "Los Angeles, USA", name: "RaceCore West Coast", phone: "+1 213 555 0139" },
  { city: "Munich, Germany", name: "RaceCore Bavaria", phone: "+49 89 555 0172" },
  { city: "Tokyo, Japan", name: "RaceCore Shibuya", phone: "+81 3 5555 0148" },
  { city: "Sydney, Australia", name: "RaceCore Harbour City", phone: "+61 2 5550 1723" },
];

export default function Dealers() {
  useSEO({
    title: "Find a Dealer",
    description: "Locate a RaceCore showroom near you for fittings, service, and test rides.",
  });
  const [query, setQuery] = useState("");
  const filtered = DEALERS.filter((d) =>
    d.city.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <>
      <PageBanner
        eyebrow="Find us"
        title="Authorized Dealers"
        subtitle="Locate a RaceCore showroom near you for fittings, service, and test rides."
      />
      <div className="max-w-[700px] mx-auto px-5 py-14">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by city or country..."
          className="w-full bg-panel border border-line px-4 py-3 text-white outline-none focus:border-red mb-8"
        />
        <div className="space-y-4">
          {filtered.length ? (
            filtered.map((d) => (
              <div key={d.name} className="flex justify-between items-center bg-panel border border-line p-5">
                <div>
                  <h3 className="text-white font-bold uppercase">{d.name}</h3>
                  <p className="text-text-muted text-sm mt-1">{d.city}</p>
                </div>
                <a href={`tel:${d.phone.replace(/\s/g, "")}`} className="text-red text-sm font-bold hover:underline">
                  {d.phone}
                </a>
              </div>
            ))
          ) : (
            <p className="text-text-muted text-center py-8">No dealers match that search yet.</p>
          )}
        </div>
      </div>
    </>
  );
}
