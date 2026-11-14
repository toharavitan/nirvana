"use client";

import NextImage from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";

import {
  DURATION,
  STAGGER,
  fadeIn,
  gsap,
  prefersReducedMotion,
  useGSAPAnimation,
} from "@leadstrikes/motion-engine";

import { image, type ImageKey } from "@/content/media";
import { localePath } from "@/i18n/config";
import { useContent, useLocale } from "@/i18n/LocaleProvider";

/**
 * In the order they play: arriving over the town to the sea, then the villas
 * by day, a bedroom opening onto its pool, and the pool at dusk to close the
 * loop.
 */
const SLIDES: ImageKey[] = [
  "aerial-tamarindo",
  "pool-villa-day",
  "pool-palapa",
  "bedroom-poolside",
  "pool-dusk",
];

/** Seconds each photo holds before the next fades in, and the fade itself. */
const HOLD = 6;
const FADE = 1.8;

/**
 * The home page's opening: a full-screen photograph that slowly pushes in
 * (the Ken Burns effect) and cross-fades to the next, over a short line and a
 * way into the villas.
 *
 * Each photo's zoom runs across its whole time on screen — hold plus both
 * fades — so it is still moving while it fades out, and alternate photos
 * drift opposite ways so the sequence never feels like the same move twice.
 * Driven by GSAP through the motion engine; under reduced motion it shows the
 * first photo, still.
 */
export function HeroSlideshow() {
  const scope = useRef<HTMLElement>(null);
  const locale = useLocale();
  const { hero } = useContent();
  const [active, setActive] = useState(0);

  useGSAPAnimation(() => {
    fadeIn(".hero-meta", {
      duration: DURATION.slow,
      delay: 0.5,
      stagger: STAGGER.base,
    });

    if (prefersReducedMotion()) return;

    const slides = gsap.utils.toArray<HTMLElement>(".hero-slide");
    const photos = slides.map((slide) => slide.querySelector(".hero-photo"));

    const kenBurns = (n: number) =>
      gsap.fromTo(
        photos[n],
        { scale: 1.02, xPercent: 0, yPercent: 0 },
        {
          scale: 1.16,
          xPercent: n % 2 ? -2 : 2,
          yPercent: n % 3 ? -1.5 : 1,
          duration: HOLD + FADE * 2,
          ease: "none",
        },
      );

    let current = 0;
    kenBurns(0);

    const advance = () => {
      const next = (current + 1) % slides.length;
      kenBurns(next);
      // The incoming photo fades in above the outgoing one.
      gsap.set(slides[next], { zIndex: 2 });
      gsap.set(slides[current], { zIndex: 1 });
      gsap.fromTo(
        slides[next],
        { autoAlpha: 0 },
        { autoAlpha: 1, duration: FADE, ease: "power1.inOut" },
      );
      gsap.to(slides[current], {
        autoAlpha: 0,
        duration: FADE,
        delay: FADE * 0.6,
        ease: "power1.inOut",
      });
      current = next;
      setActive(next);
      timer.restart(true);
    };

    const timer = gsap.delayedCall(HOLD, advance);

    // Tweens started from the timer live outside the hook's own cleanup, so
    // stop the loop and its tweens explicitly when the page is left.
    return () => {
      timer.kill();
      gsap.killTweensOf([...slides, ...photos]);
    };
  }, { scope });

  return (
    <section
      ref={scope}
      className="relative isolate h-[100svh] min-h-[560px] overflow-hidden bg-ink text-bone"
    >
      {SLIDES.map((key, i) => {
        const photo = image(key);
        return (
          <div
            key={key}
            className={`hero-slide absolute inset-0 overflow-hidden ${i === 0 ? "" : "invisible opacity-0"}`}
          >
            <NextImage
              src={photo.src}
              alt={photo.alt}
              fill
              priority={i === 0}
              sizes="100vw"
              className="hero-photo object-cover will-change-transform"
            />
          </div>
        );
      })}

      {/* Shade for the type: darker at the bottom where the copy sits, and a
          light veil under the bar at the top. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 bg-[linear-gradient(to_bottom,rgba(20,25,26,0.45),rgba(20,25,26,0.05)_30%,rgba(20,25,26,0.15)_55%,rgba(20,25,26,0.7))]"
      />

      <div className="absolute inset-0 z-20 flex flex-col items-center justify-end px-6 pb-28 text-center sm:pb-32">
        <p
          className="hero-meta font-sans text-[0.7rem] font-medium uppercase tracking-[0.34em] text-bone/85"
          data-reveal
        >
          {hero.eyebrow}
        </p>
        <p
          className="hero-meta mt-6 max-w-3xl font-rector text-4xl font-normal leading-[1.1] text-bone text-balance sm:text-5xl lg:text-6xl"
          data-reveal
        >
          {hero.subtitle}
        </p>
        <Link
          href={localePath(locale, "/villas")}
          className="hero-meta mt-10 border border-bone/50 px-8 py-3.5 font-sans text-[0.68rem] uppercase tracking-[0.28em] text-bone transition-all duration-300 hover:border-bone hover:bg-bone hover:text-ink"
          data-reveal
        >
          {hero.cta}
        </Link>
      </div>

      {/* Which photo is showing — thin marks, bottom centre. */}
      <div
        aria-hidden
        className="hero-meta absolute bottom-10 left-1/2 z-20 flex -translate-x-1/2 gap-2"
        data-reveal
      >
        {SLIDES.map((key, i) => (
          <span
            key={key}
            className={`h-px w-8 transition-colors duration-700 ${i === active ? "bg-bone" : "bg-bone/30"}`}
          />
        ))}
      </div>

      <span className="hero-meta absolute bottom-9 right-8 z-20 hidden font-sans text-[0.6rem] tracking-[0.3em] text-bone/50 sm:block">
        {hero.coordinates}
      </span>
    </section>
  );
}
