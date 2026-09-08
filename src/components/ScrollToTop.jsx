import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Without this, React Router keeps the browser's current scroll position
// when navigating between pages (it's not a full page load), so clicking
// from the bottom of one page to another lands you mid-scroll instead of
// at the top.
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
