/**
 * Pictures shown when a page's link is shared (WhatsApp, Facebook, X…):
 * 1200×630 JPEG, the size and format every one of them accepts.
 *
 * Run with `node scripts/make-share-images.mjs`. Safe to re-run.
 */
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const OUT = "public/images/share";
/** out, source, vertical crop */
const IMAGES = [
  ["home", "public/images/pool-dusk.webp", "centre"],
  ["villas", "public/images/pool-villa-day.webp", "centre"],
  ["concierge", "src/assets/concierge/stock/hero.webp", "south"],
  ["tamarindo", "src/assets/beaches/tamarindo-bay.webp", "centre"],
];

await mkdir(OUT, { recursive: true });
for (const [name, src, position] of IMAGES) {
  const { size } = await sharp(src)
    .resize(1200, 630, { fit: "cover", position })
    .jpeg({ quality: 82, mozjpeg: true })
    .toFile(`${OUT}/${name}.jpg`);
  console.log(`${name}: ${Math.round(size / 1024)} KB`);
}
