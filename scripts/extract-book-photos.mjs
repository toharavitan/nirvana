/**
 * Photos for the Concierge and Tamarindo pages, cropped from the client's own
 * printed books: the concierge guide (public/guide, 1200×1600 a page) and the
 * house manual (public/manual). Each box is a text-free region of its page,
 * located by eye — re-check them if either book is re-exported.
 *
 * The manual was taken off the site (Dec 2026), so restore public/manual from
 * git history before re-running; the cropped photos are already saved.
 *
 * Run with `node scripts/extract-book-photos.mjs`.
 */
import { mkdir } from "node:fs/promises";
import sharp from "sharp";

const guide = (n) => `public/guide/page-${String(n).padStart(2, "0")}.webp`;
const manual = (n) => `public/manual/page-${String(n).padStart(2, "0")}.webp`;

/** out, source, [left, top, width, height] */
const CROPS = [
  ["concierge/transportation", guide(2), [604, 0, 596, 340]],
  ["concierge/golf-cart", guide(2), [0, 1168, 1200, 432]],
  ["concierge/northern-beaches", guide(3), [0, 40, 1060, 430]],
  ["concierge/estuary", guide(6), [0, 400, 1200, 480]],
  ["concierge/atv", guide(8), [103, 320, 410, 228]],
  ["concierge/zip-line", guide(8), [0, 1010, 536, 590]],
  ["concierge/boat", guide(11), [110, 105, 850, 265]],
  ["concierge/snorkeling", guide(11), [0, 850, 1200, 550]],
  ["concierge/rincon", guide(13), [0, 140, 1200, 400]],
  ["concierge/la-leona", guide(14), [180, 40, 690, 590]],
  ["concierge/buena-vista", guide(15), [0, 130, 860, 430]],
  ["concierge/rio-celeste", guide(17), [300, 0, 760, 390]],
  ["concierge/llanos", guide(19), [300, 0, 760, 420]],
];

await mkdir("src/assets/beaches", { recursive: true });
const save = (img, out) => img.webp({ quality: 84 }).toFile(`src/assets/${out}.webp`);

for (const [out, src, [left, top, width, height]] of CROPS) {
  await save(sharp(src).extract({ left, top, width, height }), out);
}

// The bay panorama runs across the manual's Tamarindo spread (pages 8–9).
const half = (n, left, width) =>
  sharp(manual(n)).extract({ left, top: 812, width, height: 690 }).png().toBuffer();
const panorama = await sharp({
  create: { width: 2260, height: 690, channels: 3, background: "#fff" },
})
  .composite([
    { input: await half(8, 66, 1134), left: 0, top: 0 },
    { input: await half(9, 0, 1126), left: 1134, top: 0 },
  ])
  .png()
  .toBuffer();
await save(sharp(panorama), "beaches/tamarindo-bay");
