// Usage: PEXELS_KEY=xxx node scripts/fetch-photos.mjs
// Bad photo? delete it, then: node scripts/fetch-photos.mjs <id> <result number 2..15>
import { existsSync, mkdirSync, writeFileSync, appendFileSync } from "node:fs";

const key = process.env.PEXELS_KEY;
if (!key) throw new Error("Set PEXELS_KEY (free key from pexels.com/api)");

const queries = {
  1: "motocross helmet", 2: "motorcycle exhaust", 10: "motorcycle bag", 12: "motorcycle jacket",
  13: "carbon motorcycle helmet", 14: "modular motorcycle helmet", 15: "leather motorcycle gloves",
  16: "waterproof motorcycle gloves", 17: "motorcycle boots", 18: "riding sneakers", 19: "mesh motorcycle jacket",
  20: "touring motorcycle jacket", 21: "motorcycle leather suit", 22: "motorcycle rain suit",
  23: "motorcycle back protector", 24: "motorcycle tank bag", 25: "motorcycle tail bag", 26: "thermal base layer",
  27: "motorcycle muffler", 28: "motorcycle exhaust pipes", 29: "motorcycle brake caliper", 30: "motorcycle brake disc",
  31: "motorcycle brake line", 32: "motorcycle rear shock", 33: "motorcycle handlebar", 34: "motorcycle footpeg",
  35: "motorcycle brake lever", 36: "engine air filter", 37: "motorcycle chain sprocket", 38: "motorcycle windscreen",
  39: "motorcycle engine closeup", 40: "motorcycle paddock stand",
};

const [onlyId, pick = "1"] = process.argv.slice(2);
const dir = new URL("../src/assets/products/", import.meta.url);
mkdirSync(dir, { recursive: true });

for (const [id, query] of Object.entries(queries)) {
  if (onlyId && id !== onlyId) continue;
  const file = new URL(`${id}.jpg`, dir);
  if (existsSync(file)) continue;
  const url = `https://api.pexels.com/v1/search?per_page=15&orientation=square&query=${encodeURIComponent(query)}`;
  const res = await fetch(url, { headers: { Authorization: key } });
  if (!res.ok) throw new Error(`Pexels error ${res.status}`);
  const photo = (await res.json()).photos[Number(pick) - 1];
  if (!photo) { console.log(`${id}: no result for "${query}"`); continue; }
  const img = await fetch(photo.src.large);
  if (!img.ok) throw new Error(`Download error ${img.status}`);
  writeFileSync(file, Buffer.from(await img.arrayBuffer()));
  appendFileSync(new URL("CREDITS.txt", dir), `${id}: ${photo.photographer} - ${photo.url}\n`);
  console.log(`${id}: saved`);
}
