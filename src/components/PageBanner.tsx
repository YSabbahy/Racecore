interface Props {
  eyebrow?: string;
  title: string;
  subtitle?: string;
}

export default function PageBanner({ eyebrow, title, subtitle }: Props) {
  return (
    <div className="w-full border-b border-line bg-[#0a0a0a] py-12 sm:py-16 px-5">
      <div className="max-w-[1200px] mx-auto text-center">
        {eyebrow && (
          <p className="text-red text-xs sm:text-sm font-bold uppercase tracking-[3px] mb-3">
            {eyebrow}
          </p>
        )}
        <h1 className="text-white text-3xl sm:text-[44px] font-black uppercase tracking-wide">
          {title}
        </h1>
        {subtitle && (
          <p className="text-text-muted mt-4 max-w-[600px] mx-auto text-sm sm:text-base">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  );
}
