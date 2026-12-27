import { Link } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import useSEO from "../hooks/useSEO";

export default function TrackDays() {
  useSEO({
    title: "Track Days",
    description: "Book seat time on some of the world's best circuits with fellow RaceCore riders.",
  });
  return (
    <>
      <PageBanner
        eyebrow="Get on the tarmac"
        title="Track Days"
        subtitle="Book seat time on some of the world's best circuits with fellow RaceCore riders."
      />
      <div className="max-w-[900px] mx-auto px-5 py-14 grid sm:grid-cols-3 gap-8 text-center">
        {[
          { icon: "fa-bolt", title: "Novice Sessions", text: "Guided laps with a certified coach for riders new to the track." },
          { icon: "fa-flag-checkered", title: "Open Track", text: "Unrestricted sessions for licensed and experienced riders." },
          { icon: "fa-trophy", title: "Pro Clinics", text: "Data-driven coaching with lap-time analysis and video review." },
        ].map((item) => (
          <div key={item.title} className="bg-panel border border-line p-6">
            <i className={`fas ${item.icon} text-red text-3xl mb-4`}></i>
            <h3 className="text-white font-bold uppercase mb-2">{item.title}</h3>
            <p className="text-text-muted text-sm">{item.text}</p>
          </div>
        ))}
      </div>
      <div className="text-center pb-16">
        <Link
          to="/events"
          className="inline-block py-3 px-8 text-sm font-bold text-white uppercase tracking-wide bg-red hover:bg-red-dark transition-colors"
        >
          View Scheduled Track Days
        </Link>
      </div>
    </>
  );
}
