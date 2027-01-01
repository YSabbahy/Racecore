import type { Product } from "../types";
import egorMyznik from "../assets/images/helmet-fox-racing-v3-pro.webp";

import lucasT from "../assets/images/superbike-ducati-panigale-v2.webp";
import pairachBoriboonmee from "../assets/images/superbike-kawasaki-ninja-zx6r.webp";
import pentaSathwik from "../assets/images/superbike-bmw-s1000rr.webp";
import size5Suit from "../assets/studio/suit-4sr-rr-evo-black-main.webp";

import helmetMain from "../assets/studio/helmet-pro-racing-main.webp";
import helmetHover from "../assets/studio/helmet-pro-racing-hover.webp";
import glovesMain from "../assets/images/gloves-carbon-racing-main.webp";
import glovesHover from "../assets/studio/gloves-carbon-racing-hover.webp";
import suitMain from "../assets/studio/suit-professional-racing-main.webp";
import suitHover from "../assets/studio/suit-professional-racing-hover.webp";
import bagMain from "../assets/studio/bag-adventure-gear-main.webp";
import bagHover from "../assets/studio/bag-adventure-gear-hover.webp";

import mtHelmet from "../assets/studio/helmet-mt-thunder-detail.webp";
import fiveGloves from "../assets/studio/gloves-carbon-racing-detail.webp";
import akrapovic from "../assets/studio/exhaust-titanium-dual-detail.webp";
import boots from "../assets/studio/boots-alpinestars-supertech-r.webp";
import suit2 from "../assets/studio/suit-4sr-rr-evo-black-detail.webp";
import jacket1 from "../assets/studio/jacket-racecore-track-main.webp";

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// Drop src/assets/products/<id>.webp to give a product its own photo.
const photos = import.meta.glob<string>("../assets/products/*.{webp,jpg}", { eager: true, import: "default" });

