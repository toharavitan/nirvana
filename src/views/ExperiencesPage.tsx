import type { Metadata } from "next";

import { Experiences } from "@/components/sections/Experiences";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { SiteNav } from "@/components/ui/SiteNav";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/config";
import { Breadcrumbs, JsonLd } from "@/i18n/JsonLd";
import { pageMetadata } from "@/i18n/metadata";

export function experiencesMetadata(locale: Locale): Metadata {
  const { meta } = getContent(locale);
  return pageMetadata(locale, "/experiences", meta.experiences, "concierge");
}

/**
 * A second page, off the single-scroll home. The shared chrome — nav, footer,
 * the floating WhatsApp and availability actions — wraps a menu of what there
 * is to do within reach of the villas.
 */
export function ExperiencesPage({ locale }: { locale: Locale }) {
  const { experiences, ui } = getContent(locale);

  return (
    <>
      <Breadcrumbs locale={locale} path="/experiences" name={ui.nav.concierge} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: experiences.headline,
          itemListElement: experiences.activities.map((a, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: { "@type": "TouristTrip", name: a.title, description: a.body },
          })),
        }}
      />
      <SiteNav overHero />

      <main>
        <Experiences />
      </main>

      <SiteFooter locale={locale} />
      <FloatingActions />
    </>
  );
}
