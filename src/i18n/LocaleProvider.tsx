"use client";

import { createContext, useContext, type ReactNode } from "react";

import { getContent, type Content } from "@/content";
import { defaultLocale, type Locale } from "./config";

const LocaleContext = createContext<Locale>(defaultLocale);

/** Set once per root layout, so every client component knows its language. */
export function LocaleProvider({
  locale,
  children,
}: {
  locale: Locale;
  children: ReactNode;
}) {
  return <LocaleContext.Provider value={locale}>{children}</LocaleContext.Provider>;
}

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

/** The site's copy in the current language. */
export function useContent(): Content {
  return getContent(useContext(LocaleContext));
}
