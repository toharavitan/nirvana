import type { Metadata } from "next";
import Image from "next/image";

import { BeachGrid } from "@/components/sections/BeachGrid";
import { LocationMap } from "@/components/sections/LocationMap";
import { Shoreline } from "@/components/sections/Shoreline";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { Container } from "@/components/ui/Container";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { SiteNav } from "@/components/ui/SiteNav";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/config";
import { Breadcrumbs, JsonLd } from "@/i18n/JsonLd";
import { pageMetadata } from "@/i18n/metadata";

import bay from "@/assets/beaches/tamarindo-bay.webp";

export function tamarindoMetadata(locale: Locale): Metadata {
  const { meta } = getContent(locale);
  return pageMetadata(locale, "/tamarindo", meta.tamarindo, "tamarindo");
}

/**
 * About Tamarindo, set like the spread in the client's house manual: a title
 * with a smaller second half, small text in two columns, and the bay across
 * the foot. Then the taped shoreline print, the beaches and the town's map.
 */
export function TamarindoPage({ locale }: { locale: Locale }) {
  const { meta, site, tamarindoPage: t, ui } = getContent(locale);

  return (
    <>
      <Breadcrumbs locale={locale} path="/tamarindo" name={ui.nav.tamarindo} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "TouristDestination",
          name: `${site.location.town}, ${site.location.province}, ${site.location.country}`,
          description: meta.tamarindo.description,
          includesAttraction: t.beaches.items.map((beach) => ({
            "@type": "Beach",
            name: beach.name,
            // The client's bold lines are marked **…** in the copy.
            description: beach.paragraphs[0].replaceAll("**", ""),
          })),
        }}
      />
      <SiteNav />

      <main>
        <article className="bg-bone pb-10 pt-28 lg:pb-6 lg:pt-24">
          <Container>
            <h1 className="flex flex-wrap items-baseline gap-x-3 font-rector font-normal leading-tight text-ink">
              <span className="text-4xl uppercase sm:text-5xl">{t.title}</span>{" "}
              <span className="text-xl sm:text-2xl">{t.titleRest}</span>
            </h1>
            <div className="mt-5 gap-10 font-sans text-[0.85rem] font-light leading-[1.65] text-clay md:columns-2 lg:columns-3">
              {t.paragraphs.map((p) => (
                <p key={p} className="mb-3 text-pretty">
                  {p}
                </p>
              ))}
            </div>
            <Image
              src={bay}
              alt={t.panoramaAlt}
              priority
              sizes="(max-width: 1152px) 100vw, 1072px"
              className="mt-5 h-auto w-full object-cover object-[50%_12%] lg:h-[22svh]"
            />
          </Container>
        </article>

        <Shoreline />
        <BeachGrid />
        <LocationMap />
      </main>

      <SiteFooter locale={locale} />
      <FloatingActions />
    </>
  );
}
