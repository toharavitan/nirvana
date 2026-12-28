import type { Metadata } from "next";

import { Experiences } from "@/components/sections/Experiences";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { SiteNav } from "@/components/ui/SiteNav";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/config";
import { pageAlternates } from "@/i18n/metadata";

export function experiencesMetadata(locale: Locale): Metadata {
  const { meta } = getContent(locale);
  return {
    title: meta.experiences.title,
    description: meta.experiences.description,
    alternates: pageAlternates(locale, "/experiences"),
  };
}

/**
 * A second page, off the single-scroll home. The shared chrome — nav, footer,
 * the floating WhatsApp and availability actions — wraps a menu of what there
 * is to do within reach of the villas.
 */
export function ExperiencesPage({ locale }: { locale: Locale }) {
  return (
    <>
      <SiteNav overHero />

      <main>
        <Experiences />
      </main>

      <SiteFooter locale={locale} />
      <FloatingActions />
    </>
  );
}
