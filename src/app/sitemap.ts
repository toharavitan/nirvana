import type { MetadataRoute } from "next";

import { villaGallery } from "@/content/media";
import { site, villas } from "@/content/site";
import { localePath, locales } from "@/i18n/config";

const PAGES: { path: string; priority: number; images?: string[] }[] = [
  { path: "/", priority: 1, images: ["/images/pool-dusk.webp"] },
  {
    path: "/villas",
    priority: 0.9,
    images: villas.flatMap((v) => villaGallery(v.slug, v.name).map((photo) => photo.src)),
  },
  { path: "/experiences", priority: 0.8 },
  { path: "/tamarindo", priority: 0.8 },
  { path: "/faq", priority: 0.6 },
  { path: "/terms", priority: 0.3 },
  { path: "/privacy", priority: 0.3 },
  { path: "/accessibility", priority: 0.3 },
];

/**
 * All indexable routes, for /sitemap.xml — every page in both languages, each
 * entry listing its counterpart so search engines pair them up. No `lastmod`:
 * the build date would claim every page changed on every deploy, and search
 * engines ignore dates they catch being wrong.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const url = (path: string) => `${site.url}${path === "/" ? "" : path}`;

  return PAGES.flatMap(({ path, priority, images }) =>
    locales.map((locale) => ({
      url: url(localePath(locale, path)),
      changeFrequency: "monthly" as const,
      priority,
      images: images?.map((src) => `${site.url}${src}`),
      alternates: {
        languages: {
          ...Object.fromEntries(locales.map((l) => [l, url(localePath(l, path))])),
          "x-default": url(path),
        },
      },
    })),
  );
}
