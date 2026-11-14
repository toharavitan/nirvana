import type { Metadata } from "next";

import { SiteFooter } from "@/components/sections/SiteFooter";
import { VillaShowcase, type ShowcaseVilla } from "@/components/sections/VillaShowcase";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Headline, Lead } from "@/components/ui/Typography";
import { Decor } from "@/components/ui/Decor";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { SiteNav } from "@/components/ui/SiteNav";
import { getContent } from "@/content";
import { image, villaGallery, type ImageKey } from "@/content/media";
import { fill, type Locale } from "@/i18n/config";
import { pageAlternates } from "@/i18n/metadata";

import decorBlossom from "@/assets/art-background-blossom-svgrepo-com.svg";

export function villasMetadata(locale: Locale): Metadata {
  const { meta } = getContent(locale);
  return {
    title: meta.villas.title,
    description: meta.villas.description,
    alternates: pageAlternates(locale, "/villas"),
  };
}

// A villa without its own photography yet (Villa 02) shows the shared house
// set instead, led by its own cover image.
const SHARED_PHOTOS: ImageKey[] = [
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
 * amenities and a "Stay here" link, instead of a page per villa.
 */
export function VillasPage({ locale }: { locale: Locale }) {
  const { villas, villasPage } = getContent(locale);

  const showcase: ShowcaseVilla[] = villas.map((villa) => {
    const own = villaGallery(villa.slug, villa.name).map((photo, i) => ({
      ...photo,
      alt: fill(villasPage.photoAlt, { name: villa.name, n: i + 1 }),
    }));
    const photos =
      own.length > 0
        ? own
        : [villa.image, ...SHARED_PHOTOS.filter((k) => k !== villa.image)].map((key) => {
            const img = image(key);
            return { ...img, alt: `${villa.name} — ${img.alt}` };
          });
    return {
      slug: villa.slug,
      name: villa.name,
      number: villa.number,
      guests: villa.guests,
      photos,
    };
  });

  return (
    <>
      <SiteNav />

      <main>
        <section className="relative overflow-hidden bg-bone pb-20 pt-36 sm:pb-28 sm:pt-52">
          <Decor
            src={decorBlossom}
            className="-right-24 -top-16 size-[540px] rotate-3 sm:size-[640px]"
            color="var(--color-teak)"
            opacity={0.06}
          />
          <Container width="wide" className="relative z-10">
            <div className="max-w-3xl">
              <Eyebrow index="—">{villasPage.eyebrow}</Eyebrow>
              <Headline accent={1} className="mt-6 text-ink">
                {villasPage.headline}
              </Headline>
              <Lead className="mt-8 max-w-2xl">{villasPage.lead}</Lead>
            </div>
          </Container>
        </section>

        <VillaShowcase villas={showcase} />
      </main>

      <SiteFooter locale={locale} />
      <FloatingActions />
    </>
  );
}
