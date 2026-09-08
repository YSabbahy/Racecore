import PageBanner from "../components/PageBanner";
import useSEO from "../hooks/useSEO";

export default function Warranty() {
  useSEO({
    title: "Warranty",
    description: "Every RaceCore product is backed by a track-tested guarantee.",
  });
  return (
    <>
      <PageBanner
        eyebrow="Peace of mind"
        title="Warranty"
        subtitle="Every RaceCore product is backed by a track-tested guarantee."
      />
      <div className="max-w-[800px] mx-auto px-5 py-14 space-y-8">
        {[
          { title: "Bikes & Parts", text: "2-year manufacturer warranty covering defects in materials and workmanship. Wear items like tires and brake pads are excluded." },
          { title: "Riding Gear", text: "1-year warranty against stitching and zipper failure. Crash damage to armor is covered under our track-tested guarantee." },
          { title: "How to Claim", text: "Contact support with your order number and photos of the issue. Approved claims are repaired, replaced, or refunded within 10 business days." },
        ].map((item) => (
          <div key={item.title} className="border-l-2 border-red pl-5">
            <h3 className="text-white font-bold uppercase mb-2">{item.title}</h3>
            <p className="text-text-muted text-sm leading-relaxed">{item.text}</p>
          </div>
        ))}
      </div>
    </>
  );
}
