import { useState } from "react";
import PageBanner from "../components/PageBanner";
import { useStore } from "../context/StoreContext";
import useSEO from "../hooks/useSEO";

interface RaceEvent {
  id: number;
  name: string;
  date: string;
  location: string;
  spots: number;
}

const EVENTS: RaceEvent[] = [
  { id: 1, name: "RaceCore Track Day — Silverstone", date: "Oct 18, 2026", location: "Silverstone, UK", spots: 12 },
  { id: 2, name: "Superbike Showdown", date: "Nov 2, 2026", location: "Laguna Seca, USA", spots: 5 },
  { id: 3, name: "Winter Gear Expo", date: "Dec 6, 2026", location: "Munich, Germany", spots: 20 },
  { id: 4, name: "RaceCore Track Day — Assen", date: "Jan 14, 2027", location: "Assen, Netherlands", spots: 15 },
];

export default function Events() {
  const { showToast } = useStore();
  useSEO({
    title: "Events",
    description: "Track days, expos, and race meets where RaceCore riders show up.",
  });
  const [registered, setRegistered] = useState<number[]>([]);

  const register = (event: RaceEvent) => {
    setRegistered((prev) => [...prev, event.id]);
    showToast(`You're registered for ${event.name}`);
  };

  return (
    <>
      <PageBanner
        eyebrow="Calendar"
        title="Upcoming Events"
        subtitle="Track days, expos, and race meets where RaceCore riders show up."
      />
      <div className="max-w-[900px] mx-auto px-5 py-12 space-y-4">
        {EVENTS.map((event) => {
          const isRegistered = registered.includes(event.id);
          return (
            <div
              key={event.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-panel border border-line p-5 sm:p-6"
            >
              <div>
                <h3 className="text-white font-bold uppercase tracking-wide">{event.name}</h3>
                <p className="text-text-muted text-sm mt-1">
                  <i className="fas fa-calendar-alt text-red mr-2"></i>{event.date}
                  <span className="mx-3 text-text-dim">|</span>
                  <i className="fas fa-map-marker-alt text-red mr-2"></i>{event.location}
                </p>
              </div>
              <button
                disabled={isRegistered}
                onClick={() => register(event)}
                className={`py-2.5 px-6 text-xs sm:text-sm font-bold uppercase tracking-wide transition-colors flex-shrink-0 ${
                  isRegistered
                    ? "bg-transparent border border-line text-text-dim cursor-default"
                    : "bg-red text-white hover:bg-red-dark"
                }`}
              >
                {isRegistered ? "Registered ✓" : `Register (${event.spots} spots left)`}
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}
