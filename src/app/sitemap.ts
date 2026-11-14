import type { MetadataRoute } from "next";

import { site } from "@/content/site";
import { localePath, locales } from "@/i18n/config";

const PAGES: { path: string; priority: number }[] = [
  { path: "/", priority: 1 },
  { path: "/villas", priority: 0.9 },
  { path: "/experiences", priority: 0.8 },
  { path: "/tamarindo", priority: 0.8 },
  { path: "/faq", priority: 0.6 },
  { path: "/terms", priority: 0.4 },
  { path: "/privacy", priority: 0.4 },
  { path: "/accessibility", priority: 0.4 },
];

/**
 * All indexable routes, for /sitemap.xml — every page in both languages, each
 * entry listing its counterpart so search engines pair them up.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const url = (path: string) => `${site.url}${path === "/" ? "" : path}`;

  return PAGES.flatMap(({ path, priority }) =>
    locales.map((locale) => ({
      url: url(localePath(locale, path)),
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: Object.fromEntries(
          locales.map((l) => [l, url(localePath(l, path))]),
        ),
      },
    })),
  );
}
