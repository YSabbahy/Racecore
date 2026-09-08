import { raceProtocols } from "../data/siteData";

export default function RaceProtocols() {
  return (
    <section className="bg-black py-16 sm:py-[100px] px-5 sm:px-[5%] grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-8 sm:gap-[50px]">
      <div className="main-title">
        <h2 className="text-3xl sm:text-[50px] text-white leading-[1.1] font-black">
          <span className="text-red">RACE</span> PROTOCOLS
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-0.5">
        {raceProtocols.map((item, i) => (
          <div
            key={item.number}
            className="feature-item p-6 sm:p-10 bg-panel relative transition-colors duration-500 hover:bg-[#151515]"
            style={{ animationDelay: `${0.2 * (i + 1)}s` }}
          >
            <span className="block text-6xl sm:text-[100px] font-black text-[#1a1a1a] mb-5">
              {item.number}
            </span>
            <h3 className="text-white text-xl mb-2.5">{item.title}</h3>
            <p className="text-[#555]">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
