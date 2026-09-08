import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import AnnouncementBar from "./AnnouncementBar";
import Footer from "./Footer";
import ScrollToTop from "./ScrollToTop";
import ErrorBoundary from "./ErrorBoundary";

export default function Layout() {
  const location = useLocation();
  return (
    <>
      <ScrollToTop />
      <Header />
      <AnnouncementBar />
      <main className="min-h-[50vh]">
        {/* Keyed by path so navigating to a new route after a crash (e.g. via
            "Back to Home" or the nav) resets the boundary instead of staying
            stuck on the error screen. */}
        <ErrorBoundary key={location.pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  );
}
