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
import img_41 from "../assets/products/41.webp";
import img_42 from "../assets/products/42.webp";
import img_43 from "../assets/products/43.webp";
import img_44 from "../assets/products/44.webp";
import img_45 from "../assets/products/45.webp";
import img_46 from "../assets/products/46.webp";
import img_47 from "../assets/products/47.webp";
import img_48 from "../assets/products/48.webp";
import img_49 from "../assets/products/49.webp";
import img_50 from "../assets/products/50.webp";
import img_51 from "../assets/products/51.webp";
import img_52 from "../assets/products/52.webp";
import img_53 from "../assets/products/53.webp";
import img_54 from "../assets/products/54.webp";
import img_55 from "../assets/products/55.webp";

const slugify = (s: string) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

// Every product lists its own photos; the first one is the card image.
const gallery: Record<number, string[]> = {
  41: [img_41],
  42: [img_42],
  43: [img_43],
  44: [img_44],
  45: [img_45],
  46: [img_46],
  47: [img_47],
  48: [img_48],
  49: [img_49],
  50: [img_50],
  51: [img_51],
  52: [img_52],
  53: [img_53],
  54: [img_54],
  55: [img_55],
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
  { id: 41, title: "Acerbis Full-Face Helmet White Red", subcategory: "Helmets", category: "gear", price: 229, rating: 4.5, description: "Acerbis full-face helmet in white with red and black graphics." },
  { id: 42, title: "Acerbis Full-Face Helmet Gloss White", subcategory: "Helmets", category: "gear", price: 199, rating: 4.5, description: "Acerbis full-face helmet in gloss white." },
  { id: 43, title: "Acerbis Full-Face Helmet Blue", subcategory: "Helmets", category: "gear", price: 239, rating: 4.5, description: "Acerbis full-face helmet in blue, white and red." },
  { id: 44, title: "AGV K1 Rose Graphic Helmet", subcategory: "Helmets", category: "gear", price: 319, rating: 4.5, description: "AGV full-face helmet with a rose graphic." },
  { id: 45, title: "Alpinestars Leather Jacket Black Orange", subcategory: "Jackets", category: "gear", price: 389, rating: 4.5, description: "Alpinestars leather riding jacket in black with orange stripes." },
  { id: 46, title: "Alpinestars Jacket Red Black", subcategory: "Jackets", category: "gear", price: 249, rating: 4.5, description: "Alpinestars riding jacket in red and black." },
  { id: 47, title: "Alpinestars Leather Jacket Stealth Black", subcategory: "Jackets", category: "gear", price: 369, rating: 4.5, description: "Alpinestars leather riding jacket in all black." },
  { id: 48, title: "Alpinestars Honda Gloves", subcategory: "Gloves", category: "gear", price: 49, rating: 4.5, description: "Lightweight Alpinestars gloves in Honda colors." },
  { id: 49, title: "Thermal Touchscreen Gloves", subcategory: "Gloves", category: "gear", price: 39, rating: 4.5, description: "Warm gloves with touchscreen fingertips." },
  { id: 50, title: "Honda Oil Filter", subcategory: "Engine", category: "parts", price: 14, rating: 4.5, description: "Honda oil filter." },
  { id: 51, title: "Gloss Black Side Panel", subcategory: "Bodywork", category: "parts", price: 89, rating: 4.5, description: "Replacement side fairing panel in gloss black." },
  { id: 52, title: "Smoked Light Lens Kit", subcategory: "Bodywork", category: "parts", price: 39, rating: 4.5, description: "Smoked lens cover with mounting hardware." },
  { id: 53, title: "BMW S1000RR Race Livery", subcategory: "Track Series", category: "superbikes", price: 27900, rating: 4.5, description: "BMW S1000RR in a blue race livery." },
  { id: 54, title: "BMW S1000RR Safety Bike", subcategory: "Track Series", category: "superbikes", price: 23500, rating: 4.5, description: "BMW S1000RR in blue, white and red." },
  { id: 55, title: "Race Bike Red No. 74", subcategory: "Track Series", category: "superbikes", price: 21900, rating: 4.5, description: "Red track-prepared race bike." },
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
