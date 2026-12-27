import { useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import heroBg from '../assets/images/hero-portrait.webp';
import heroWide from '../assets/images/hero-wide.webp';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offsetTop, setOffsetTop] = useState(0);

  // The hero fills exactly what is left of the screen under the header and
  // announcement bar. Their height changes with screen width (text wraps), so
  // it is measured instead of hard-coded.
  useLayoutEffect(() => {
    const measure = () => setOffsetTop(sectionRef.current?.offsetTop ?? 0);
    measure();
    window.addEventListener('resize', measure);
    const observer = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(measure);
    observer?.observe(document.body);
    return () => {
      window.removeEventListener('resize', measure);
      observer?.disconnect();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full flex flex-col portrait:justify-center portrait:gap-8 landscape:flex-row landscape:items-center bg-[#070707] overflow-hidden hero h-[var(--hero-h)]"
      style={{ '--hero-h': `calc(100svh - ${offsetTop}px)` } as CSSProperties}
    >
      {/* object-contain: the whole bike is always visible, never cropped.
          Portrait: the image sits under the text. Landscape: on the right. */}
      {/* Landscape uses a copy of the photo with the backdrop and floor
          extended to the left, so it has no visible edge behind the text. */}
      <picture className="contents">
        <source media="(orientation: landscape)" srcSet={heroWide} />
        <img
          src={heroBg}
          alt=""
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="order-2 min-h-0 w-full shrink object-contain landscape:absolute landscape:right-0 landscape:bottom-0 landscape:h-[min(100%,73.9vw)] landscape:w-auto landscape:max-w-none"
        />
      </picture>
      <div
        className="hero-shade absolute inset-0 z-[2] hidden landscape:block pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, rgba(7,7,7,0.9) 0%, rgba(7,7,7,0.65) 28%, transparent 55%)',
        }}
      ></div>

      <div className="max-w-[1200px] mx-auto px-5 w-full shrink-0 relative z-[3] landscape:py-6">
        <div className="max-w-[600px] pl-0 md:pl-5">
          <h4
            className="hero-anim text-red uppercase tracking-[2px] text-sm font-bold mb-3"
            style={{ animationDelay: '0s' }}
          >
            Superbike Series
          </h4>
          <h1
            className="hero-anim text-[42px] sm:text-[56px] lg:text-[70px] font-black text-text leading-[1] uppercase tracking-[-1px]"
            style={{ animationDelay: '0.05s' }}
          >
            DOMINATE THE <span className="text-red">ASPHALT</span>
          </h1>
          <p
            className="mt-5 text-base hero-anim text-text-muted sm:text-lg"
            style={{ animationDelay: '0.1s' }}
          >
            Experience the ultimate racing performance.
          </p>
          <Link
            to="/shop"
            className="hero-anim btn-shine inline-block mt-6 py-3.5 px-8 text-sm font-bold text-white uppercase tracking-wide no-underline transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(204,21,32,0.5),0_4px_12px_rgba(204,21,32,0.25)]"
            style={{
              animationDelay: '0.15s',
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
