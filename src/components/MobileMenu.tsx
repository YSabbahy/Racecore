import { useState } from "react";
import { Link } from "react-router-dom";
import { navLinks, utilityLinks } from "../data/siteData";

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: Props) {
  const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);

  const toggleSubmenu = (label: string) => {
    setOpenSubmenu((prev) => (prev === label ? null : label));
  };

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        className={`fixed inset-0 bg-black/70 z-[1100] transition-opacity duration-300 lg:hidden ${
          isOpen ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      />

      {/* Drawer */}
      <aside
        className={`fixed top-0 left-0 h-full w-[300px] max-w-[85vw] bg-[#0a0a0a] border-r border-line z-[1200] transform transition-transform duration-300 ease-in-out lg:hidden overflow-y-auto ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between px-5 py-5 border-b border-line">
          <Link to="/" onClick={onClose} className="text-text text-xl font-extrabold tracking-wider">
            <span className="text-red">RACE</span>CORE
          </Link>
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="text-text-muted text-2xl leading-none hover:text-red transition-colors"
          >
            <i className="fas fa-times"></i>
          </button>
        </div>

        <nav className="py-4">
          <ul className="list-none m-0 p-0">
            {navLinks.map((link) => (
              <li key={link.label} className="border-b border-line/60">
                {link.dropdown ? (
                  <>
                    <button
                      onClick={() => toggleSubmenu(link.label)}
                      className="w-full flex items-center justify-between px-5 py-4 text-text-muted font-semibold uppercase text-sm tracking-wide hover:text-text transition-colors"
                    >
                      {link.label}
                      <i
                        className={`fas fa-chevron-down text-xs transition-transform duration-300 ${
                          openSubmenu === link.label ? "rotate-180 text-red" : ""
                        }`}
                      ></i>
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-in-out ${
                        openSubmenu === link.label
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                      style={{ display: "grid" }}
                    >
                      <ul className="overflow-hidden list-none m-0 p-0 bg-black/40">
                        {link.dropdown.map((item) => (
                          <li key={item.label}>
                            <Link
                              to={item.href}
                              onClick={onClose}
                              className="block px-8 py-3 text-sm text-text-muted hover:text-white hover:bg-red/10 transition-colors"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </>
                ) : (
                  <Link
                    to={link.href}
                    onClick={onClose}
                    className="block px-5 py-4 text-text-muted font-semibold uppercase text-sm tracking-wide hover:text-text transition-colors"
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>

          <ul className="list-none m-0 p-0 mt-4 pt-4 border-t border-line/60">
            {utilityLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.href}
                  onClick={onClose}
                  className="flex items-center gap-3 px-5 py-3 text-xs uppercase tracking-wide text-text-muted hover:text-text transition-colors"
                >
                  <i className={`fas ${link.icon} text-red`}></i>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
    </>
  );
}
