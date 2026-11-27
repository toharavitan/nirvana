/**
 * Heavier cuts of the logo art, for the nav and the footer.
 *
 * The client asked for the logo "bigger and bolder". The brand lettering is a
 * hairline display face, which at nav size reads as faint over the video, so
 * these variants thicken every stroke evenly: the transparent PNGs that
 * extract-logo.mjs / extract-wordmark.mjs produce are upscaled 2× and their
 * alpha dilated, which grows each line outward by the same amount without
 * changing the letterforms or the spacing.
 *
 * Run with `node scripts/embolden-logos.mjs` after either extract script.
 * Safe to re-run. Raise STROKE for heavier, lower it for lighter.
 */
import sharp from "sharp";

/** Dilation radius in output (2×) pixels. */
const STROKE = 3;

const FILES = [
  ["src/assets/nirvana-wordmark.png", "src/assets/nirvana-wordmark-bold.png"],
  ["src/assets/nirvana-logo.png", "src/assets/nirvana-logo-bold.png"],
];

/**
 * Grows the alpha channel outward by `radius` pixels (a max filter over a
 * disc), keeping its anti-aliased edge. libvips' own dilate is for binary
 * masks and erases soft strokes, so this is done by hand.
 */
function dilateAlpha(data, width, height, radius) {
  const out = Buffer.from(data);
  const offsets = [];
  for (let dy = -radius; dy <= radius; dy++) {
    for (let dx = -radius; dx <= radius; dx++) {
      if (dx * dx + dy * dy <= radius * radius) offsets.push([dx, dy]);
    }
  }
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      let max = 0;
      for (const [dx, dy] of offsets) {
        const nx = x + dx;
        const ny = y + dy;
        if (nx < 0 || ny < 0 || nx >= width || ny >= height) continue;
        const a = data[(ny * width + nx) * 4 + 3];
        if (a > max) max = a;
      }
      out[(y * width + x) * 4 + 3] = max;
    }
  }
  return out;
}

for (const [src, out] of FILES) {
  const { width: w0 } = await sharp(src).metadata();
  // Upscale first so the thickening has sub-pixel room at display size.
  const { data, info } = await sharp(src)
    .resize({ width: w0 * 2, kernel: "lanczos3" })
    .extend({ top: STROKE, bottom: STROKE, left: STROKE, right: STROKE, background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  // The art is white on transparent: force RGB white so only alpha matters.
  // The source is a JPEG, so faint compression noise sits around the letters
  // at low alpha — dilating would grow it into visible specks, so drop it.
  for (let i = 0; i < data.length; i += 4) {
    data[i] = data[i + 1] = data[i + 2] = 255;
    if (data[i + 3] < 40) data[i + 3] = 0;
  }
  const bold = dilateAlpha(data, info.width, info.height, STROKE);

  await sharp(bold, { raw: { width: info.width, height: info.height, channels: 4 } })
    .png()
    .toFile(out);

  console.log(`written: ${out} (${info.width}x${info.height})`);
}
