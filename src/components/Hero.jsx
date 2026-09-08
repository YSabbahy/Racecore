import { Link } from 'react-router-dom';
import heroBgMobile from '../assets/images/hero-mobile.webp';
import heroBg from '../assets/images/hero-desktop.webp';

export default function Hero() {
  return (
    <section className="relative w-full h-[50dvh] landscape:h-dvh flex items-center bg-bg overflow-hidden">
      {/* Real <img> instead of CSS background-image: a background-image set
          via inline style is invisible to the browser's fetch-priority
          heuristics (treated as low-priority / "maybe decorative"), and
          since this app renders client-side, it's also invisible to the
          preload scanner until React mounts. An <img> with fetchPriority
          "high" gets fetched as the high-priority LCP candidate it actually
          is, which is what this hero image is on every page load.
          <picture>/media swaps the crop by orientation — portrait phones
          AND tablets get the full-bike mobile crop, landscape gets the wide
          desktop shot — same art direction as before, just as a real <img>. */}
      <picture className="absolute inset-0 z-[1]">
        <source media="(orientation: landscape)" srcSet={heroBg} />
        <img
          src={heroBgMobile}
          alt=""
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover object-center landscape:object-right"
        />
      </picture>
      <div
        className="absolute inset-0 z-[2]"
        style={{
          background:
            'linear-gradient(105deg, rgba(4,2,2,0.96) 0%, rgba(8,4,4,0.82) 38%, rgba(12,6,6,0.35) 65%, transparent 100%)',
        }}
      ></div>

      <div className="max-w-[1200px] mx-auto px-5 w-full relative z-[3] -translate-y-8 landscape:translate-y-0">
        <div className="max-w-[600px] pl-0 md:pl-5">
          <h4
            className="hero-anim text-red uppercase tracking-[2px] text-sm font-bold mb-3"
            style={{ animationDelay: '0.2s' }}
          >
            Superbike Series
          </h4>
          <h1
            className="hero-anim text-[42px] sm:text-[56px] lg:text-[70px] font-black text-text leading-[1] uppercase tracking-[-1px]"
            style={{ animationDelay: '0.4s' }}
          >
            DOMINATE THE <span className="text-red">ASPHALT</span>
          </h1>
          <p
            className="mt-5 text-base hero-anim text-text-muted sm:text-lg"
            style={{ animationDelay: '0.6s' }}
          >
            Experience the ultimate racing performance.
          </p>
          <Link
            to="/shop"
            className="hero-anim btn-shine inline-block mt-6 py-3.5 px-8 text-sm font-bold text-white uppercase tracking-wide no-underline transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(204,21,32,0.5),0_4px_12px_rgba(204,21,32,0.25)]"
            style={{
              animationDelay: '0.8s',
              background: 'linear-gradient(135deg, #cc1520, #8f0e18)',
            }}
          >
            Shop Now
          </Link>
        </div>
      </div>
    </section>
  );
}
