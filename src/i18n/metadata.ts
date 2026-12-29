import type { Metadata } from "next";

import { getContent } from "@/content";

import { localePath, localeTags, type Locale } from "./config";

/** Link-preview pictures, 1200×630 (scripts/make-share-images.mjs). */
export type ShareImage = "home" | "villas" | "concierge" | "tamarindo";

/**
 * hreflang + canonical for one page: `path` is the English path. Every page
 * points at itself as canonical and lists both language versions, so search
 * engines show each visitor the right one.
 */
export function pageAlternates(locale: Locale, path: string): Metadata["alternates"] {
  return {
    canonical: localePath(locale, path),
    languages: {
      en: path,
      es: localePath("es", path),
      "x-default": path,
    },
  };
}

/**
 * Everything a page says about itself to search engines and link previews.
 * Next.js replaces a layout's `openGraph` and `twitter` whole rather than
 * merging them, so each page has to carry its own complete set; without it, a
 * shared link to any page previews as the home page.
 */
export function pageMetadata(
  locale: Locale,
  path: string,
  page: { title: string; description: string },
  image: ShareImage = "home",
): Metadata {
  const { site, meta } = getContent(locale);
  // The home page's title already names the business.
  const isHome = path === "/";
  const shareTitle = isHome ? page.title : `${page.title} — ${meta.titleSuffix}`;
  const picture = {
    url: `/images/share/${image}.jpg`,
    width: 1200,
    height: 630,
    alt: meta.ogImageAlt,
  };
  return {
    title: isHome ? { absolute: page.title } : page.title,
    description: page.description,
    alternates: pageAlternates(locale, path),
    openGraph: {
      title: shareTitle,
      description: page.description,
      url: localePath(locale, path),
      siteName: site.fullName,
      type: "website",
      locale: localeTags[locale].og,
      alternateLocale: Object.values(localeTags)
        .map((t) => t.og)
        .filter((og) => og !== localeTags[locale].og),
      images: [picture],
    },
    twitter: {
      card: "summary_large_image",
      title: shareTitle,
      description: page.description,
      images: [picture],
    },
  };
}
