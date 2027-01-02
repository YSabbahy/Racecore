import { Link } from "react-router-dom";
import { categories } from "../data/siteData";

export default function Categories() {
  return (
    <div className="w-full bg-bg flex flex-col sm:flex-row justify-between max-w-[1200px] mx-auto pt-16 sm:pt-24 px-5 gap-5 sm:gap-6">
      {categories.map((cat) => (
        <div
          key={cat.id}
          className="category-card relative flex-none sm:flex-1 aspect-[2/3] w-full max-w-[420px] mx-auto sm:max-w-none rounded-lg flex items-end p-6 lg:p-10 overflow-hidden border border-line transition-all duration-400 hover:-translate-y-1 hover:border-red"
        >
          <img
            src={cat.image}
            alt=""
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="category-content relative z-[2] w-full text-center">
            <h2 className="text-xl lg:text-2xl font-extrabold text-text uppercase mb-4 tracking-wide">
              {cat.title}
            </h2>
            <Link
              to={cat.href}
              className="inline-block py-2.5 px-6 text-xs font-bold text-white uppercase bg-transparent border-2 border-red tracking-wide cursor-pointer hover:bg-red transition-colors"
            >
              Shop Now
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}
