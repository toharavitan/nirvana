"use client";

import Image, { type StaticImageData } from "next/image";

import { useScrollTo } from "@leadstrikes/motion-engine";

import { Container } from "@/components/ui/Container";
import { GuideFlipbook } from "@/components/ui/GuideFlipbook";
import { Headline, Lead } from "@/components/ui/Typography";
import { useGuideBookings } from "@/components/ui/useGuideBookings";
import { fill } from "@/i18n/config";
import { useContent } from "@/i18n/LocaleProvider";

import guachipelin from "@/assets/concierge/guachipelin.webp";
import laLeona from "@/assets/concierge/la-leona.webp";
import rincon from "@/assets/concierge/rincon.webp";
import scuba from "@/assets/concierge/scuba.webp";
import zipLine from "@/assets/concierge/zip-line.webp";
import atv from "@/assets/concierge/stock/atv.webp";
import boat from "@/assets/concierge/stock/boat.webp";
import buenaVista from "@/assets/concierge/stock/buena-vista.webp";
import estuary from "@/assets/concierge/stock/estuary.webp";
import golfCart from "@/assets/concierge/stock/golf-cart.webp";
import hero from "@/assets/concierge/stock/hero.webp";
import horseback from "@/assets/concierge/stock/horseback.webp";
import llanos from "@/assets/concierge/stock/llanos.webp";
import massage from "@/assets/concierge/stock/massage.webp";
import northernBeaches from "@/assets/concierge/stock/northern-beaches.webp";
import rioCeleste from "@/assets/concierge/stock/rio-celeste.webp";
import sloth from "@/assets/concierge/stock/sloth.webp";
import snorkeling from "@/assets/concierge/stock/snorkeling.webp";
import surfing from "@/assets/concierge/stock/surfing.webp";
import transportation from "@/assets/concierge/stock/transportation.webp";

/**
 * The first four show the tour itself: `guachipelin` is a photo the client
 * sent, the others come from their concierge book
 * (scripts/extract-book-photos.mjs). `scuba` is the client's pick too, but not
 * taken on the tour. The rest are licensed stock
 * (scripts/fetch-concierge-photos.mjs), so they carry no alt text claiming to
 * show the client's own tours.
 */
const PHOTOS: Record<string, { src: StaticImageData; position?: string }> = {
  rincon: { src: rincon },
  "la-leona": { src: laLeona },
  guachipelin: { src: guachipelin },
  "zip-line": { src: zipLine, position: "50% 25%" },
  transportation: { src: transportation, position: "50% 70%" },
  "golf-cart": { src: golfCart, position: "50% 78%" },
  "northern-beaches": { src: northernBeaches },
  surfing: { src: surfing },
  massage: { src: massage, position: "50% 45%" },
  estuary: { src: estuary, position: "85% 50%" },
  horseback: { src: horseback, position: "50% 75%" },
  atv: { src: atv },
  boat: { src: boat, position: "50% 60%" },
  snorkeling: { src: snorkeling },
  scuba: { src: scuba, position: "50% 62%" },
  "buena-vista": { src: buenaVista },
  "rio-celeste": { src: rioCeleste, position: "50% 60%" },
  sloth: { src: sloth },
  llanos: { src: llanos },
};

const BUTTON =
  "cursor-pointer border px-7 py-3.5 font-sans text-[0.7rem] uppercase tracking-[0.2em] transition-colors duration-300";
const OUTLINE_BUTTON = `${BUTTON} border-ink hover:bg-ink hover:text-bone`;

type Activity = { image: string; page: number; title: string; body: string; includes: string };

/** An activity's picture. Clicking it opens the concierge book on its page. */
function Photo({ activity, sizes, className }: { activity: Activity; sizes: string; className: string }) {
  const { guide, ui } = useContent();
  const bookings = useGuideBookings();
  const { src, position } = PHOTOS[activity.image];
  return (
    <GuideFlipbook
      book={guide}
      page={activity.page}
      bookings={bookings}
      aria-haspopup="dialog"
      aria-label={fill(ui.experiences.openInBook, { title: activity.title })}
      className={`relative block w-full cursor-pointer overflow-hidden outline-offset-4 ${className}`}
    >
      <Image
        src={src}
        alt=""
        fill
        sizes={sizes}
        style={{ objectPosition: position }}
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
      />
      <span className="absolute bottom-3 left-3 bg-bone px-4 py-2 font-sans text-[0.8rem] text-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-bone">
        {ui.experiences.viewAndBook}
      </span>
    </GuideFlipbook>
  );
}

function Details({ activity, large = false }: { activity: Activity; large?: boolean }) {
  return (
    <>
      <h3
        className={`font-rector leading-tight text-balance ${large ? "text-3xl lg:text-4xl" : "text-[1.4rem]"}`}
      >
        {activity.title}
      </h3>
      <p
        className={`mt-2.5 max-w-xl font-sans font-light leading-relaxed text-pretty opacity-80 ${large ? "text-base" : "text-[0.9rem]"}`}
      >
        {activity.body}
      </p>
      {activity.includes ? (
        <p className="mt-2.5 max-w-xl font-sans text-[0.78rem] leading-relaxed text-pretty opacity-70">
          {activity.includes}
        </p>
      ) : null}
    </>
  );
}

function Card({ activity, sizes }: { activity: Activity; sizes: string }) {
  return (
    <li className="group">
      <Photo activity={activity} sizes={sizes} className="mb-4 aspect-[4/3]" />
      <Details activity={activity} />
    </li>
  );
}

