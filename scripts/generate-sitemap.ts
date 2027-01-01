// Regenerates public/sitemap.xml from the current product catalog and the
// static site routes. Runs automatically before every build (see the
// "prebuild" script in package.json) so the sitemap can't silently drift
// out of sync with the products actually in src/data/products.ts — the
// alternative, a hand-maintained sitemap, is exactly the kind of file
// people forget to update when a product is added or removed.
//
// This reads products.ts as text rather than importing it, because that
// module also imports image assets (.webp/.jpg/.png), which plain Node
// can't resolve without running it through Vite/a bundler.
import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, "..");

// The public site address. It needs to match the Sitemap: line in public/robots.txt.
const SITE_URL = "https://racecore.vercel.app";

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function getProductRoutes() {
  const source = readFileSync(join(root, "src/data/products.ts"), "utf-8");
  const productBlocks = source.split(/\{\s*\n\s*id:/).slice(1);

  const added = [...source.matchAll(/added\((\d+), "([^"]+)"/g)].map((m) => `product/${slugify(m[2])}-${m[1]}`);

  return added.concat(productBlocks.map((block) => {
    const idMatch = block.match(/^\s*(\d+),/);
    const titleMatch = block.match(/title:\s*"([^"]+)"/);
    const id = idMatch![1];
    const title = titleMatch![1];
    return `product/${slugify(title)}-${id}`;
  }));
}

const staticRoutes = [
  { path: "", changefreq: "weekly", priority: "1.0" },
  { path: "shop", changefreq: "daily", priority: "0.9" },
  { path: "kit", changefreq: "monthly", priority: "0.7" },
  { path: "events", changefreq: "weekly", priority: "0.6" },
  { path: "track-days", changefreq: "monthly", priority: "0.5" },
  { path: "warranty", changefreq: "monthly", priority: "0.4" },
  { path: "dealers", changefreq: "monthly", priority: "0.5" },
  { path: "contact", changefreq: "monthly", priority: "0.4" },
];

const productRoutes = getProductRoutes().map((path) => ({
  path,
  changefreq: "weekly",
  priority: "0.7",
}));

const today = new Date().toISOString().slice(0, 10);

const urlEntries = [...staticRoutes, ...productRoutes]
  .map(
    ({ path, changefreq, priority }) => `  <url>
    <loc>${SITE_URL}/${path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
  )
  .join("\n");

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>
`;

writeFileSync(join(root, "public/sitemap.xml"), xml);
console.log(`sitemap.xml written with ${staticRoutes.length + productRoutes.length} URLs`);
