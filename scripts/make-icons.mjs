/**
 * Browser and home-screen icons: the two circles from the Nirvana logo,
 * redrawn from its proportions (the small circle touches the large one from
 * inside, lower left). The line is heavier than the logo's, and heavier still
 * at the smallest sizes, so it survives a browser tab.
 *
 * Run with `node scripts/make-icons.mjs`. Safe to re-run.
 */
import { writeFile } from "node:fs/promises";
import sharp from "sharp";

const svg = (stroke) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" width="64" height="64">
  <rect width="64" height="64" fill="#111111" />
  <g fill="none" stroke="#ffffff" stroke-width="${stroke}">
    <circle cx="32" cy="32" r="26" />
    <circle cx="25.95" cy="39.06" r="16.7" />
  </g>
</svg>
`;
const png = (size, stroke) =>
  sharp(Buffer.from(svg(stroke)), { density: (72 * size) / 64 }).resize(size, size).png().toBuffer();

await writeFile("src/app/icon.svg", svg(4));
await writeFile("src/app/apple-icon.png", await png(180, 2.6));

/** size, line width */
const ICO = [[16, 5], [32, 4], [48, 3.5], [64, 3.2], [128, 2.8], [256, 2.6]];
const images = await Promise.all(ICO.map(([size, stroke]) => png(size, stroke)));
const header = Buffer.alloc(6 + 16 * ICO.length);
header.writeUInt16LE(1, 2);
header.writeUInt16LE(ICO.length, 4);
let offset = header.length;
ICO.forEach(([size], i) => {
  const at = 6 + 16 * i;
  header.writeUInt8(size % 256, at); // 0 means 256
  header.writeUInt8(size % 256, at + 1);
  header.writeUInt16LE(1, at + 4);
  header.writeUInt16LE(32, at + 6);
  header.writeUInt32LE(images[i].length, at + 8);
  header.writeUInt32LE(offset, at + 12);
  offset += images[i].length;
});
await writeFile("src/app/favicon.ico", Buffer.concat([header, ...images]));
