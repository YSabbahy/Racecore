import { useState } from "react";
import { reviews } from "../data/siteData";

export default function Reviews() {
  const [index, setIndex] = useState(0);
  const current = reviews[index];

  const prev = () => setIndex((i) => (i === 0 ? reviews.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === reviews.length - 1 ? 0 : i + 1));

  return (
    <section className="bg-[#0c0c0c] py-16 sm:py-24 border-t border-b border-[#2d2d2d]">
      <div className="max-w-[900px] mx-auto relative px-12 sm:px-[60px]">
        <button
          aria-label="Previous review"
          onClick={prev}
          className="absolute top-1/2 -translate-y-1/2 left-0 bg-transparent border-none text-text-dimmer text-xl sm:text-2xl cursor-pointer transition-all hover:text-red hover:scale-125"
        >
          <i className="fas fa-chevron-left"></i>
        </button>

        <div className="text-center w-full">
          <h2 className="text-white text-xl sm:text-[26px] font-extrabold mb-6">
            <span className="text-red">RIDER</span> REVIEWS
          </h2>
          <p className="text-text-muted italic text-sm sm:text-base leading-[1.8] mb-8">
            {current.text}
          </p>

          <div className="flex items-center gap-4 w-fit mx-auto">
            <div
              className="w-16 h-16 sm:w-20 sm:h-20 shrink-0 flex items-center justify-center rounded-full border-2 border-red bg-panel text-white text-lg sm:text-xl font-extrabold"
              aria-hidden="true"
            >
              {current.name.split(" ").map((w) => w[0]).join("")}
            </div>
            <div className="flex flex-col items-start">
              <h4 className="text-base text-white m-0">{current.name}</h4>
              <p className="text-xs text-text-dim m-0">{current.role}</p>
            </div>
          </div>

          <div className="flex justify-center gap-2 mt-6">
            {reviews.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to review ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`w-2 h-2 rounded-full transition-colors ${
                  i === index ? "bg-red" : "bg-[#333]"
                }`}
              ></button>
            ))}
          </div>
        </div>

        <button
          aria-label="Next review"
          onClick={next}
          className="absolute top-1/2 -translate-y-1/2 right-0 bg-transparent border-none text-text-dimmer text-xl sm:text-2xl cursor-pointer transition-all hover:text-red hover:scale-125"
        >
          <i className="fas fa-chevron-right"></i>
        </button>
      </div>
    </section>
  );
}
