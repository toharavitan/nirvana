import type { Metadata } from "next";

import { localePath, type Locale } from "./config";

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
