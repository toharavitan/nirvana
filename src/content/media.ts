/**
 * The media map.
 *
 * Every asset the site uses is declared here once, with its intrinsic size and
 * its alt text, so sections reference a key rather than a path. Swapping a
 * photograph — or replacing a video with a re-shot one — is a change in this
 * file and nowhere else.
 *
 * Dimensions come from `scripts/prepare-images.mjs`, which writes the manifest
 * as it encodes. They are needed so next/image can reserve space and avoid
 * layout shift without a static import per file.
 */
import manifest from "./image-manifest.json";

export type ImageKey =
  | "aerial-tamarindo"
  | "bathroom-double"
  | "bathroom-guest"
  | "bathroom-shower"
  | "bathroom-vanity"
  | "bedroom-ensuite"
  | "bedroom-garden"
  | "bedroom-hall"
  | "bedroom-king"
  | "bedroom-poolside"
  | "bedroom-second"
  | "bedroom-terrace"
  | "bedroom-window-seat"
  | "desk-nook"
  | "entrance-gate"
  | "entrance-sign"
  | "garden-path"
  | "indoor-outdoor"
  | "kitchen"
  | "kitchen-detail"
  | "kitchen-living"
  | "kitchen-open"
  | "living-detail"
  | "living-dining"
  | "living-room"
  | "palm-path"
  | "palm-walkway"
  | "pool-daybed"
  | "pool-dusk"
  | "pool-palapa"
  | "pool-villa-day"
  | "shower-detail"
  | "street-frontage"
  | "terrace-chairs"
  | "terrace-pool"
  | "terrace-seating"
  | "villa-gate";

export interface SiteImage {
  src: string;
  width: number;
  height: number;
  alt: string;
}

/** Alt text is descriptive rather than decorative — these carry the story. */
const ALT: Record<ImageKey, string> = {
  "aerial-tamarindo":
    "Aerial view of the villas' tiled roofs and pools with Tamarindo bay and the Pacific beyond",
  "bathroom-double":
    "Bathroom with a double marble vanity, walk-in stone shower and teak ceiling",
  "bathroom-guest": "Guest bathroom with a glass walk-in shower and stone tile",
  "bathroom-shower": "Walk-in rain shower clad in warm stone with a built-in bench",
  "bathroom-vanity": "Marble vanity and mirror against a polished plaster wall",
  "bedroom-ensuite": "Bedroom in teak and white linen opening to its own ensuite",
  "bedroom-garden": "Bedroom with sliding glass doors opening onto the pool terrace",
  "bedroom-hall": "Hallway of built-in teak joinery leading through to the bedroom",
  "bedroom-king": "King bedroom with teak headboard and a clerestory window of palms",
  "bedroom-poolside":
    "Bedroom under a teak ceiling with glass doors sliding open to the private pool",
  "bedroom-second": "Second bedroom with teak desk and full-height wardrobes",
  "bedroom-terrace": "Bedroom opening onto a shaded terrace and tropical planting",
  "bedroom-window-seat":
    "Bedroom window seat framing a fan palm in the courtyard beyond",
  "desk-nook": "Marble writing desk beneath two circular porthole windows",
  "entrance-gate":
    "The Nirvana entrance: a dark timber gate set into a stucco wall beneath palms",
  "entrance-sign": "Weathered timber Nirvana Tamarindo Boutique Villas sign on stucco",
  "garden-path": "Planted path running between the villas beneath young palms",
  "indoor-outdoor":
    "View from inside a villa through open sliding doors to the pool terrace",
  kitchen: "Open kitchen with marble island, teak cabinetry and a rattan pendant",
  "kitchen-detail": "Marble island, woven barstools and open teak shelving",
  "kitchen-living": "Kitchen and living space beneath a full teak ceiling",
  "kitchen-open": "Kitchen island and dining seating open to the living room",
  "living-detail": "Live-edge coffee table, surfboard and porthole windows",
  "living-dining": "Living and dining room opening to the pool terrace",
  "living-room":
    "Living room under a teak ceiling with porthole windows and polished floors",
  "palm-path": "Paved path between black slatted walls and dense palms",
  "palm-walkway":
    "Palm-lined walkway running the length of the property toward the villas",
  "pool-daybed": "Thatched palapa and daybed at the edge of a private pool",
  "pool-dusk": "A private pool lit from within at dusk, the villa glowing behind it",
  "pool-palapa": "Private pool and terrace framed by a teak soffit and palms",
  "pool-villa-day":
    "Private pool under blue sky with the villa's glass doors folded open",
  "shower-detail": "Rain shower head and stone bench in a walk-in shower",
  "street-frontage": "The property's stucco frontage and covered parking from the lane",
  "terrace-chairs": "Two woven chairs on a limestone terrace beside teak screening",
  "terrace-pool": "Covered terrace with lounge seating running alongside the pool",
  "terrace-seating": "Woven armchairs and a low table on a shaded private terrace",
  "villa-gate": "A villa's private gate in dark slatted timber, set among fan palms",
};

