import type { Product } from "../types";
import img_1 from "../assets/products/1.webp";
import img_2 from "../assets/products/2.webp";
import img_3 from "../assets/products/3.webp";
import img_4 from "../assets/products/4.webp";
import img_5 from "../assets/products/5.webp";
import img_7 from "../assets/products/7.webp";
import img_8 from "../assets/products/8.webp";
import img_8_2 from "../assets/products/8-2.webp";
import img_8_3 from "../assets/products/8-3.webp";
import img_8_4 from "../assets/products/8-4.webp";
import img_10 from "../assets/products/10.webp";
import img_bag_adventure_gear_main from "../assets/studio/bag-adventure-gear-main.webp";
import img_bag_adventure_gear_hover from "../assets/studio/bag-adventure-gear-hover.webp";
import img_12 from "../assets/products/12.webp";
import img_13 from "../assets/products/13.webp";
import img_14 from "../assets/products/14.webp";
import img_15 from "../assets/products/15.webp";
import img_16 from "../assets/products/16.webp";
import img_17 from "../assets/products/17.webp";
import img_19 from "../assets/products/19.webp";
import img_20_2 from "../assets/products/20-2.webp";
import img_20 from "../assets/products/20.webp";
import img_suit_4sr_rr_evo_black_main from "../assets/studio/suit-4sr-rr-evo-black-main.webp";
import img_suit_4sr_rr_evo_black_detail from "../assets/studio/suit-4sr-rr-evo-black-detail.webp";
import img_suit_professional_racing_main from "../assets/studio/suit-professional-racing-main.webp";
import img_suit_professional_racing_hover from "../assets/studio/suit-professional-racing-hover.webp";
import img_boots_alpinestars_supertech_r from "../assets/studio/boots-alpinestars-supertech-r.webp";

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Every product lists its own photos; the first one is the card image.
const gallery: Record<number, string[]> = {
  1: [img_1],
  2: [img_2],
  3: [img_3],
  4: [img_4],
  5: [img_5],
  6: [img_suit_4sr_rr_evo_black_main, img_suit_4sr_rr_evo_black_detail],
  7: [img_7],
  8: [img_8, img_8_2, img_8_3, img_8_4],
  9: [img_suit_professional_racing_main, img_suit_professional_racing_hover],
  10: [img_10, img_bag_adventure_gear_main, img_bag_adventure_gear_hover],
  11: [img_boots_alpinestars_supertech_r],
  12: [img_12],
  13: [img_13],
  14: [img_14],
  15: [img_15],
  16: [img_16],
  17: [img_17],
  19: [img_19, img_20_2],
  20: [img_20],
};

const catalog: Omit<Product, "slug" | "image" | "images">[] = [
  {
    id: 1,
    title: "Acerbis Adventure Helmet",
    price: 499.99,
    oldPrice: 580.0,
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
    category: "gear",
    subcategory: "Jackets",
    rating: 4.4,
    description:
      "Alpinestars riding jacket in black with orange accents.",
  },
  { id: 13, title: "AGV K1 Helmet Black", subcategory: "Helmets", category: "gear", price: 388.99, rating: 4.5, description: "AGV full-face helmet in gloss black." },
  { id: 14, title: "Bell Modular Helmet", subcategory: "Helmets", category: "gear", price: 298.99, rating: 4.5, description: "Bell modular helmet in grey with a flip-up chin bar." },
  { id: 15, title: "Textile Riding Gloves", subcategory: "Gloves", category: "gear", price: 98.99, rating: 4.5, description: "Riding gloves with knuckle protection." },
  { id: 16, title: "Touchscreen Winter Gloves", subcategory: "Gloves", category: "gear", price: 78.99, rating: 4.5, description: "Slim winter gloves for cold-weather riding." },
  { id: 17, title: "Alpinestars Riding Boots", subcategory: "Boots", category: "gear", price: 188.99, rating: 4.5, description: "Alpinestars riding boots in black." },
  { id: 19, title: "Alpinestars Mesh Jacket", subcategory: "Jackets", category: "gear", price: 178.99, rating: 4.5, description: "Alpinestars mesh riding jacket in black and red." },
  { id: 20, title: "Alpinestars T-SP-1 Waterproof Jacket", subcategory: "Jackets", category: "gear", price: 288.99, rating: 4.5, description: "Alpinestars waterproof riding jacket." },
];

export const products: Product[] = catalog.map((p) => ({
  ...p,
  image: gallery[p.id][0],
  images: gallery[p.id],
  slug: `${slugify(p.title)}-${p.id}`,
}));

export const trendingProducts = products.slice(0, 6);

export const getProductBySlug = (slug: string | undefined) =>
  products.find((p) => p.slug === slug);

export const formatPrice = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
