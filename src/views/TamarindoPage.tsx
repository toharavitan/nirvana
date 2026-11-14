import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { KenBurns } from "@/components/motion/KenBurns";
import { LocationMap } from "@/components/sections/LocationMap";
import { Shoreline } from "@/components/sections/Shoreline";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { Container } from "@/components/ui/Container";
import { Decor } from "@/components/ui/Decor";
import { Eyebrow, Headline, Lead } from "@/components/ui/Typography";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { SiteNav } from "@/components/ui/SiteNav";
import { getContent } from "@/content";
import { localePath, type Locale } from "@/i18n/config";
import { pageAlternates } from "@/i18n/metadata";

import decorDrawing from "@/assets/decor-decoration-drawing-svgrepo-com.svg";
import rainforestFalls from "@/assets/decor/etienne-delorieux-e5sp18O40yA-unsplash.jpg";

export function tamarindoMetadata(locale: Locale): Metadata {
  const { meta } = getContent(locale);
  return {
    title: meta.tamarindo.title,
    description: meta.tamarindo.description,
    alternates: pageAlternates(locale, "/tamarindo"),
  };
}

/**
 * About Tamarindo: the town, the beach, when to come, how to get here and
 * what there is to do — the questions a guest has about the place rather than
 * the villas. Reuses the home page's shoreline and map sections.
 */
export function TamarindoPage({ locale }: { locale: Locale }) {
  const { tamarindoPage: t, location, ui } = getContent(locale);

  return (
    <>
      <SiteNav />

      <main>
        {/* Introduction -------------------------------------------------- */}
        <section className="relative overflow-hidden bg-bone pb-8 pt-36 sm:pt-52">
          <Decor
            src={decorDrawing}
            className="-right-24 -top-16 size-[540px] rotate-3 sm:size-[640px]"
            color="var(--color-teak)"
            opacity={0.06}
          />
          <Container width="wide" className="relative z-10">
            <div className="max-w-3xl">
              <Eyebrow index="—">{t.eyebrow}</Eyebrow>
              <Headline as="h1" accent={2} className="mt-6 text-ink">
                {t.headline}
              </Headline>
              <Lead className="mt-8 max-w-2xl">{t.lead}</Lead>
            </div>
          </Container>
        </section>

        {/* The beach — the home page's shoreline section. */}
        <Shoreline />

        {/* When to come + getting here ----------------------------------- */}
        <section className="relative overflow-hidden bg-bone pb-24 sm:pb-32">
          <Container width="wide" className="relative z-10">
            <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">
              <div>
                <Eyebrow index="—">{t.seasons.eyebrow}</Eyebrow>
                <h2 className="mt-6 font-rector text-4xl font-normal leading-[1.12] text-ink sm:text-5xl">
                  {t.seasons.headline}
                </h2>
                <ul className="mt-10 flex flex-col">
                  {t.seasons.items.map((season) => (
                    <li key={season.name} className="border-t hairline py-6">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                        <h3 className="font-display text-2xl font-light text-ink">
                          {season.name}
                        </h3>
                        <span className="font-sans text-[0.68rem] uppercase tracking-[0.2em] text-teak">
                          {season.months}
                        </span>
                      </div>
                      <p className="mt-2 font-sans text-[0.95rem] font-light leading-relaxed text-clay">
                        {season.body}
                      </p>
                    </li>
                  ))}
                </ul>
                <p className="border-t hairline pt-6 font-display text-xl font-light italic text-teak">
                  {t.seasons.note}
                </p>
              </div>

              <div>
                <Eyebrow index="—">{t.gettingHere.eyebrow}</Eyebrow>
                <h2 className="mt-6 font-rector text-4xl font-normal leading-[1.12] text-ink sm:text-5xl">
                  {t.gettingHere.headline}
                </h2>
                <dl className="mt-10 flex flex-col">
                  {t.gettingHere.airports.map((airport) => (
                    <div key={airport.name} className="border-t hairline py-6">
                      <dt className="font-display text-2xl font-light text-ink">
                        {airport.name}
                      </dt>
                      <dd className="mt-2 font-sans text-[0.95rem] font-light text-clay">
                        {airport.value}
                      </dd>
                    </div>
                  ))}
                </dl>
                <p className="border-t hairline pt-6 font-sans text-[0.95rem] font-light leading-relaxed text-clay">
                  {t.gettingHere.transfer}
                </p>

                <p className="mt-12 font-sans text-[0.68rem] uppercase tracking-[0.24em] text-stone">
                  {t.gettingHere.fromVillas}
                </p>
                <dl className="mt-4 grid grid-cols-2 gap-x-8 gap-y-6">
                  {location.distances.map((entry) => (
                    <div key={entry.label}>
                      <dt className="font-sans text-[0.68rem] uppercase tracking-[0.18em] text-stone">
                        {entry.label}
                      </dt>
                      <dd className="mt-1 font-sans text-lg font-light tabular-nums text-ink">
                        {entry.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </Container>
        </section>

        {/* Things to do — a door into the concierge page. Full-bleed, with
            the slow Ken Burns push-in the home page's forest aerial had. */}
        <section className="relative isolate flex min-h-[85vh] items-center overflow-hidden bg-ink">
          <div className="absolute inset-0 -z-10 overflow-hidden">
            <KenBurns className="absolute inset-0">
              <Image
                src={rainforestFalls}
                alt={ui.location.imageAlt}
                fill
                sizes="100vw"
                className="object-cover"
              />
            </KenBurns>
            <div aria-hidden className="absolute inset-0 bg-ink/65" />
          </div>
          <Container width="wide" className="w-full py-28 sm:py-40">
            <div className="mx-auto max-w-[780px] text-center">
              <Eyebrow index="—" className="justify-center text-bone/60">
                {t.thingsToDo.eyebrow}
              </Eyebrow>
              <h2 className="rector-title mt-6 text-balance">{t.thingsToDo.headline}</h2>
              <Lead className="mx-auto mt-8 max-w-2xl text-bone/75">
                {t.thingsToDo.body}
              </Lead>
              <Link
                href={localePath(locale, "/experiences")}
                className="mt-12 inline-flex items-center gap-3 rounded-full bg-bone px-8 py-4 font-sans text-[0.7rem] uppercase tracking-[0.24em] text-ink transition-colors duration-300 hover:bg-teak hover:text-bone"
              >
                {t.thingsToDo.cta}
                <span aria-hidden>→</span>
              </Link>
            </div>
          </Container>
        </section>

        <LocationMap />
      </main>

      <SiteFooter locale={locale} />
      <FloatingActions />
    </>
  );
}
