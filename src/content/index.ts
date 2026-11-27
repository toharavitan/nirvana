import { localePath, type Locale } from "@/i18n/config";

import { content as en } from "./site";
import { es } from "./site.es";

export type Content = typeof en;

/**
 * A translation of `T`: the same shape, every field optional, every piece of
 * text a plain string. Fields a translation leaves out (image keys, links,
 * numbers, or text not yet translated) fall back to English.
 */
export type Translation<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? readonly Translation<U>[]
    : T extends object
      ? { readonly [K in keyof T]?: Translation<T[K]> }
      : T;

function merge(base: unknown, over: unknown): unknown {
  if (over === undefined) return base;
  if (Array.isArray(base)) {
    const list = Array.isArray(over) ? over : [];
    return base.map((item, i) => merge(item, list[i]));
  }
  if (base && typeof base === "object") {
    const out: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(base)) {
      out[key] = merge(value, (over as Record<string, unknown>)[key]);
    }
    return out;
  }
  return over;
}

const bundles: Record<Locale, Content> = {
  en,
  es: merge(en, es) as Content,
};

/** The site's copy in one language. */
export function getContent(locale: Locale): Content {
  return bundles[locale];
}

export type NavItem = {
  label: string;
  href: string;
  menu?: readonly { label: string; href: string }[];
};

/** The main navigation, labelled and linked for one language. */
export function getNav(locale: Locale): readonly NavItem[] {
  const { ui } = getContent(locale);
  const to = (path: string) => localePath(locale, path);
  // In the client's order. The reservation page is off for now; booking goes
  // through Airbnb.
  return [
    // One link: every villa is on the villas page, so no per-villa dropdown.
    { label: ui.nav.villas, href: to("/villas") },
    { label: ui.nav.tamarindo, href: to("/tamarindo") },
    { label: ui.nav.concierge, href: to("/experiences") },
    { label: ui.nav.faq, href: to("/faq") },
    // The footer's contact column — every page has the footer, so this
    // scrolls in place wherever the visitor is.
    { label: ui.nav.contact, href: "#contact" },
  ];
}