const DIMENSIONS = new Map(
  (manifest as { slug: string; width: number; height: number }[]).map((entry) => [
    entry.slug,
    entry,
  ]),
);

/** Resolves a key to everything next/image needs. Throws early on a typo. */
export function image(key: ImageKey): SiteImage {
  const dimensions = DIMENSIONS.get(key);

  if (!dimensions) {
    throw new Error(
      `Image "${key}" is missing from the manifest. ` +
        `Re-run scripts/prepare-images.mjs.`,
    );
  }

  return {
    src: `/images/${key}.webp`,
    width: dimensions.width,
    height: dimensions.height,
    alt: ALT[key],
  };
}

// ---------------------------------------------------------------------------
// Per-villa galleries
// ---------------------------------------------------------------------------

import villaGalleries from "./villa-galleries.json";

interface VillaGalleryEntry {
  slug: string;
  images: { src: string; width: number; height: number }[];
}

const VILLA_GALLERIES = new Map(
  (villaGalleries as VillaGalleryEntry[]).map((entry) => [entry.slug, entry]),
);

/**
 * Photos left out of a villa's gallery, by their NN.webp number. Kept here
 * rather than deleted so re-running the gallery script can't bring them back,
 * and so every other photo keeps its number.
 */
const HIDDEN_PHOTOS: Record<string, number[]> = {
  "villa-01": [4, 5, 29], // 29 is Villa 2's: see VILLA_02_LEAD
};

/**
 * Villa 2's living room, delivered among Villa 1's photos. The client moved it
 * (Dec 2026) to lead Villa 2, which has no gallery of its own yet; the file
 * keeps its place on disk so the gallery script's numbering still holds.
 */
export const VILLA_02_LEAD = {
  src: "/images/villas/villa-01/29.webp",
  width: 1620,
  height: 1080,
};

/**
 * The client's pick for each villa's preview — the photo its gallery opens on
 * — by NN.webp number. The rest keep their order after it; a villa not listed
 * opens on its first photo.
 */
const PREVIEW_PHOTO: Record<string, number> = {
  "villa-01": 36,
  "villa-03": 22,
  "villa-04": 2,
  "villa-05": 19,
  "almendro": 44,
};

/**
 * The photographs for one villa, as delivered by the client and encoded by
 * `scripts/prepare-villa-galleries.mjs`, minus any in HIDDEN_PHOTOS and led by its PREVIEW_PHOTO. Alt text
 * is generic per villa — the set is one villa's rooms, pool and terraces —
 * which is enough for assistive tech without a hand-written line per frame.
 * Returns [] for a villa with no gallery yet (e.g. Villa 02), so callers can
 * fall back to the shared set.
 */
export function villaGallery(slug: string, label: string): SiteImage[] {
  const entry = VILLA_GALLERIES.get(slug);
  if (!entry) return [];

  const hidden = new Set(HIDDEN_PHOTOS[slug] ?? []);
  const shown = entry.images.filter((_, i) => !hidden.has(i + 1));
  const preview = shown.find((img) => img === entry.images[PREVIEW_PHOTO[slug] - 1]);
  const ordered = preview ? [preview, ...shown.filter((img) => img !== preview)] : shown;
  return ordered.map((img, i) => ({
    src: img.src,
    width: img.width,
    height: img.height,
    alt: `${label} at Nirvana Tamarindo — view ${i + 1}`,
  }));
}

/**
 * Which photo belongs under each room chapter, curated by eye per villa so the
 * "About the villas" section shows the bedroom under "The bedrooms", the
 * kitchen under "The kitchen", and so on — the delivered files carry no room
 * labels, so this map is hand-picked. Each pair is [main, detail] as the NN
 * index of that villa's photo (1-based, matching the NN.webp filenames), in the
 * chapter order defined in content/site.ts: bedrooms, living room, kitchen, pool.
 */
const VILLA_CHAPTERS: Record<string, [number, number][]> = {
  "villa-01": [[7, 14], [29, 30], [26, 27], [32, 37]],
  "almendro": [[8, 21], [34, 33], [39, 37], [45, 44]],
  "villa-03": [[9, 27], [18, 36], [16, 17], [15, 3]],
  "villa-04": [[11, 6], [33, 32], [21, 22], [2, 3]],
  "villa-05": [[4, 8], [18, 19], [16, 17], [22, 23]],
};

