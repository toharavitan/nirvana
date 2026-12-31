"use client";

import {
  Accessibility, AirVent, Bath, Bed, BedDouble, BedSingle, Blinds, Car, Clock, CookingPot, Dices, Droplets,
  Fan, Flame, GlassWater, Layers, MapPin, ScrollText, ShowerHead, SoapDispenserDroplet, Sofa, Tv, Users,
  Utensils, WashingMachine, WavesLadder, Wifi, type LucideIcon,
} from "lucide-react";
import NextImage from "next/image";
import Link from "next/link";
import { useCallback, useId, useRef, useState, type ReactNode } from "react";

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
import { fill, localePath } from "@/i18n/config";
import { useContent, useLocale } from "@/i18n/LocaleProvider";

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
 * Every villa on one page, as alternating rows: copy on one side, a wide
 * photo carrier on the other, swapping sides each row so the page reads as a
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

/*
 * Icons, matched by position to the lists in `villasPage` (content/site.ts;
 * the Spanish lists keep the same order). Reorder a list there and its icons
 * here together.
 */
const FACT_ICONS = [Users, BedDouble, Bath, WavesLadder];
const KNOW_ICONS = [Clock, Car, MapPin, ScrollText];
const AMENITY_ICONS = [
  Users, // guests
  BedDouble, // master room
  Bed, // mini master
  BedSingle, // middle room
  SoapDispenserDroplet, // bath products
  Layers, // linens and towels
  Droplets, // bath and pool towels
  AirVent, // AC
  Fan, // ceiling fans
  Wifi,
  Blinds, // blackout curtains
  CookingPot, // kitchen
  Utensils, // dining table
  GlassWater, // filtered water
  Sofa, // living room
  Tv,
  Dices, // board games
  WavesLadder, // private pool
  ShowerHead, // outdoor shower
  Flame, // BBQ
  WashingMachine,
  Accessibility, // wheelchair access
];

/** Thin line icon; decorative, since the words beside it say the same. */
function Icon({ icon: Glyph, className = "" }: { icon?: LucideIcon; className?: string }) {
  return Glyph ? (
    <Glyph aria-hidden strokeWidth={1.25} className={`size-[1.15rem] shrink-0 text-ink ${className}`} />
  ) : null;
}

type PanelName = "know" | "amenities";

const TOGGLE =
  "inline-flex cursor-pointer items-center gap-2 border-b border-ink/30 pb-1 font-sans text-[0.68rem] uppercase tracking-[0.2em] text-ink transition-colors hover:border-ink";

