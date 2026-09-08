import { Link } from "react-router-dom";
import useSEO from "../hooks/useSEO";

export default function NotFound() {
  useSEO({ title: "Page Not Found", description: "This page doesn't exist on RaceCore." });
  return (
    <div className="max-w-[500px] mx-auto text-center py-28 px-5">
      <h1 className="text-red text-6xl font-black mb-4">404</h1>
      <p className="text-text-muted mb-8">
        This page took a wrong turn and went off the track.
      </p>
      <Link
        to="/"
        className="inline-block py-3 px-8 text-sm font-bold text-white uppercase tracking-wide border-2 border-red hover:bg-red transition-all"
      >
        Back to Home
      </Link>
    </div>
  );
}