/** Room label per chapter, in the same order as the pairs above. */
const CHAPTER_ROOM = ["bedroom", "living room", "kitchen", "pool"] as const;

/**
 * The curated main + detail photo for each room chapter of a villa. Returns []
 * for a villa with no curated map (e.g. Villa 02), so the section falls back to
 * the shared house images.
 */
export function villaChapters(
  slug: string,
  label: string,
): { photo: SiteImage; detail: SiteImage }[] {
  const entry = VILLA_GALLERIES.get(slug);
  const map = VILLA_CHAPTERS[slug];
  if (!entry || !map) return [];

  const pick = (nn: number, room: string): SiteImage => {
    const img = entry.images[nn - 1];
    return {
      src: img.src,
      width: img.width,
      height: img.height,
      alt: `The ${room} at ${label}, Nirvana Tamarindo`,
    };
  };

  return map.map(([main, detail], i) => ({
    photo: pick(main, CHAPTER_ROOM[i]),
    detail: pick(detail, CHAPTER_ROOM[i]),
  }));
}

// ---------------------------------------------------------------------------
// Scroll-scrubbed video
// ---------------------------------------------------------------------------

export interface ScrollVideoSource {
  /** Full-size rendition. */
  desktop: string;
  /** Narrower, lower-bitrate rendition served to phones. */
  mobile: string;
  /** First frame. Shown while loading and in place of video under reduced motion. */
  poster: string;
  /** Source duration in seconds — used to size the scroll range against the cut. */
  duration: number;
  /** Describes the shot for assistive technology. */
  description: string;
}

/**
 * The eight source clips are one continuous camera move — a descent from
 * above Tamarindo that lands at the gate, through it and down the walkway,
 * along the path to a villa's own door, through that door past the pool,
 * off the terrace into the living room, across to the kitchen, through to
 * the bedroom, and back out to finish wide on the pool.
 * `scripts/prepare-videos.mjs` concatenates them into this single file so
 * one pinned section scrubs the whole move; the cuts land on frame
 * boundaries at ≈0.12, ≈0.25, ≈0.37, ≈0.50, ≈0.62, ≈0.75 and ≈0.87 of the
 * playhead, which ScrollVideo's overlay timing is written against.
 */
/**
 * Both renditions live in Cloudflare R2, not /public — at 92MB and 30MB they
 * exceed Workers' 25MB static-asset limit, so they can't ship as part of the
 * deployment bundle the way the rest of the site's media does. The poster
 * stays local: at 483KB it's nowhere near that limit, and serving the
 * above-the-fold LCP image from the same origin avoids an extra cross-origin
 * connection on first paint.
 */
const R2_MEDIA_BASE = "https://pub-4d4835c1f9de4a00b4b4f26a88a7db6a.r2.dev";

// In development the renditions are served from /public/videos, so a locally
// re-encoded, lighter file can be tested on localhost without re-uploading to
// R2 first. In production they still come from R2 (the desktop file exceeds
// Workers' 25MB static-asset limit, so it can't ship in the bundle).
const MEDIA_BASE =
  process.env.NODE_ENV === "production" ? R2_MEDIA_BASE : "/videos";

export const VIDEO: Record<"journey", ScrollVideoSource> = {
  journey: {
    desktop: `${MEDIA_BASE}/journey-desktop.mp4`,
    mobile: `${MEDIA_BASE}/journey-mobile.mp4`,
    poster: "/videos/journey-poster.webp",
    duration: 39.75,
    description:
      "Aerial descent over Tamarindo, coming to rest at the Nirvana gate — then moving through it, down the palm-lined walkway, up to a villa's private gate, past the pool, inside through the living room and kitchen to the bedroom, and back out to the pool and palapa",
  },
};

/**
 * The home page's intro, played muted and looping behind the hero copy: a
 * drone glide past a villa's pool to its terrace, a cut to an aerial orbit
 * over the villa, then along the front wall to the gate and the sign.
 * `scripts/prepare-intro-video.mjs` encodes it. Unlike the journey, it plays
 * forward only, so a normal GOP keeps both renditions small enough to ship
 * from /public with the rest of the site.
 */
export const INTRO_VIDEO = {
  desktop: "/videos/intro-desktop.mp4",
  mobile: "/videos/intro-mobile.mp4",
  poster: "/videos/intro-poster.webp",
  description:
    "A slow drone glide through tropical gardens past a villa's turquoise pool to its shaded terrace, then an aerial view circling the villa and its pool among the palms, and finally along the front wall to the entrance gate and the Nirvana sign",
} as const;
