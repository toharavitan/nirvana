/**
 * Photos for the "Beaches Around" grid on the Tamarindo page, from the
 * client's own set (beaches_images/, kept out of git). Whole frames, never
 * enlarged; the crop is set per beach in BeachGrid.tsx.
 *
 * Run with `node scripts/prepare-beach-photos.mjs`. Safe to re-run.
 */
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

/** slug (as in site.ts), source file */
const PHOTOS = [
  ["langosta", "Langosta.webp"],
  ["grande", "Playa-Grande-aerea.webp"],
  ["avellanas", "avellanas 1.jpg"],
  ["catalinas", "Las catalinas.jpg"],
  ["conchal", "conchal.png"],
  ["piratas", "bahia de los piratas.jpg"],
  ["minas", "playa-minas.jpg"],
  ["negra", "playa-negra-surf-properties.jpg"],
];

const OUT = "src/assets/beaches";
await mkdir(OUT, { recursive: true });

for (const [slug, file] of PHOTOS) {
  const { width, height, size } = await sharp(`beaches_images/${file}`)
    .rotate()
    .resize({ width: 1600, withoutEnlargement: true })
    .webp({ quality: 84 })
    .toFile(`${OUT}/${slug}.webp`);
  console.log(`${slug}: ${width}×${height}, ${Math.round(size / 1024)} KB`);
}
