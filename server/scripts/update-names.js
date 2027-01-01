// One-time: copy the new product names into an existing database.
import { createPool } from '../src/db.js';

const names = [
 [
  1,
  "Acerbis Adventure Helmet",
  "Adventure-style full-face helmet with a sun peak and wide visor."
 ],
 [
  2,
  "Akrapovič Titanium Exhaust System",
  "Akrapovič exhaust system with headers and a single muffler."
 ],
 [
  5,
  "BMW RR Track Edition",
  "BMW RR superbike in a black and yellow finish."
 ],
 [
  7,
  "AGV K3 SV Tribe 46 Helmet",
  "AGV full-face helmet with the Tribe 46 graphic."
 ],
 [
  8,
  "PRO-BIKER Knuckle Racing Gloves",
  "Riding gloves with hard knuckle protection."
 ],
 [
  9,
  "Alpinestars Leather Racing Suit",
  "Full-grain leather race suit with external stretch panels for a competition-level fit and abrasion resistance."
 ],
 [
  10,
  "LED Knight Backpack",
  "Hard-shell rider backpack with an LED eye display."
 ],
 [
  12,
  "Alpinestars Track Jacket",
  "Alpinestars riding jacket in black with orange accents."
 ],
 [
  13,
  "AGV K1 Helmet Black",
  "AGV full-face helmet in gloss black."
 ],
 [
  14,
  "Bell Modular Helmet",
  "Bell modular helmet in grey with a flip-up chin bar."
 ],
 [
  15,
  "Textile Riding Gloves",
  "Riding gloves with knuckle protection."
 ],
 [
  16,
  "Touchscreen Winter Gloves",
  "Slim winter gloves for cold-weather riding."
 ],
 [
  17,
  "Alpinestars Riding Boots",
  "Alpinestars riding boots in black."
 ],
 [
  19,
  "Alpinestars Mesh Jacket",
  "Alpinestars mesh riding jacket in black and red."
 ],
 [
  20,
  "Alpinestars T-SP-1 Waterproof Jacket",
  "Alpinestars waterproof riding jacket."
 ]
];

const pool = createPool(process.env.DATABASE_URL);
for (const [id, title, description] of names) {
  await pool.query('UPDATE products SET title = $2, description = $3 WHERE id = $1', [id, title, description]);
}
await pool.end();
console.log('Names updated');
