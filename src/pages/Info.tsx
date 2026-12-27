import { useParams, Navigate } from "react-router-dom";
import PageBanner from "../components/PageBanner";
import useSEO from "../hooks/useSEO";

const CONTENT: Record<string, { title: string; text: string }> = {
  telemetry: {
    title: "Telemetry",
    text: "Every RaceCore-equipped bike streams live telemetry — lean angle, throttle position, brake pressure, and lap sectors — straight to your phone so you can review and improve every session.",
  },
  dynamics: {
    title: "Dynamics",
    text: "Our chassis and suspension packages are tuned in-house on real circuits, balancing agility and stability so power reaches the tarmac instead of the air.",
  },
  aerodynamics: {
    title: "Aerodynamics",
    text: "Wind-tunnel-developed fairings and winglets cut drag and add downforce where it matters, keeping the front wheel planted under hard braking.",
  },
  maintenance: {
    title: "Maintenance",
    text: "Scheduled service plans, genuine parts, and certified technicians keep your bike race-ready. Book a service slot through any authorized RaceCore dealer.",
  },
  manuals: {
    title: "Manuals",
    text: "Owner's manuals and torque spec sheets for every RaceCore model are available on request from support — email us and we'll send the PDF for your model.",
  },
};

export default function Info() {
  const { slug } = useParams();
  const entry = slug ? CONTENT[slug] : undefined;
  useSEO({ title: entry?.title, description: entry?.text });

  if (!entry) return <Navigate to="/" replace />;

  return (
    <>
      <PageBanner eyebrow="RaceCore" title={entry.title} />
      <div className="max-w-[700px] mx-auto px-5 py-16">
        <p className="text-text-muted leading-relaxed text-base">{entry.text}</p>
      </div>
    </>
  );
}
