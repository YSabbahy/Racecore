import { useEffect } from "react";

const SITE_NAME = "RaceCore";
const DEFAULT_IMAGE = "/og-default.jpg";

function setMeta(attr: "name" | "property", key: string, content?: string) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

/**
 * Sets the document title plus the meta description / Open Graph / Twitter
 * card tags for the currently mounted page.
 *
 * Note: this only updates the live DOM, which fixes the browser tab title
 * and works for any share/preview tool that renders the page with JS. Bots
 * that fetch raw HTML without executing JS (this is how Facebook, WhatsApp,
 * and Slack unfurl links) will still only ever see the static defaults
 * baked into index.html, because this is a client-rendered SPA with no
 * server-side rendering. Getting accurate per-page previews on those
 * platforms needs prerendering or SSR for each route — this hook can't
 * substitute for that on its own.
 */
interface SEOOptions {
  title?: string;
  description?: string;
  image?: string;
  url?: string;
}

export default function useSEO({ title, description, image, url }: SEOOptions) {
  useEffect(() => {
    const fullTitle = title ? `${title} | ${SITE_NAME}` : SITE_NAME;
    document.title = fullTitle;

    setMeta("name", "description", description);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    const absoluteImage = image
      ? new URL(image, window.location.origin).href
      : new URL(DEFAULT_IMAGE, window.location.origin).href;

    setMeta("property", "og:image", absoluteImage);
    setMeta("property", "og:url", url || window.location.href);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", SITE_NAME);
    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", absoluteImage);
  }, [title, description, image, url]);
}
