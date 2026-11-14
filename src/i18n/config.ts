/**
 * The site's two languages. English is the default and keeps the original,
 * unprefixed URLs; Spanish lives under /es (/es, /es/villas, …).
 *
 * There is no middleware: each language is its own root layout
 * (app/(en)/layout.tsx and app/es/layout.tsx), so every page stays static.
 */
export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";

/** Short labels for the language switch. */
export const localeLabels: Record<Locale, string> = { en: "EN", es: "ES" };

/** BCP 47 tags, for <html lang>, Intl and Open Graph. */
export const localeTags: Record<Locale, { lang: string; og: string; intl: string }> = {
  en: { lang: "en", og: "en_US", intl: "en-US" },
  es: { lang: "es", og: "es_CR", intl: "es-CR" },
};

/**
 * An internal path in the given language. `path` is the English path, with
 * an optional #hash: "/" → "/es", "/villas#almendro" → "/es/villas#almendro".
 */
export function localePath(locale: Locale, path: string): string {
  if (locale === defaultLocale) return path;
  if (path === "/") return `/${locale}`;
  if (path.startsWith("/#")) return `/${locale}${path.slice(1)}`;
  return `/${locale}${path}`;
}

/** Which language a pathname belongs to. */
export function localeFromPath(pathname: string): Locale {
  return pathname === "/es" || pathname.startsWith("/es/") ? "es" : "en";
}

/** The same page in another language: "/es/villas" ↔ "/villas". */
export function switchLocalePath(pathname: string, target: Locale): string {
  const current = localeFromPath(pathname);
  const base =
    current === defaultLocale ? pathname : pathname.slice(`/${current}`.length) || "/";
  return localePath(target, base);
}

/** Fills {placeholders} in a translated string. */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