function added(id: number, title: string, subcategory: string, category: "gear" | "parts", price: number, fallback: string, description: string): Omit<Product, "slug" | "oldPrice"> & { oldPrice?: number } {
  const blank = `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400"><defs><radialGradient id="s" cy=".4" r=".6"><stop stop-color="#3a3a40"/><stop offset="1" stop-color="#0c0c0e"/></radialGradient></defs><rect width="400" height="400" fill="url(#s)"/><ellipse cx="200" cy="350" rx="130" ry="18" fill="#5f0e14" opacity=".6"/><text x="200" y="208" fill="#ddd" font-family="sans-serif" font-size="30" text-anchor="middle">${subcategory}</text></svg>`)}`;
  const image = photos[`../assets/products/${id}.webp`] ?? (category === "parts" && subcategory !== "Exhaust" ? blank : fallback);
  return { id, title, subcategory, category, price, image, images: [image], rating: 4.5, description };
}

const catalog: Omit<Product, "slug">[] = [
  {
    id: 1,
    title: "Acerbis Adventure Helmet",
    price: 499.99,
    oldPrice: 580.0,
    image: egorMyznik,
    images: [egorMyznik, mtHelmet],
    category: "gear",
    subcategory: "Helmets",
    rating: 4.8,
    description:
      "Adventure-style full-face helmet with a sun peak and wide visor.",
  },
  {
    id: 2,
    title: "Akrapovič Titanium Exhaust System",
    price: 1249.99,
    oldPrice: 1400.0,
    image: akrapovic,
    images: [akrapovic],
    category: "parts",
    subcategory: "Exhaust",
    rating: 4.6,
    description:
      "Akrapovič exhaust system with headers and a single muffler.",
  },
  {
    id: 3,
    title: "Ducati Panigale V2 Red",
    price: 18595.0,
    oldPrice: 19200.0,
    image: lucasT,
    images: [lucasT],
    category: "superbikes",
    subcategory: "Sport Bikes",
    rating: 5.0,
    description:
      "The Ducati Panigale V2 delivers razor-sharp handling and a screaming V-twin powerplant, built for riders who want pure track DNA on the street.",
  },
  {
    id: 4,
    title: "Kawasaki Ninja ZX-6R Edition",
    price: 12399.0,
    oldPrice: 13100.0,
    image: pairachBoriboonmee,
    images: [pairachBoriboonmee],
    category: "superbikes",
    subcategory: "Sport Bikes",
    rating: 4.7,
    description:
      "A middleweight supersport icon, the Ninja ZX-6R Edition balances explosive top-end power with track-honed chassis dynamics.",
  },
  {
    id: 5,
    title: "BMW RR Track Edition",
    price: 24995.0,
    oldPrice: 26500.0,
    image: pentaSathwik,
    images: [pentaSathwik],
    category: "superbikes",
    subcategory: "Track Series",
    rating: 4.9,
    description:
      "BMW RR superbike in a black and yellow finish.",
  },
  {
    id: 6,
    title: "4SR RR Evo Black Series Suit",
    price: 1450.0,
    oldPrice: 1650.0,
    image: size5Suit,
    images: [size5Suit, suit2],
    category: "gear",
    subcategory: "Racing Suits",
    rating: 4.8,
    description:
      "A one-piece leather race suit with aramid stretch panels and CE-rated armor, built to survive a highside and still look good doing it.",
  },
  {
    id: 7,
    title: "AGV K3 SV Tribe 46 Helmet",
    price: 499.0,
    oldPrice: 549.0,
    image: helmetMain,
    images: [helmetMain, helmetHover],
    category: "gear",
    subcategory: "Helmets",
    rating: 4.7,
    description:
      "AGV full-face helmet with the Tribe 46 graphic.",
  },
  {
    id: 8,
    title: "PRO-BIKER Knuckle Racing Gloves",
    price: 129.0,
    oldPrice: 159.0,
    image: glovesMain,
    images: [glovesMain, glovesHover, fiveGloves],
    category: "gear",
    subcategory: "Gloves",
    rating: 4.5,
    description:
      "Riding gloves with hard knuckle protection.",
  },
  {
    id: 9,
    title: "Alpinestars Leather Racing Suit",
    price: 899.0,
    oldPrice: 999.0,
    image: suitMain,
    images: [suitMain, suitHover],
    category: "gear",
    subcategory: "Racing Suits",
    rating: 4.6,
    description:
      "Full-grain leather race suit with external stretch panels for a competition-level fit and abrasion resistance.",
  },
  {
    id: 10,
    title: "LED Knight Backpack",
    price: 89.0,
    oldPrice: 109.0,
    image: bagMain,
    images: [bagMain, bagHover],
    category: "gear",
    subcategory: "Accessories",
    rating: 4.3,
    description:
      "Hard-shell rider backpack with an LED eye display.",
  },
  {
    id: 11,
    title: "Alpinestars Supertech R Boots",
    price: 379.0,
    oldPrice: 429.0,
    image: boots,
    images: [boots],
    category: "gear",
    subcategory: "Boots",
    rating: 4.7,
    description:
      "Race-replica boots with a dual-compound sole and articulated ankle system, trusted on MotoGP grids worldwide.",
  },
  {
    id: 12,
    title: "Alpinestars Track Jacket",
    price: 219.0,
    oldPrice: 259.0,
    image: jacket1,
    images: [jacket1],
    category: "gear",
    subcategory: "Jackets",
    rating: 4.4,
    description:
      "Alpinestars riding jacket in black with orange accents.",
  },
  added(13, "AGV K1 Helmet Black", "Helmets", "gear", 388.99, helmetMain, "AGV full-face helmet in gloss black."),
  added(14, "Bell Modular Helmet", "Helmets", "gear", 298.99, helmetMain, "Bell modular helmet in grey with a flip-up chin bar."),
  added(15, "Textile Riding Gloves", "Gloves", "gear", 98.99, glovesMain, "Riding gloves with knuckle protection."),
  added(16, "Touchscreen Winter Gloves", "Gloves", "gear", 78.99, glovesMain, "Slim winter gloves for cold-weather riding."),
  added(17, "Alpinestars Riding Boots", "Boots", "gear", 188.99, boots, "Alpinestars riding boots in black."),
  added(18, "RaceCore Paddock Sneakers", "Boots", "gear", 138.99, boots, "RaceCore paddock sneakers: riding footwear with ankle support and a grippy sole."),
  added(19, "Alpinestars Mesh Jacket", "Jackets", "gear", 178.99, jacket1, "Alpinestars mesh riding jacket in black and red."),
  added(20, "Alpinestars T-SP-1 Waterproof Jacket", "Jackets", "gear", 288.99, jacket1, "Alpinestars waterproof riding jacket."),
  added(21, "RaceCore Two-Piece Sport Suit", "Racing Suits", "gear", 748.99, suitMain, "RaceCore two-piece sport suit: suit cut for a tucked riding position."),
  added(22, "RaceCore Rain Over-Suit", "Racing Suits", "gear", 118.99, suitMain, "RaceCore rain over-suit: suit cut for a tucked riding position."),
  added(23, "RaceCore Back Protector Insert", "Accessories", "gear", 68.99, bagMain, "RaceCore back protector insert: rider accessory built for daily and track use."),
  added(24, "RaceCore Tank Bag 15L", "Accessories", "gear", 94.99, bagMain, "RaceCore tank bag 15l: rider accessory built for daily and track use."),
  added(25, "RaceCore Waterproof Tail Pack", "Accessories", "gear", 84.99, bagMain, "RaceCore waterproof tail pack: rider accessory built for daily and track use."),
  added(26, "RaceCore Base Layer Set", "Accessories", "gear", 58.99, bagMain, "RaceCore base layer set: rider accessory built for daily and track use."),
  added(27, "RaceCore Slip-On Carbon Muffler", "Exhaust", "parts", 548.99, akrapovic, "RaceCore slip-on carbon muffler: exhaust upgrade that saves weight."),
  added(28, "RaceCore Stainless Header Kit", "Exhaust", "parts", 428.99, akrapovic, "RaceCore stainless header kit: exhaust upgrade that saves weight."),
  added(29, "RaceCore Sintered Brake Pads", "Brakes", "parts", 58.99, akrapovic, "RaceCore sintered brake pads: braking upgrade for consistent lever feel."),
  added(30, "RaceCore Floating Brake Disc", "Brakes", "parts", 248.99, akrapovic, "RaceCore floating brake disc: braking upgrade for consistent lever feel."),
  added(31, "RaceCore Braided Brake Lines", "Brakes", "parts", 88.99, akrapovic, "RaceCore braided brake lines: braking upgrade for consistent lever feel."),
  added(32, "RaceCore Adjustable Rear Shock", "Suspension", "parts", 698.99, akrapovic, "RaceCore adjustable rear shock: chassis upgrade for stability at speed."),
  added(33, "RaceCore Steering Damper", "Suspension", "parts", 318.99, akrapovic, "RaceCore steering damper: chassis upgrade for stability at speed."),
  added(34, "RaceCore Adjustable Rearsets", "Controls", "parts", 358.99, akrapovic, "RaceCore adjustable rearsets: adjustable control to fit your riding position."),
  added(35, "RaceCore Folding Lever Pair", "Controls", "parts", 118.99, akrapovic, "RaceCore folding lever pair: adjustable control to fit your riding position."),
  added(36, "RaceCore High-Flow Air Filter", "Engine", "parts", 74.99, akrapovic, "RaceCore high-flow air filter: service part that supports engine breathing."),
  added(37, "RaceCore Lightweight Chain Kit", "Drivetrain", "parts", 188.99, akrapovic, "RaceCore lightweight chain kit: drive kit with reduced rotating mass."),
  added(38, "RaceCore Double-Bubble Windscreen", "Bodywork", "parts", 108.99, akrapovic, "RaceCore double-bubble windscreen: screen shaped to cut wind pressure."),
  added(39, "RaceCore Frame Slider Set", "Protection", "parts", 88.99, akrapovic, "RaceCore frame slider set: crash protection for frame and engine."),
  added(40, "RaceCore Paddock Stand Pair", "Workshop", "parts", 158.99, akrapovic, "RaceCore paddock stand pair: stable stands for maintenance and tire warmers."),
] as Omit<Product, "slug">[];

// A real photo in assets/products wins over the studio drawing in assets/art.
const art = import.meta.glob<string>("../assets/art/*.svg", { eager: true, import: "default" });
const withMain = (p: Omit<Product, "slug">) => {
  const main = photos[`../assets/products/${p.id}.webp`] ?? photos[`../assets/products/${p.id}.jpg`] ?? (p.id > 12 ? art[`../assets/art/${p.id}.svg`] : undefined);
  if (!main) return p;
  // A product with its own <id>.webp shows only that photo.
  if (photos[`../assets/products/${p.id}.webp`]) return { ...p, image: main, images: [main] };
  return { ...p, image: main, images: p.id > 12 ? [main] : [main, ...p.images.filter((i) => i !== main)] };
};

// Products after id 12 stay hidden until they have a real photo (<id>.webp).
const hasPhoto = (p: Omit<Product, "slug">) => p.id <= 12 || Boolean(photos[`../assets/products/${p.id}.webp`]);

export const products: Product[] = catalog.filter(hasPhoto).map(withMain).map((p) => ({
  ...p,
  slug: `${slugify(p.title)}-${p.id}`,
}));

export const trendingProducts = products.slice(0, 6);

export const getProductBySlug = (slug: string | undefined) =>
  products.find((p) => p.slug === slug);

export const formatPrice = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
