import { Link } from "react-router-dom";

export default function AnnouncementBar() {
  return (
    <div className="w-full bg-gradient-to-r from-bg via-[#181818] to-bg text-text-muted py-3 text-center border-t border-b border-red/35 relative z-[999]">
      <div className="max-w-[1200px] mx-auto px-5">
        <p className="text-[13px] tracking-wide m-0">
          Sale Up To <span className="text-red font-black uppercase">50%</span>{" "}
          Biggest Discounts. Hurry! Limited Period Offer{" "}
          <Link
            to="/shop"
            className="inline-block text-text font-bold ml-2 border-b-2 border-red pb-0.5 hover:text-red transition-colors"
          >
            Shop Now
          </Link>
        </p>
      </div>
    </div>
  );
}
