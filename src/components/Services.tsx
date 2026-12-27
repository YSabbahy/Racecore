import { services } from "../data/siteData";

export default function Services() {
  return (
    <section className="w-full border-t border-red py-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-4 text-center max-w-[1200px] mx-auto px-5">
        {services.map((service) => (
          <div key={service.title} className="p-5">
            <i className={`${service.icon} text-3xl sm:text-[50px] text-red`}></i>
            <h2 className="text-sm sm:text-lg mt-5 text-white/70">{service.title}</h2>
            <p className="text-xs mt-1.5 text-[#444]">{service.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
