/**
 * Video pipeline for the home page's intro, played muted and looping behind
 * the hero copy. Three DJI drone clips (4K, 23.976 fps, ~100 Mbps), cut
 * together in order:
 *
 *   DJI_0634  the whole clip (~61 s, played at 1.5×): a glide through the
 *             garden past a villa's pool to its shaded terrace
 *   DJI_0662  20 s → 30 s: lifting out to an aerial orbit over the villa,
 *             its pool among the palms
 *   DJI_0615  2 s → 29 s (at 1.5×): at street level along the front wall
 *             to the gate and the Nirvana sign
 *
 * Every cut is a FADE-second crossfade, and so is the loop: the last clip
 * fades into the first FADE seconds of the opening shot, and the file
 * itself starts FADE seconds into that shot. When the player jumps from the
 * last frame back to the first, the picture simply carries on — no seam.
 *
 * Unlike the old scroll-scrubbed journey (prepare-videos.mjs), this one only
 * ever plays forward, so it uses an ordinary GOP and compresses far better.
 * The renditions are small enough to stay under Cloudflare Workers' 25MB
 * static-asset limit, so they ship from public/videos like any other asset
 * rather than from R2.
 *
 * Run with `node scripts/prepare-intro-video.mjs [desktop|mobile]` — name a
 * rendition to encode only that one (the poster is always redone). Safe to
 * re-run. Sources
 * are read from where the client's drone footage was handed over; set
 * DRONE_DIR to point elsewhere.
 */
import { execFile } from "node:child_process";
import { mkdir, stat } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const run = promisify(execFile);

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const OUT = path.join(root, "public", "videos");

const DRONE_DIR =
  process.env.DRONE_DIR ?? path.join(os.homedir(), "Desktop", "drone_aline");

/**
 * In play order. `start`/`end` are seconds in the source (omitted: the whole
 * clip); `speed` is a playback multiplier (omitted: 1). Sped-up clips keep
 * the 23.976 fps output by dropping frames, which at 1.5× on a slow drone
 * move reads as a faster camera, not as stutter.
 */
const SOURCES = [
  { file: "DJI_0634.MP4", speed: 1.5 },
  { file: "DJI_0662.MP4", start: 20, end: 30 },
  { file: "DJI_0615.MP4", start: 2, end: 29, speed: 1.5 },
];

/** Crossfade length in seconds, at every cut and at the loop point. */
const FADE = 1;

const FPS = "24000/1001";

const FFMPEG =
  process.env.FFMPEG_PATH ??
  path.join(
    process.env.LOCALAPPDATA ?? "",
    "Microsoft/WinGet/Packages",
    "Gyan.FFmpeg_Microsoft.Winget.Source_8wekyb3d8bbwe",
    "ffmpeg-8.1.2-full_build/bin/ffmpeg.exe",
  );
const FFPROBE = FFMPEG.replace(/ffmpeg(\.exe)?$/, "ffprobe$1");

/** Cloudflare Workers rejects any static asset larger than this. */
const ASSET_LIMIT = 25 * 1024 * 1024;
const MB = 1024 * 1024;

/**
 * Starting CRF per rendition. The garden foliage is dense detail: the first
 * clip alone came to 31.5 MB at CRF 27, and all three at full speed (98 s)
 * needed CRF 34 to fit. Sped up, the loop is ~66 s, so it starts lower.
 * Rather than guess again each time the cut changes, an encode over its
 * `target` is redone one CRF step higher until it fits (see main).
 *
 * Desktop's target is a little headroom under Workers' limit. Mobile's is
 * set by the phone itself: on cellular, 18.5 MB (CRF 30) was too much to
 * pull for a background, and at phone sizes the extra CRF doesn't show.
 */
const RENDITIONS = [
  { suffix: "desktop", width: 1920, height: 1080, crf: 31, target: 24 * MB },
  { suffix: "mobile", width: 1280, height: 720, crf: 31, target: 13 * MB },
];
/** Past this the picture visibly smears; stop and rethink instead. */
const MAX_CRF = 36;

/**
 * Per-source chain: cut the range → apply speed → resample to the output
 * frame rate → scale. Every branch ends at the same fps, size and timebase,
 * which xfade requires of its two inputs.
 */
function chain(source, r) {
  const trim =
    source.start != null || source.end != null
      ? `trim=${[
          source.start != null && `start=${source.start}`,
          source.end != null && `end=${source.end}`,
        ]
          .filter(Boolean)
          .join(":")},`
      : "";
  return (
    trim +
    `setpts=(PTS-STARTPTS)/${source.speed ?? 1},` +
    `fps=${FPS},` +
    `scale=${r.width}:${r.height}:flags=lanczos,setsar=1,format=yuv420p`
  );
}

async function probeDuration(file) {
  const { stdout } = await run(FFPROBE, [
    "-v", "error",
    "-show_entries", "format=duration",
    "-of", "csv=p=0",
    file,
  ]);
  return Number(stdout.trim());
}

