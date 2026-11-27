"use client";

import NextImage from "next/image";
import { useCallback, useId, useRef, useState } from "react";

import {
  DURATION,
  EASING,
  STAGGER,
  batchReveal,
  getLenis,
  gsap,
  prefersReducedMotion,
  refreshScrollTriggers,
  useGSAPAnimation,
} from "@leadstrikes/motion-engine";

import { Container } from "@/components/ui/Container";
import type { SiteImage } from "@/content/media";
import { fill } from "@/i18n/config";
import { useContent } from "@/i18n/LocaleProvider";

export type ShowcaseVilla = {
  slug: string;
  name: string;
  /** Plain number ("1"), or "" for a villa known by name (Almendro). */
  number: string;
  collection: "nirvana" | "almendro";
  guests: number;
  photos: SiteImage[];
};

/**
 * Every villa on one page, as alternating rows: copy on one side, a photo
 * carrier on the other, swapping sides each row so the page reads as a
 * zig-zag rather than a stack. Each row carries its slug as an id, so the
 * nav's per-villa links (and the old /villas/<slug> URLs, which redirect
 * here) land on the right villa.
 */
export function VillaShowcase({ villas }: { villas: ShowcaseVilla[] }) {
  const scope = useRef<HTMLDivElement>(null);

  useGSAPAnimation(() => {
    batchReveal(".villa-row", { stagger: STAGGER.tight });
  }, { scope });

  return (
    <section ref={scope} className="bg-bone pb-28 sm:pb-40">
      <Container width="wide">
        <ol className="flex flex-col gap-24 sm:gap-32 lg:gap-40">
          {villas.map((villa, i) => (
            <VillaRow key={villa.slug} villa={villa} flipped={i % 2 === 1} />
          ))}
        </ol>
      </Container>
    </section>
  );
}

