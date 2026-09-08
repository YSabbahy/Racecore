import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.jsx";
import { StoreProvider } from "./context/StoreContext";
import ErrorBoundary from "./components/ErrorBoundary";

// Counterpart to public/404.html: if we landed here via that redirect (a
// direct load or refresh on an inner route under GitHub Pages), swap the
// "?redirect=/racecore-react/shop" query back into the real URL via
// history.replaceState BEFORE BrowserRouter reads location — so React
// Router sees /racecore-react/shop from the start, not the query-string
// version, and there's no visible flash of the wrong route.
const redirect = new URLSearchParams(window.location.search).get("redirect");
if (redirect) {
  window.history.replaceState(null, "", redirect);
}

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* Last-resort net: catches errors outside Layout too (Header, the
        router itself, StoreProvider), so a bug there can't blank the whole
        page either. */}
    <ErrorBoundary>
      {/* basename must match vite.config.js's `base` — otherwise every
          <Link to="/shop"> etc. resolves against the domain root
          (username.github.io/shop) instead of the actual deployed path
          (username.github.io/racecore-react/shop). import.meta.env.BASE_URL
          is set by Vite from that same `base` config, so the two can't
          drift apart. */}
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <StoreProvider>
          <App />
        </StoreProvider>
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>
);