function VillaRow({ villa, flipped }: { villa: ShowcaseVilla; flipped: boolean }) {
  const { site, villasPage: t } = useContent();
  const locale = useLocale();
  const [open, setOpen] = useState<Record<PanelName, boolean>>({ know: false, amenities: false });
  const id = useId();
  const panels = useRef<Record<PanelName, HTMLDivElement | null>>({ know: null, amenities: null });

  // Almendro has stairs, so it makes no promise of step-free access.
  const stepFree = villa.collection !== "almendro";
  const amenities = stepFree ? [...t.amenities, t.accessibility.amenity] : t.amenities;

  const toggle = (name: PanelName) => {
    const panel = panels.current[name];
    if (!panel) return;
    // One panel at a time, so the column stays short and tidy.
    const other: PanelName = name === "know" ? "amenities" : "know";
    const otherPanel = panels.current[other];
    if (open[other] && otherPanel) slide(otherPanel, false);
    slide(panel, !open[name]);
    setOpen({ know: false, amenities: false, [name]: !open[name] });
  };

  const button = (name: PanelName, label: string) => (
    <button
      type="button"
      onClick={() => toggle(name)}
      aria-expanded={open[name]}
      aria-controls={`${id}-${name}`}
      className={TOGGLE}
    >
      {label}
      <span
        aria-hidden
        className={`inline-block transition-transform duration-500 ease-out ${open[name] ? "rotate-45" : ""}`}
      >
        +
      </span>
    </button>
  );

  // Starts collapsed from the server (height 0) so nothing jumps on load;
  // inert while closed so it's skipped by keyboard and screen readers.
  const panel = (name: PanelName, children: ReactNode) => (
    <div
      ref={(el) => {
        panels.current[name] = el;
      }}
      id={`${id}-${name}`}
      aria-hidden={!open[name]}
      inert={!open[name]}
      className="h-0 overflow-hidden"
    >
      {children}
    </div>
  );

  return (
    <li
      id={villa.slug}
      className="villa-row grid scroll-mt-28 items-center gap-10 lg:grid-cols-12 lg:gap-x-16"
    >
      {/* On desktop the copy is centred in its column, between the page edge and
          the photo; on phones and tablets it stays left-aligned. */}
      <div className={`lg:col-span-5 ${flipped ? "lg:order-2" : ""}`}>
        <p className="flex items-center gap-3 font-sans text-[0.68rem] uppercase tracking-[0.24em] text-stone lg:justify-center">
          {villa.number ? (
            <>
              <span className="text-ink">#{villa.number}</span>
              <span aria-hidden className="h-px w-12 bg-current opacity-40" />
            </>
          ) : null}
          {t.rowEyebrow[villa.collection]}
        </p>
        <h2 className="mt-5 font-rector text-5xl leading-none text-ink sm:text-6xl lg:text-center">
          {villa.name}
        </h2>
        <ul className="mt-6 grid w-fit grid-cols-2 gap-x-10 gap-y-3 font-sans text-sm font-light text-clay lg:mx-auto">
          {fill(t.facts, { guests: villa.guests })
            .split(" · ")
            .map((fact, i) => (
              <li key={fact} className="flex items-center gap-2.5">
                <Icon icon={FACT_ICONS[i]} />
                {fact}
              </li>
            ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 lg:justify-center">
          {button("know", t.thingsToKnow)}
          {button("amenities", t.viewAmenities)}
        </div>

        {panel(
          "know",
          <div className="max-w-lg pt-6 lg:mx-auto">
            <dl className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
              {t.know.map((group, i) => (
                <div key={group.title} data-item className="invisible border-t hairline pt-3">
                  <dt className="flex items-center gap-2.5 font-rector text-lg text-ink">
                    <Icon icon={KNOW_ICONS[i]} />
                    {group.title}
                  </dt>
                  {group.lines.map((line) => (
                    <dd key={line} className="mt-1.5 font-sans text-sm font-light text-clay">
                      {line}
                    </dd>
                  ))}
                </div>
              ))}
            </dl>
            <Link
              href={localePath(locale, "/terms")}
              data-item
              className="invisible mt-6 inline-block font-sans text-sm text-ink underline underline-offset-4"
            >
              {t.allRules}
            </Link>
          </div>,
        )}

        {panel(
          "amenities",
          <div className="max-w-lg pt-6 lg:mx-auto">
            <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {amenities.map((item, i) => (
                <li
                  key={item}
                  data-item
                  className="invisible flex items-start gap-3 border-t hairline pt-3 font-sans text-sm font-light text-clay"
                >
                  <Icon icon={AMENITY_ICONS[i]} className="mt-px" />
                  <span>{fill(item, { guests: villa.guests })}</span>
                </li>
              ))}
            </ul>
            {stepFree ? (
              <div data-item className="invisible mt-6 border-t hairline pt-5">
                <h3 className="font-rector text-lg text-ink">{t.accessibility.title}</h3>
                <p className="mt-1.5 font-sans text-sm font-light leading-relaxed text-clay text-pretty">
                  {t.accessibility.body}
                </p>
              </div>
            ) : null}
          </div>,
        )}

        <div className="mt-10 lg:text-center">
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

      <div className={`lg:col-span-7 ${flipped ? "lg:order-1" : ""}`}>
        <PhotoCarrier name={villa.name} photos={villa.photos} />
      </div>
    </li>
  );
}

/**
 * Slides a panel open or shut: it grows to its natural height while its items
 * rise in one after another, and closes quicker than it opens. The page below
 * moves with it, so once it settles the scroll triggers and Lenis re-measure.
 */
function slide(panel: HTMLElement, open: boolean) {
  const items = panel.querySelectorAll("[data-item]");
  const settle = () => {
    refreshScrollTriggers();
    getLenis()?.resize();
  };
  gsap.killTweensOf([panel, ...items]);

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
        stagger: STAGGER.tight / 2,
        delay: 0.08,
      },
    );
  } else {
    gsap.to(items, { autoAlpha: 0, duration: DURATION.fast * 0.6, ease: EASING.soft });
    gsap.to(panel, {
      height: 0,
      duration: DURATION.fast * 1.5,
      ease: EASING.smooth,
      delay: 0.1,
      onComplete: settle,
    });
  }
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
      className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-limestone shadow-[0_18px_50px_-20px_rgba(17,17,17,0.35)] sm:aspect-[3/2] lg:max-h-[calc(100svh-11.5rem)] outline-none focus-visible:ring-2 focus-visible:ring-teak"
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
              sizes="(max-width: 1024px) 100vw, 58vw"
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