/**
 * The concierge page: a full-screen arrival, then what to do in four chapters,
 * each led by one large picture with the rest as cards, and the invitation to
 * write. Every picture opens the concierge book on its page, to book there. No prices, at the client's request.
 */
export function Experiences() {
  const { experiences: t, guide, site, ui } = useContent();
  const scrollTo = useScrollTo();
  const bookings = useGuideBookings();

  const waHref = `https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
    ui.experiences.whatsappMessage,
  )}`;

  const byImage = new Map<string, Activity>(t.activities.map((a) => [a.image, a]));
  const pick = (image: string) => byImage.get(image)!;
  const [water, land, dayTrips, villa] = t.chapters;

  return (
    <div className="bg-bone text-ink">
      <section className="relative flex min-h-[100svh] items-end bg-ink text-bone">
        <Image src={hero} alt="" fill priority sizes="100vw" className="object-cover object-[50%_70%]" />
        <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-ink/35" />
        <Container
          width="wide"
          className="relative pb-10 pt-32 animate-in fade-in slide-in-from-bottom-4 duration-1000 motion-reduce:animate-none"
        >
          <h1 className="max-w-3xl font-rector text-[clamp(2.5rem,5.5vw,5rem)] leading-[1.02] text-balance">
            {t.headline}
          </h1>
          <p className="mt-5 max-w-2xl font-sans text-[length:var(--text-lead)] font-light leading-[1.7] text-pretty text-bone/90">
            {t.intro}
          </p>
          <GuideFlipbook
            book={guide}
            bookings={bookings}
            className={`mt-7 ${BUTTON} border-bone bg-bone text-ink hover:bg-transparent hover:text-bone`}
          >
            {t.openBook}
          </GuideFlipbook>
          <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-1 border-t border-bone/30 pr-16 pt-4 sm:pr-0">
            {t.chapters.map((chapter) => (
              <li key={chapter.id}>
                <a
                  href={`#${chapter.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(`#${chapter.id}`);
                  }}
                  className="inline-block py-2.5 font-sans text-sm underline-offset-8 hover:underline"
                >
                  {chapter.title}
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* `story` is the id SiteNav watches to turn its bar solid. */}
      <div id="story">
        <section id={water.id} className="scroll-mt-20 py-14 sm:py-20">
          <Container width="wide">
            <Headline>{water.title}</Headline>
            <div className="group mt-7 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
              <Photo
                activity={pick(water.lead)}
                sizes="(max-width: 1024px) 100vw, 62rem"
                className="aspect-[4/3] sm:aspect-[16/9] lg:col-span-8"
              />
              <div className="lg:col-span-4">
                <Details activity={pick(water.lead)} large />
              </div>
            </div>
            <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 xl:grid-cols-4">
              {water.items.map((image) => (
                <Card key={image} activity={pick(image)} sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 23rem" />
              ))}
            </ul>
          </Container>
        </section>

        <section id={land.id} className="scroll-mt-20 bg-sand py-14 sm:py-20">
          <Container width="wide">
            <Headline>{land.title}</Headline>
            <div className="group mt-7 grid gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
              <Photo
                activity={pick(land.lead)}
                sizes="(max-width: 1024px) 100vw, 62rem"
                className="aspect-[4/3] sm:aspect-[16/9] lg:order-2 lg:col-span-8"
              />
              <div className="lg:col-span-4">
                <Details activity={pick(land.lead)} large />
              </div>
            </div>
            <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
              {land.items.map((image) => (
                <Card key={image} activity={pick(image)} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 31rem" />
              ))}
            </ul>
          </Container>
        </section>

        {/* The lead picture is tall here, and stays beside the cards. */}
        <section id={dayTrips.id} className="scroll-mt-20 bg-ink py-14 text-bone sm:py-20">
          <Container width="wide">
            <Headline>{dayTrips.title}</Headline>
            <div className="mt-7 grid gap-12 lg:grid-cols-12 lg:gap-10">
              <div className="group self-start lg:sticky lg:top-28 lg:col-span-5">
                <Photo
                  activity={pick(dayTrips.lead)}
                  sizes="(max-width: 1024px) 100vw, 38rem"
                  className="mb-5 aspect-[4/5] lg:aspect-auto lg:h-[calc(100svh-22rem)] lg:min-h-80"
                />
                <Details activity={pick(dayTrips.lead)} large />
              </div>
              <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:col-span-7">
                {dayTrips.items.map((image) => (
                  <Card key={image} activity={pick(image)} sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 27rem" />
                ))}
              </ul>
            </div>
          </Container>
        </section>

        <section id={villa.id} className="scroll-mt-20 py-14 sm:py-20">
          <Container width="wide">
            <Headline>{villa.title}</Headline>
            <ul className="mt-7 grid gap-x-6 gap-y-10 md:grid-cols-3">
              {villa.items.map((image) => (
                <Card key={image} activity={pick(image)} sizes="(max-width: 768px) 100vw, 31rem" />
              ))}
            </ul>
          </Container>
        </section>
      </div>

      <section className="bg-sand py-14 text-center sm:py-20">
        <Container>
          <Headline>{t.contact.headline}</Headline>
          <Lead className="mx-auto mt-4 max-w-xl">{t.contact.body}</Lead>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`${BUTTON} border-ink bg-ink text-bone hover:bg-transparent hover:text-ink`}
            >
              {t.contact.whatsapp}
            </a>
            <a href={`mailto:${site.contact.email}`} className={OUTLINE_BUTTON}>
              {t.contact.email}
            </a>
          </div>
        </Container>
      </section>
    </div>
  );
}
