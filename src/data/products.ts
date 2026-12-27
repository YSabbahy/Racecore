import type { Product } from "../types";
import egorMyznik from "../assets/images/helmet-fox-racing-v3-pro.webp";
import isaacMaffeis from "../assets/images/exhaust-titanium-dual-main.webp";
import lucasT from "../assets/images/superbike-ducati-panigale-v2.webp";
import pairachBoriboonmee from "../assets/images/superbike-kawasaki-ninja-zx6r.webp";
import pentaSathwik from "../assets/images/superbike-bmw-s1000rr.webp";
import size5Suit from "../assets/images/suit-4sr-rr-evo-black-main.webp";

import helmetMain from "../assets/images/helmet-pro-racing-main.webp";
import helmetHover from "../assets/images/helmet-pro-racing-hover.webp";
import glovesMain from "../assets/images/gloves-carbon-racing-main.webp";
import glovesHover from "../assets/images/gloves-carbon-racing-hover.webp";
import suitMain from "../assets/images/suit-professional-racing-main.webp";
import suitHover from "../assets/images/suit-professional-racing-hover.webp";
import bagMain from "../assets/images/bag-adventure-gear-main.webp";
import bagHover from "../assets/images/bag-adventure-gear-hover.webp";

import mtHelmet from "../assets/images/helmet-mt-thunder-detail.webp";
import fiveGloves from "../assets/images/gloves-carbon-racing-detail.webp";
import akrapovic from "../assets/images/exhaust-titanium-dual-detail.webp";
import boots from "../assets/images/boots-alpinestars-supertech-r.webp";
import suit2 from "../assets/images/suit-4sr-rr-evo-black-detail.webp";
import jacket1 from "../assets/images/jacket-racecore-track-main.webp";
import jacket2 from "../assets/images/jacket-racecore-track-detail-1.webp";
import jacket3 from "../assets/images/jacket-racecore-track-detail-2.webp";

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

const catalog: Omit<Product, "slug">[] = [
  {
    id: 1,
    title: "Fox Racing V3 Pro Helmet",
    price: 499.99,
    oldPrice: 580.0,
    image: egorMyznik,
    images: [egorMyznik, mtHelmet],
    category: "gear",
    subcategory: "Helmets",
    rating: 4.8,
    description:
      "Track-engineered full-face helmet with a lightweight composite shell, aggressive venting, and a race-tuned visor system built for maximum airflow at speed.",
  },
  {
    id: 2,
    title: "Titanium Dual Exhaust System",
    price: 1249.99,
    oldPrice: 1400.0,
    image: isaacMaffeis,
    images: [isaacMaffeis, akrapovic],
    category: "parts",
    subcategory: "Exhaust",
    rating: 4.6,
    description:
      "Full titanium dual exhaust system engineered for reduced weight and an aggressive race-tuned exhaust note, with a bolt-on fit for most superbike platforms.",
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
    title: "BMW S1000RR M Package",
    price: 24995.0,
    oldPrice: 26500.0,
    image: pentaSathwik,
    images: [pentaSathwik],
    category: "superbikes",
    subcategory: "Track Series",
    rating: 4.9,
    description:
      "The flagship BMW S1000RR M Package brings M-spec carbon wheels, winglets, and race electronics straight from the World Superbike paddock.",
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
    title: "Pro Racing Helmet",
    price: 499.0,
    oldPrice: 549.0,
    image: helmetMain,
    images: [helmetMain, helmetHover],
    category: "gear",
    subcategory: "Helmets",
    rating: 4.7,
    description:
      "Aerodynamic pro-level helmet shell with multi-density EPS liner for progressive impact absorption on the track.",
  },
  {
    id: 8,
    title: "Carbon Racing Gloves",
    price: 129.0,
    oldPrice: 159.0,
    image: glovesMain,
    images: [glovesMain, glovesHover, fiveGloves],
    category: "gear",
    subcategory: "Gloves",
    rating: 4.5,
    description:
      "Carbon-fiber knuckle protection with pre-curved racing fit and goat-leather palms for maximum bar feel.",
  },
  {
    id: 9,
    title: "Professional Racing Suit",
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
    title: "Adventure Gear Bag",
    price: 89.0,
    oldPrice: 109.0,
    image: bagMain,
    images: [bagMain, bagHover],
    category: "gear",
    subcategory: "Accessories",
    rating: 4.3,
    description:
      "Weatherproof gear bag built to strap to any tail section, with dedicated compartments for helmets, boots, and tools.",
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
    title: "RaceCore Track Jacket",
    price: 219.0,
    oldPrice: 259.0,
    image: jacket1,
    images: [jacket1, jacket2, jacket3],
    category: "gear",
    subcategory: "Jackets",
    rating: 4.4,
    description:
      "A lightweight paddock jacket with removable thermal liner, built for pit lane mornings and post-session cooldowns.",
  },
];

export const products: Product[] = catalog.map((p) => ({
  ...p,
  slug: `${slugify(p.title)}-${p.id}`,
}));

export const trendingProducts = products.slice(0, 6);

export const getProductBySlug = (slug: string | undefined) =>
  products.find((p) => p.slug === slug);

export const formatPrice = (n: number) => `$${n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
