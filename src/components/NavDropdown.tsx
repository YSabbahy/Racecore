import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import type { NavLink } from "../types";

/**
 * A nav item with a submenu that used to only open on CSS `:hover`, which
 * meant it was unreachable by keyboard (Tab never opened it) and unreliable
 * on touch (tablets have no hover state, so a tap on the chevron could
 * navigate away via the link underneath instead of opening the menu).
 *
 * Here the chevron is its own <button> (buttons are keyboard- and
 * touch-operable by default), and one piece of state drives the menu for
 * mouse, keyboard, and touch alike instead of relying on :hover.
 */
export default function NavDropdown({ link }: { link: NavLink }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLLIElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;

    const node = containerRef.current;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        node?.querySelector("button")?.focus();
      }
    };
    const handleClickOutside = (e: MouseEvent) => {
      if (node && !node.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    // Closing on focus leaving the whole item covers Tab-ing past the last
    // submenu link, so the menu doesn't stay open once focus has moved on.
    const handleFocusOut = (e: FocusEvent) => {
      if (node && !node.contains(e.relatedTarget as Node | null)) {
        setOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    node?.addEventListener("focusout", handleFocusOut);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      node?.removeEventListener("focusout", handleFocusOut);
    };
  }, [open]);

  return (
    <li
      ref={containerRef}
      className="nav-dropdown relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
    >
      {/* The decorative corner-bracket hover effect (.nav-link::before/::after)
          is designed to frame ONE link as a single box. It has to live on
          this single outer wrapper — putting the "nav-link" class on the
          Link and the button separately (as an earlier pass did) drew two
          disjointed half-boxes instead of one clean one around the whole
          "Superbikes ⌄" item. */}
      <span className="nav-link inline-flex items-center text-text-muted text-sm font-semibold tracking-wide hover:text-text hover:bg-red/[0.16] transition-colors">
        <Link to={link.href} className="inline-block py-2 pl-4 pr-1 no-underline">
          {link.label}
        </Link>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={menuId}
          aria-label={`${open ? "Close" : "Open"} ${link.label} menu`}
          onClick={() => setOpen((o) => !o)}
          className="py-2 pl-1 pr-4"
        >
          <i
            className={`fas fa-chevron-down transition-transform ${open ? "rotate-180" : ""}`}
            style={{ fontSize: "10px" }}
          ></i>
        </button>
      </span>
      <ul
        id={menuId}
        className={`nav-dropdown-menu absolute top-full left-0 bg-[rgb(10,10,10)] mt-[7px] border border-white/[0.04] border-t-[3px] border-t-red list-none py-3 min-w-[220px] rounded shadow-[0_20px_40px_rgba(0,0,0,0.8),0_0_30px_rgba(204,21,32,0.06)] ${
          open ? "nav-dropdown-menu--open" : ""
        }`}
      >
        {link.dropdown?.map((item) => (
          <li key={item.label} className="w-full">
            <Link
              to={item.href}
              onClick={() => setOpen(false)}
              className="block w-full py-3 px-6 text-[#969696] text-[13px] font-medium no-underline tracking-wide hover:text-white hover:bg-red/[0.12] hover:pl-8 transition-all"
            >
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}
