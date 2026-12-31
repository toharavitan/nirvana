import type { Metadata } from "next";

import { SiteFooter } from "@/components/sections/SiteFooter";
import { VillaShowcase, type ShowcaseVilla } from "@/components/sections/VillaShowcase";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { SiteNav } from "@/components/ui/SiteNav";
import { getContent } from "@/content";
import { image, VILLA_02_LEAD, villaGallery, type ImageKey } from "@/content/media";
import { fill, type Locale } from "@/i18n/config";
import { Breadcrumbs } from "@/i18n/JsonLd";
import { pageMetadata } from "@/i18n/metadata";


export function villasMetadata(locale: Locale): Metadata {
  const { meta } = getContent(locale);
  return pageMetadata(locale, "/villas", meta.villas, "villas");
}

// A villa without its own photography yet (Villa 02) shows the shared house
// set instead, led by the one photo known to be its own, then its cover image.
const SHARED_PHOTOS: ImageKey[] = [
  "terrace-pool",
  "pool-villa-day",
  "bedroom-poolside",
  "pool-palapa",
  "living-dining",
  "kitchen-open",
  "bedroom-garden",
  "bathroom-double",
  "terrace-chairs",
];

/**
 * All the villas on one page — each a row with its own swipeable photos,
 * amenities and a "Stay here" link, instead of a page per villa. No
 * introduction: the client wants the page to open straight on Villa 1.
 */
export function VillasPage({ locale }: { locale: Locale }) {
  const { ui, villas, villasPage } = getContent(locale);

  const showcase: ShowcaseVilla[] = villas.map((villa) => {
    const own = villaGallery(villa.slug, villa.name).map((photo, i) => ({
      ...photo,
      alt: fill(villasPage.photoAlt, { name: villa.name, n: i + 1 }),
    }));
    const shared = () =>
      [villa.image, ...SHARED_PHOTOS.filter((k) => k !== villa.image)].map((key) => {
        const img = image(key);
        return { ...img, alt: `${villa.name} — ${img.alt}` };
      });
    const lead =
      villa.slug === "villa-02"
        ? [{ ...VILLA_02_LEAD, alt: fill(villasPage.photoAlt, { name: villa.name, n: 1 }) }]
        : [];
    const photos = own.length > 0 ? own : [...lead, ...shared()];
    return {
      slug: villa.slug,
      name: villa.name,
      number: villa.number,
      collection: villa.collection,
      guests: villa.guests,
      photos,
    };
  });

  return (
    <>
      <Breadcrumbs locale={locale} path="/villas" name={ui.nav.villas} />
      <SiteNav />

      <main className="pt-28 sm:pt-32">
        <h1 className="sr-only">{villasPage.headline}</h1>
        <VillaShowcase villas={showcase} />
      </main>

      <SiteFooter locale={locale} />
      <FloatingActions />
    </>
  );
}
