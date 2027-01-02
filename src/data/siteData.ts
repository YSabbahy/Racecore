import type { Category } from "../types";
import type { NavLink } from "../types";
import categoryGear from "../assets/images/category-gear.webp";
import categoryBikes from "../assets/images/racing-bikes.webp";
import categorySuits from "../assets/images/category-suits.webp";

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  {
    label: "Superbikes",
    href: "/shop?category=superbikes",
    dropdown: [
      { label: "Track Series", href: "/shop?category=superbikes&sub=Track Series" },
      { label: "Sport Bikes", href: "/shop?category=superbikes&sub=Sport Bikes" },
    ],
  },
  {
    label: "Gear",
    href: "/shop?category=gear",
    dropdown: [
      { label: "Helmets", href: "/shop?category=gear&sub=Helmets" },
      { label: "Racing Suits", href: "/shop?category=gear&sub=Racing Suits" },
      { label: "Jackets", href: "/shop?category=gear&sub=Jackets" },
      { label: "Gloves", href: "/shop?category=gear&sub=Gloves" },
      { label: "Boots", href: "/shop?category=gear&sub=Boots" },
      { label: "Accessories", href: "/shop?category=gear&sub=Accessories" },
    ],
  },
  { label: "Build Your Kit", href: "/kit" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
];

export const utilityLinks = [
  { label: "Track Days", icon: "fa-bolt", href: "/track-days" },
  { label: "Warranty", icon: "fa-shield-alt", href: "/warranty" },
  { label: "Dealers", icon: "fa-map-marker-alt", href: "/dealers" },
];

export const socialLinks = [
  { label: "Facebook", icon: "fab fa-facebook-f", href: "https://facebook.com" },
  { label: "Instagram", icon: "fab fa-instagram", href: "https://instagram.com" },
  { label: "LinkedIn", icon: "fab fa-linkedin-in", href: "https://linkedin.com" },
  { label: "YouTube", icon: "fab fa-youtube", href: "https://youtube.com" },
];

export const tabMenu: {
  num: string;
  label: string;
  filter: { category?: Category; subcategory?: string } | null;
}[] = [
  { num: "01", label: "ALL", filter: null },
  { num: "02", label: "TRACK BIKES", filter: { category: "superbikes" } },
  { num: "03", label: "HELMETS", filter: { subcategory: "Helmets" } },
  { num: "04", label: "RACING SUITS", filter: { subcategory: "Racing Suits" } },
];

export const categories = [
  { id: 1, title: "Riding Gear", image: categoryGear, href: "/shop?category=gear" },
  { id: 2, title: "Racing Bikes", image: categoryBikes, href: "/shop?category=superbikes" },
  { id: 3, title: "Racing Suits", image: categorySuits, href: "/shop?category=gear&sub=Racing Suits" },
];

export const reviews = [
  {
    text: "The Ducati Panigale V2 I ordered from RaceCore is an absolute beast on the track. Performance is unmatched, and the delivery was blazing fast. Highly recommended!",
    name: "Alex Morgan",
    role: "Pro Track Rider",
  },
  {
    text: "RaceCore's gear kept me protected through a nasty highside at the last track day. The suit and boots are worth every dollar.",
    name: "Jamie Chen",
    role: "Amateur Racer",
  },
  {
    text: "Ordered a full exhaust system and it fit perfectly on the first try. Customer support walked me through fitment before I even bought it.",
    name: "Sam Rivera",
    role: "Track Day Regular",
  },
];

export const raceProtocols = [
  {
    number: "01",
    title: "PRECISION",
    text: "Engineering at the edge of physics.",
  },
  {
    number: "02",
    title: "POWER",
    text: "Unleashed performance on demand.",
  },
  {
    number: "03",
    title: "CONTROL",
    text: "Total dominance of the track.",
  },
];

export const services = [
  {
    icon: "fas fa-shipping-fast",
    title: "EXPRESS DELIVERY",
    text: "Priority shipping for race-ready parts.",
  },
  {
    icon: "fas fa-shield-alt",
    title: "SECURE TRANSACTIONS",
    text: "Encrypted payments for your peace of mind.",
  },
  {
    icon: "fas fa-undo-alt",
    title: "TRACK-TESTED GUARANTEE",
    text: "Hassle-free returns if it doesn't fit.",
  },
  {
    icon: "fa-solid fa-headset",
    title: "24/7 PIT SUPPORT",
    text: "Expert advice for your bike setup.",
  },
];

export const footerColumns = [
  {
    title: "PROTOCOLS",
    items: [
      { label: "Telemetry", href: "/info/telemetry" },
      { label: "Dynamics", href: "/info/dynamics" },
      { label: "Aerodynamics", href: "/info/aerodynamics" },
    ],
  },
  {
    title: "COMPONENTS",
    items: [
      { label: "Engine Kits", href: "/shop?category=parts" },
      { label: "Chassis", href: "/shop?category=parts" },
      { label: "Safety Gear", href: "/shop?category=gear" },
    ],
  },
  {
    title: "OPERATIONS",
    items: [
      { label: "Track Data", href: "/track-days" },
      { label: "Maintenance", href: "/info/maintenance" },
      { label: "Support", href: "/contact" },
    ],
  },
  {
    title: "QUICK LINKS",
    items: [
      { label: "Track Order", href: "/account" },
      { label: "Help Desk", href: "/contact" },
      { label: "Manuals", href: "/info/manuals" },
    ],
  },
];
