/**
 * Stock photos for the Concierge page, from Unsplash (free for commercial use
 * under the Unsplash License). They stand in wherever the client's concierge
 * book only had a small or poor picture; the rest of the page still uses the
 * book's own photos (scripts/extract-book-photos.mjs).
 *
 * Run with `node scripts/fetch-concierge-photos.mjs`. Safe to re-run.
 * Each photo's page is https://unsplash.com/photos/<page>.
 */
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

/** out, image id, photo page, width */
const PHOTOS = [
  // Taken at the place itself, according to the photo's Unsplash location.
  ["hero", "1709006393613-fecd943784e2", "BDVt8_BuiU4", 2400], // Tamarindo
  ["northern-beaches", "1649365016349-bda28a580454", "0FDF6E1xLE4", 1400], // Tamarindo area
  ["surfing", "1581343792941-ebefbac43a14", "795U49-U028", 1600], // Tamarindo
  ["estuary", "1687463532190-a89067880a47", "Mcvmlh3BlAQ", 1400], // Tamarindo estuary
  ["horseback", "1638215396055-bd3cf46690b6", "PxWgpYGyl4M", 1800], // Tamarindo
  ["rio-celeste", "1620658927695-c33df6fb8130", "qH635B_agHg", 1600], // Río Celeste
  ["llanos", "1776192112747-89a522c7e0bc", "VNzPCxc69Js", 1400], // Llanos de Cortés
  ["buena-vista", "1611223157314-18a252c20228", "wuQ-lu8roR4", 1400], // Costa Rica
  // The activity, photographed elsewhere (or with no location given).
  ["transportation", "1787028331201-75a0abb8ab0e", "XDw-MK_Kp6Q", 1400],
  ["golf-cart", "1780598346678-b3257f3761bd", "eSPHzwPc_wA", 1400],
  ["massage", "1741522509438-a120c0bb5e88", "nMVUTY8_gGw", 1400],
  ["atv", "1582959746698-660400376dd6", "zZeh-USTxeE", 1400],
  ["boat", "1674043502789-cc138dacf27c", "URlMC9uHYMw", 1800],
  ["snorkeling", "1682686581030-7fa4ea2b96c3", "Oj8w6hWC0dU", 1400],
  ["scuba", "1637804438194-a638908197b2", "M7jr_1lBoKk", 1400],
  ["sloth", "1742857235277-6f8a9c76e862", "PGteJuNIrBc", 1400],
];

const OUT = "src/assets/concierge/stock";
await mkdir(OUT, { recursive: true });

for (const [name, id, page, width] of PHOTOS) {
  const res = await fetch(`https://images.unsplash.com/photo-${id}?w=${width}&fm=jpg&q=90&fit=max`);
  if (!res.ok) throw new Error(`${name} (unsplash.com/photos/${page}): HTTP ${res.status}`);
  const { width: w, height: h, size } = await sharp(Buffer.from(await res.arrayBuffer()))
    .webp({ quality: 80 })
    .toFile(`${OUT}/${name}.webp`);
  console.log(`${name}: ${w}×${h}, ${Math.round(size / 1024)} KB`);
}
