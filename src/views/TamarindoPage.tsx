import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { KenBurns } from "@/components/motion/KenBurns";
import { LocationMap } from "@/components/sections/LocationMap";
import { Shoreline } from "@/components/sections/Shoreline";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Headline, Lead } from "@/components/ui/Typography";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { SiteNav } from "@/components/ui/SiteNav";
import { getContent } from "@/content";
import { image } from "@/content/media";
import { localePath, type Locale } from "@/i18n/config";
import { pageAlternates } from "@/i18n/metadata";

import costaRicaMap from "@/assets/decor/costa-rica-map.png";
import surfboards from "@/assets/decor/cr-surfboards.jpg";
import surfer from "@/assets/decor/cr-beach.jpg";
import rainforestFalls from "@/assets/decor/etienne-delorieux-e5sp18O40yA-unsplash.jpg";

export function tamarindoMetadata(locale: Locale): Metadata {
  const { meta } = getContent(locale);
  return {
    title: meta.tamarindo.title,
    description: meta.tamarindo.description,
    alternates: pageAlternates(locale, "/tamarindo"),
  };
}

/** Renders the client's `**bold**` marks; everything else is plain text. */
function Rich({ text }: { text: string }) {
  return text.split(/(\*\*[^*]+\*\*)/).map((part, i) =>
    part.startsWith("**") ? (
      <strong key={i} className="font-medium text-ink">
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    ),
  );
}

/**
 * One article's paragraphs. The client's one-line paragraphs ("Then came the
 * surfers.") are turns in the story, so they are set as display lines rather
 * than body copy.
 */
function ArticleBody({ paragraphs }: { paragraphs: readonly string[] }) {
  return (
    <div className="space-y-6">
      {paragraphs.map((p) =>
        p.length < 60 ? (
          <p key={p} className="pt-2 font-rector text-2xl italic leading-snug text-teak sm:text-3xl">
            <Rich text={p} />
          </p>
        ) : (
          <p key={p} className="font-sans text-[1.02rem] font-light leading-[1.85] text-clay text-pretty">
            <Rich text={p} />
          </p>
        ),
      )}
    </div>
  );
}

/**
 * About Tamarindo, in the client's own words: the town and the Pura Vida
 * way of life, then a little about Guanacaste, then "Our Local Guide"
 * (dining and beaches, still to be written). After that, the beach, the
 * door into the concierge, and the map.
 */
export function TamarindoPage({ locale }: { locale: Locale }) {
  const { tamarindoPage: t, ui } = getContent(locale);
  const aerial = image("aerial-tamarindo");

  return (
    <>
      <SiteNav />

      <main>
        {/* Tamarindo & the Pura Vida lifestyle ---------------------------- */}
        <article className="bg-bone pb-24 pt-36 sm:pb-32 sm:pt-48">
          <Container width="wide">
            <header className="max-w-3xl">
              <Eyebrow>{t.eyebrow}</Eyebrow>
              <Headline as="h1" accent={3} className="mt-6 text-ink">
                {t.article.title}
              </Headline>
            </header>

            <div className="relative mt-14 aspect-[16/9] w-full overflow-hidden bg-limestone sm:aspect-[21/9]">
              <Image
                src={aerial.src}
                alt={t.article.images.aerialAlt}
                fill
                priority
                sizes="(max-width: 1600px) 100vw, 1600px"
                className="object-cover"
              />
            </div>

            <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-20">
              <div className="lg:col-span-7">
                <ArticleBody paragraphs={t.article.paragraphs} />
              </div>
              <div className="grid grid-cols-2 gap-4 self-start lg:sticky lg:top-32 lg:col-span-5 lg:grid-cols-1 lg:gap-6">
                <div className="relative aspect-[3/4] overflow-hidden bg-limestone lg:ml-16">
                  <Image
                    src={surfboards}
                    alt={t.article.images.surfboardsAlt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 30vw"
                    className="object-cover"
                  />
                </div>
                <div className="relative aspect-[3/4] overflow-hidden bg-limestone lg:-mt-24 lg:mr-24">
                  <Image
                    src={surfer}
                    alt={t.article.images.surferAlt}
                    fill
                    sizes="(max-width: 1024px) 50vw, 30vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </Container>
        </article>

        {/* A little about Guanacaste -------------------------------------- */}
        <article className="bg-sand py-24 sm:py-32">
          <Container width="wide">
            <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-20">
              <figure className="relative aspect-[4/3] overflow-hidden lg:sticky lg:top-32 lg:col-span-5">
                <Image
                  src={costaRicaMap}
                  alt={t.guanacaste.mapAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-contain mix-blend-multiply"
                />
              </figure>
              <div className="lg:col-span-7">
                <h2 className="font-rector text-[length:var(--text-headline)] font-normal leading-[1.08] text-ink text-balance">
                  {t.guanacaste.title}
                </h2>
                <div className="mt-10">
                  <ArticleBody paragraphs={t.guanacaste.paragraphs} />
                </div>
              </div>
            </div>
          </Container>
        </article>

        {/* Our Local Guide ------------------------------------------------ */}
        <section className="bg-bone py-24 sm:py-32" id="local-guide">
          <Container width="wide">
            <header className="mx-auto max-w-2xl text-center">
              <Eyebrow className="justify-center">{t.localGuide.eyebrow}</Eyebrow>
              <Headline accent={2} className="mt-6 text-ink">
                {t.localGuide.headline}
              </Headline>
              <Lead className="mx-auto mt-6">{t.localGuide.lead}</Lead>
            </header>
            <div className="mx-auto mt-16 grid max-w-5xl gap-px bg-ink/10 sm:grid-cols-2">
              {[t.localGuide.dining, t.localGuide.beaches].map((part) => (
                <div key={part.title} className="bg-bone p-10 text-center sm:p-14">
                  <h3 className="font-rector text-3xl text-ink">{part.title}</h3>
                  <p className="mt-4 font-sans text-sm font-light italic text-stone">
                    {part.note}
                  </p>
                </div>
              ))}
            </div>
          </Container>
        </section>

        {/* The beach — the home page's shoreline section. */}
        <Shoreline />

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
              <Eyebrow className="justify-center text-bone/60">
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
