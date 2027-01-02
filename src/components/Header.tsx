import type { FormEvent } from "react";
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { navLinks, utilityLinks, socialLinks } from "../data/siteData";
import MobileMenu from "./MobileMenu";
import NavDropdown from "./NavDropdown";
import { useStore } from "../context/StoreContext";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { cartCount, wishlist } = useStore();
  const navigate = useNavigate();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMenuOpen(false);
        setIsSearchOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMenuOpen || isSearchOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMenuOpen, isSearchOpen]);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (!trimmed) return;
    setIsSearchOpen(false);
    navigate(`/shop?q=${encodeURIComponent(trimmed)}`);
    setSearchQuery("");
  };

  return (
    <header>
      {/* ===== TOP BAR (desktop only) ===== */}
      <div className="hidden lg:block bg-bg border-b border-line py-2.5 relative z-[1001]">
        <div className="max-w-[1200px] mx-auto px-5 flex justify-between items-center">
          <div className="flex items-center gap-4">
            {utilityLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="top-bar-link inline-block text-text-muted uppercase text-[11px] tracking-wider pr-4 pl-2 hover:text-text hover:bg-red/[0.08] transition-colors"
              >
                <i className={`fas ${link.icon} text-red text-[13px] mr-1`}></i>{" "}
                {link.label}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <span className="text-text-muted text-[11px] uppercase tracking-wider">
              Support:{" "}
              <a href="tel:+123456789" className="hover:text-text transition-colors">
                +123 456 789
              </a>
            </span>
            <div className="flex items-center gap-3 ml-2 pl-4 border-l border-[#242424]">
              {socialLinks.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.label}
                  className="top-social-link inline-flex items-center justify-center text-text-muted hover:text-text transition-colors"
                >
                  <i className={s.icon}></i>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ===== MAIN NAV ===== */}
      <nav className="bg-[rgba(12,12,12,0.97)] border-b border-line relative z-[1000] shadow-[0_6px_32px_rgba(0,0,0,0.7),0_1px_0_rgba(204,21,32,0.12)] py-3 lg:py-[18px]">
        <div className="max-w-[1200px] mx-auto px-5 flex justify-between items-center">
          {/* Mobile hamburger (left) */}
          <button
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open menu"
            className="lg:hidden text-text-muted text-2xl hover:text-red transition-colors"
          >
            <i className="fas fa-bars"></i>
          </button>

          {/* Logo */}
          <div className="logo">
            <Link
              to="/"
              className="text-text text-2xl font-extrabold tracking-[2px] no-underline"
            >
              <span className="text-red">RACE</span>CORE
            </Link>
          </div>

          {/* Desktop nav links */}
          <ul className="hidden lg:flex list-none m-0 p-0 gap-[30px] items-center">
            {navLinks.map((link) =>
              link.dropdown ? (
                <NavDropdown key={link.label} link={link} />
              ) : (
                <li key={link.label}>
                  <Link
                    to={link.href}
                    className="nav-link inline-block text-text-muted no-underline text-sm font-semibold tracking-wide py-2 px-4 hover:text-text hover:bg-red/[0.16] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              )
            )}
          </ul>

          {/* Icons */}
          <div className="flex gap-4 lg:gap-[22px] items-center">
            <button
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search"
              className="text-text-muted text-lg hover:text-red hover:-translate-y-0.5 transition-all"
            >
              <i className="fas fa-search"></i>
            </button>
            <Link to="/account" aria-label="Account" className="inline-block text-text-muted text-lg hover:text-red hover:-translate-y-0.5 transition-all">
              <i className="far fa-user"></i>
            </Link>
            <Link to="/wishlist" aria-label="Wishlist" className="relative text-text-muted text-lg hover:text-red hover:-translate-y-0.5 transition-all">
              <i className="far fa-heart"></i>
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2.5 bg-red text-white text-[10px] w-4 h-4 rounded-full flex justify-center items-center font-bold">
                  {wishlist.length}
                </span>
              )}
            </Link>
            <Link to="/cart" aria-label="Shopping cart" className="relative text-text-muted text-lg hover:text-red hover:-translate-y-0.5 transition-all">
              <i className="fas fa-shopping-cart"></i>
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2.5 bg-red text-white text-[10px] w-4 h-4 rounded-full flex justify-center items-center font-bold">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>
        </div>
      </nav>

      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />

      {/* ===== SEARCH OVERLAY ===== */}
      {isSearchOpen && (
        <div
          className="fixed inset-0 bg-black/85 z-[1300] flex items-start justify-center pt-[15vh] px-5"
          onClick={() => setIsSearchOpen(false)}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSearchSubmit}
            className="w-full max-w-[600px] flex items-center gap-3 bg-[#0a0a0a] border border-red p-3 sm:p-4 rounded"
          >
            <i className="fas fa-search text-red text-lg"></i>
            <input
              autoFocus
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search bikes, gear, parts..."
              className="flex-1 bg-transparent outline-none text-white text-base placeholder:text-text-dim"
            />
            <button
              type="button"
              onClick={() => setIsSearchOpen(false)}
              aria-label="Close search"
              className="text-text-muted hover:text-red transition-colors text-xl"
            >
              <i className="fas fa-times"></i>
            </button>
          </form>
        </div>
      )}
    </header>
  );
}