/**
 * The filter graph: each clip through its chain, the opening shot split into
 * its first FADE seconds (the head) and the rest (the body), then a chain of
 * crossfades — body → clip 2 → … → last clip → head. Each xfade's offset is
 * where the fade starts on the running output, i.e. its length so far minus
 * FADE.
 */
function graph(sources, lengths, r) {
  const parts = sources.map((s, i) => `[${i}:v:0]${chain(s, r)}[v${i}]`);
  parts.push(
    `[v0]split[a][b]`,
    `[a]trim=start=${FADE},setpts=PTS-STARTPTS[body]`,
    `[b]trim=end=${FADE},setpts=PTS-STARTPTS[head]`,
  );

  const next = [...sources.slice(1).map((_, i) => `v${i + 1}`), "head"];
  const nextLength = [...lengths.slice(1), FADE];
  let label = "body";
  let length = lengths[0] - FADE;
  next.forEach((input, i) => {
    const out = `x${i}`;
    const offset = (length - FADE).toFixed(3);
    parts.push(
      `[${label}][${input}]xfade=transition=fade:duration=${FADE}:offset=${offset}[${out}]`,
    );
    label = out;
    length += nextLength[i] - FADE;
  });

  // xfade hands back 4:4:4; the high profile (and most phones) want 4:2:0.
  parts.push(`[${label}]format=yuv420p[v]`);

  return parts.join(";");
}

async function main() {
  await mkdir(OUT, { recursive: true });

  // Seek the input itself to just before a range, so ffmpeg doesn't decode
  // 20 s of 4K only to throw it away; trim then cuts frame-accurately.
  const inputs = SOURCES.flatMap((s) => [
    ...(s.start ? ["-ss", String(Math.max(0, s.start - 2))] : []),
    "-i",
    path.join(DRONE_DIR, s.file),
  ]);
  // The seek above shifts that input's timeline; move the trim window with it.
  const shifted = SOURCES.map((s) =>
    s.start
      ? { ...s, start: s.start - Math.max(0, s.start - 2), end: s.end - Math.max(0, s.start - 2) }
      : s,
  );

  // Output length of each clip, after its cut and speed.
  const lengths = await Promise.all(
    SOURCES.map(async (s) => {
      const end = s.end ?? (await probeDuration(path.join(DRONE_DIR, s.file)));
      return (end - (s.start ?? 0)) / (s.speed ?? 1);
    }),
  );

  const only = process.argv[2];
  const renditions = only
    ? RENDITIONS.filter((r) => r.suffix === only)
    : RENDITIONS;
  if (!renditions.length) throw new Error(`No rendition named "${only}".`);

  for (const rendition of renditions) {
    for (let crf = rendition.crf; ; crf++) {
      const r = { ...rendition, crf };
      const out = path.join(OUT, `intro-${r.suffix}.mp4`);
      const filter = graph(shifted, lengths, r);

      await run(FFMPEG, [
        "-v", "error",
        "-y",
        ...inputs,
        "-filter_complex", filter,
        "-map", "[v]",                // video only: the DJI files also carry a
                                      // data track and a telemetry subtitle track
        "-an",
        "-c:v", "libx264",
        "-profile:v", "high",
        "-crf", String(r.crf),
        "-preset", "slower",
        "-g", "48",                   // a keyframe every 2 s, so the loop point
                                      // and any late start seek cleanly
        "-movflags", "+faststart",    // playable before it has fully downloaded
        "-map_metadata", "-1",        // drop the drone's GPS/telemetry metadata
        out,
      ], { maxBuffer: 1 << 24 });

      const { size } = await stat(out);
      console.log(
        `  intro-${r.suffix}.mp4`.padEnd(28) +
          `${r.width}x${r.height}  CRF ${crf}  ${(size / MB).toFixed(1)} MB`,
      );
      if (size <= r.target) break;
      if (crf >= MAX_CRF) {
        throw new Error(
          `intro-${r.suffix}.mp4 is still over ${r.target / MB} MB at CRF ${MAX_CRF} ` +
            `(Workers' limit is ${ASSET_LIMIT / MB} MB) — shorten the cut, ` +
            "drop the width, or serve it from R2.",
        );
      }
      console.log("    over target, retrying one CRF step higher");
    }
  }

  // The video's own first frame (FADE seconds into the opening shot, see the
  // loop note above) — shown before playback starts and under reduced motion.
  const poster = path.join(OUT, "intro-poster.webp");
  await run(FFMPEG, [
    "-v", "error",
    "-y",
    "-i", path.join(OUT, "intro-desktop.mp4"),
    "-frames:v", "1",
    "-quality", "80",
    "-map_metadata", "-1",
    poster,
  ]);
  const { size } = await stat(poster);
  console.log(`  intro-poster.webp`.padEnd(28) + `1920x1080  ${(size / 1024).toFixed(0)} KB`);
}

await main();