function VillaRow({ villa, flipped }: { villa: ShowcaseVilla; flipped: boolean }) {
  const { site, villasPage: t } = useContent();
  const [amenitiesOpen, setAmenitiesOpen] = useState(false);
  const amenitiesId = useId();
  const panelRef = useRef<HTMLDivElement>(null);

  // The amenities slide open rather than snapping: the panel grows to its
  // natural height while the items rise in one after another, and closes
  // quicker than it opens. The page below moves with it, so once it settles
  // the scroll triggers and Lenis re-measure the new page height.
  const toggleAmenities = () => {
    const panel = panelRef.current;
    if (!panel) return;
    const open = !amenitiesOpen;
    setAmenitiesOpen(open);

    const items = panel.querySelectorAll("li");
    const settle = () => {
      refreshScrollTriggers();
      getLenis()?.resize();
    };
    gsap.killTweensOf([panel, items]);

    if (prefersReducedMotion()) {
      gsap.set(panel, { height: open ? "auto" : 0 });
      gsap.set(items, { autoAlpha: open ? 1 : 0, y: 0 });
      settle();
      return;
    }

    if (open) {
      gsap.to(panel, {
        height: "auto",
        duration: DURATION.base,
        ease: EASING.premium,
        onComplete: settle,
      });
      gsap.fromTo(
        items,
        { autoAlpha: 0, y: 12 },
        {
          autoAlpha: 1,
          y: 0,
          duration: DURATION.base,
          ease: EASING.premium,
          stagger: STAGGER.tight,
          delay: 0.08,
        },
      );
    } else {
      gsap.to(items, {
        autoAlpha: 0,
        y: 6,
        duration: DURATION.fast * 0.6,
        ease: EASING.soft,
        stagger: { each: STAGGER.tight / 2, from: "end" },
      });
      gsap.to(panel, {
        height: 0,
        duration: DURATION.fast * 1.5,
        ease: EASING.smooth,
        delay: 0.1,
        onComplete: settle,
      });
    }
  };

  return (
    <li
      id={villa.slug}
      className="villa-row grid scroll-mt-28 items-center gap-10 lg:grid-cols-12 lg:gap-x-10"
    >
      <div
        className={`lg:col-span-5 ${flipped ? "lg:order-2 lg:col-start-8" : ""}`}
      >
        <p className="flex items-center gap-3 font-sans text-[0.68rem] uppercase tracking-[0.24em] text-stone">
          {villa.number ? (
            <>
              <span className="text-teak">#{villa.number}</span>
              <span aria-hidden className="h-px w-12 bg-current opacity-40" />
            </>
          ) : null}
          {t.rowEyebrow[villa.collection]}
        </p>
        <h2 className="mt-5 font-display text-5xl font-light leading-none text-ink sm:text-6xl">
          {villa.name}
        </h2>
        <p className="mt-7 max-w-md font-sans text-base font-light leading-relaxed text-ink/70 text-pretty">
          {t.blurb}
        </p>
        <p className="mt-5 font-sans text-[0.68rem] uppercase tracking-[0.2em] text-clay">
          {fill(t.facts, { guests: villa.guests })}
        </p>

        <button
          type="button"
          onClick={toggleAmenities}
          aria-expanded={amenitiesOpen}
          aria-controls={amenitiesId}
          className="mt-8 inline-flex cursor-pointer items-center gap-2 border-b border-ink/30 pb-1 font-sans text-[0.68rem] uppercase tracking-[0.24em] text-ink transition-colors hover:border-teak hover:text-teak"
        >
          {t.viewAmenities}
          <span
            aria-hidden
            className={`inline-block transition-transform duration-500 ease-out ${amenitiesOpen ? "rotate-45" : ""}`}
          >
            +
          </span>
        </button>

        {/* Starts collapsed from the server (height 0) so nothing jumps on load;
            inert while closed so it's skipped by keyboard and screen readers. */}
        <div
          ref={panelRef}
          id={amenitiesId}
          aria-hidden={!amenitiesOpen}
          inert={!amenitiesOpen}
          className="h-0 overflow-hidden"
        >
          <ul className="grid max-w-lg grid-cols-1 gap-x-8 gap-y-3 pt-6 sm:grid-cols-2">
            {t.amenities.map((item) => (
              <li
                key={item}
                className="invisible border-t hairline pt-3 font-sans text-sm font-light text-ink/75"
              >
                {fill(item, { guests: villa.guests })}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10">
          {/* Booking goes through Airbnb while the reservation page is off. */}
          <a
            href={site.contact.airbnb}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 border border-ink px-8 py-4 font-sans text-[0.7rem] uppercase tracking-[0.24em] text-ink transition-colors duration-300 hover:bg-ink hover:text-bone"
          >
            {t.stayHere}
            <span aria-hidden>→</span>
          </a>
        </div>
      </div>

      <div className={`lg:col-span-6 ${flipped ? "lg:order-1 lg:col-start-1 lg:row-start-1" : "lg:col-start-7"}`}>
        <PhotoCarrier name={villa.name} photos={villa.photos} />
      </div>
    </li>
  );
}

/**
 * One photo at a time, swapped with the arrows (or a swipe, or the arrow
 * keys once focused). Only the current photo and its two neighbours are
 * mounted, so the next swap is already loaded without fetching all ~40.
 */
function PhotoCarrier({ name, photos }: { name: string; photos: SiteImage[] }) {
  const t = useContent().villasPage;
  const [index, setIndex] = useState(0);
  const touchStart = useRef<number | null>(null);
  const count = photos.length;

  const go = useCallback(
    (step: number) => setIndex((i) => (i + step + count) % count),
    [count],
  );

  if (count === 0) return null;

  const mounted = new Set([index, (index + 1) % count, (index - 1 + count) % count]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={fill(t.photosLabel, { name })}
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
      onTouchStart={(e) => {
        touchStart.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStart.current === null) return;
        const dx = e.changedTouches[0].clientX - touchStart.current;
        if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        touchStart.current = null;
      }}
      className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-limestone shadow-[0_18px_50px_-20px_rgba(20,25,26,0.35)] outline-none focus-visible:ring-2 focus-visible:ring-teak"
    >
      {photos.map((photo, i) => {
        if (!mounted.has(i)) return null;
        // Portrait shots would lose their top and bottom to a landscape
        // frame, so they're shown whole, over a blurred copy of themselves
        // that fills the rest of the frame.
        const portrait = photo.height > photo.width;
        return (
          <div
            key={photo.src}
            aria-hidden={i !== index}
            className={`absolute inset-0 transition-opacity duration-500 ease-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          >
            {portrait ? (
              <NextImage
                src={photo.src}
                alt=""
                aria-hidden
                fill
                sizes="(max-width: 1024px) 50vw, 30vw"
                className="scale-110 object-cover opacity-70 blur-2xl"
              />
            ) : null}
            <NextImage
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority={i === 0 && name.endsWith("01")}
              className={portrait ? "object-contain" : "object-cover"}
            />
          </div>
        );
      })}

      <p
        aria-live="polite"
        className="absolute bottom-4 left-4 rounded-full bg-ink/45 px-3 py-1.5 font-sans text-[0.65rem] tracking-[0.18em] text-bone backdrop-blur-sm"
      >
        {index + 1} / {count}
      </p>

      {count > 1 ? (
        <div className="absolute bottom-4 right-4 flex overflow-hidden rounded-full border border-bone/40 bg-ink/45 backdrop-blur-sm">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={fill(t.previousPhoto, { name })}
            className="flex size-11 cursor-pointer items-center justify-center text-bone transition-colors hover:bg-bone hover:text-ink"
          >
            <Chevron direction="left" />
          </button>
          <span aria-hidden className="my-2.5 w-px bg-bone/40" />
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={fill(t.nextPhoto, { name })}
            className="flex size-11 cursor-pointer items-center justify-center text-bone transition-colors hover:bg-bone hover:text-ink"
          >
            <Chevron direction="right" />
          </button>
        </div>
      ) : null}
    </div>
  );
}

function Chevron({ direction }: { direction: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-4">
      <path
        d={direction === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"}
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}
