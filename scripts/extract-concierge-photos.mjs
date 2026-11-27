/**
 * Photos for the concierge page's experience categories, cropped from the
 * concierge guide's own pages (public/guide/page-NN.webp, 1200×1600) — the
 * activities as the client's partners photographed them.
 *
 * Each crop is a text-free region of its page, located by eye from the
 * rendered guide. If the guide is re-exported with a different layout,
 * re-check these boxes against the new pages.
 *
 * Run with `node scripts/extract-concierge-photos.mjs`. Safe to re-run.
 */
import { mkdir, stat } from "node:fs/promises";
import sharp from "sharp";

const OUT = "src/assets/concierge";

const CROPS = [
  // Surfing lessons — the surfer on the wave.
  { name: "ocean", page: 4, left: 0, top: 930, width: 1200, height: 670 },
  // Horseback riding on Tamarindo beach.
  { name: "adventure", page: 7, left: 0, top: 690, width: 1200, height: 650 },
  // Massage at the villa — the photo column.
  { name: "wellness", page: 5, left: 640, top: 290, width: 545, height: 660 },
  // A white-faced capuchin, from the guide's back cover.
  { name: "nature", page: 20, left: 0, top: 0, width: 1200, height: 1000 },
];

await mkdir(OUT, { recursive: true });

for (const c of CROPS) {
  const src = `public/guide/page-${String(c.page).padStart(2, "0")}.webp`;
  const out = `${OUT}/${c.name}.webp`;
  await sharp(src)
    .extract({ left: c.left, top: c.top, width: c.width, height: c.height })
    .webp({ quality: 82 })
    .toFile(out);
  const { size } = await stat(out);
  console.log(`  ${out}`.padEnd(40) + `${c.width}x${c.height}  ${(size / 1024).toFixed(0)} KB`);
}
