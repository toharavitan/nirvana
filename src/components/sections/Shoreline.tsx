"use client";

import Image from "next/image";
import { useRef } from "react";

import { reveal, useGSAPAnimation } from "@leadstrikes/motion-engine";

import { Container } from "@/components/ui/Container";
import { useContent } from "@/i18n/LocaleProvider";

import tamarindoShore from "@/assets/darcy-calvin-AHhpyT3fFkU-unsplash.jpg";
import orchid from "@/assets/decor/orchid.png";

/** A strip of paper tape: see-through cream with torn, zig-zag ends. */
function Tape({ className }: { className: string }) {
  return (
    <span
      aria-hidden
      className={`absolute z-10 h-7 w-24 drop-shadow-[0_1px_2px_rgba(17,17,17,0.18)] sm:h-9 sm:w-36 ${className}`}
    >
      <span className="tape block h-full w-full" />
    </span>
  );
}

/** The sun-over-waves drawing from the Nirvana logo, as a background line. */
function LogoLines({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 400 180" fill="none" stroke="currentColor" aria-hidden className={className}>
      <circle cx="330" cy="44" r="40" />
      <circle cx="321" cy="53" r="26" />
      <path d="M0 112c70-12 120 6 200 2s130-10 200-2M0 128c60-16 130 12 210 4s130 6 190-6M0 144c80 8 130-14 200-4s140 12 200-2M0 160c70 6 150-22 220-8s120-6 180 4M0 174c90-4 140 6 210-8s130 4 190 6" />
    </svg>
  );
}

/**
 * The shoreline photograph, as a print taped into a scrapbook: a white border,
 * a slight tilt, tape across the corners, an orchid tucked behind it.
 */
export function Shoreline() {
  const scope = useRef<HTMLDivElement>(null);
  const { shoreline } = useContent();

  useGSAPAnimation(() => {
    reveal(".shore-print", { scroll: true });
  }, { scope });

  return (
    <section ref={scope} className="relative overflow-hidden bg-sand py-14 sm:py-16" id="shoreline">
      <LogoLines className="pointer-events-none absolute -right-10 top-6 w-72 text-ink/20 sm:w-[30rem]" />
      <LogoLines className="pointer-events-none absolute -left-24 bottom-4 hidden w-[26rem] -scale-x-100 text-ink/15 sm:block" />

      <Container>
        <div className="shore-print relative mx-auto max-w-[min(48rem,calc((100svh-15rem)*1.6))]" data-reveal>
          <Image
            src={orchid}
            alt=""
            aria-hidden
            sizes="14rem"
            className="absolute -bottom-10 -left-6 w-28 -rotate-12 sm:-bottom-14 sm:-left-24 sm:w-56"
          />
          <figure className="relative -rotate-[1.5deg] bg-bone p-2.5 shadow-[0_24px_50px_-20px_rgba(17,17,17,0.45)] sm:p-4">
            <Tape className="-left-9 -top-2 -rotate-[38deg] sm:-left-14 sm:-top-1" />
            <Tape className="-right-9 -top-2 rotate-[38deg] sm:-right-14 sm:-top-1" />
            <Tape className="-bottom-2 -left-9 rotate-[38deg] sm:-bottom-1 sm:-left-14" />
            <Tape className="-bottom-2 -right-9 -rotate-[38deg] sm:-bottom-1 sm:-right-14" />
            <Image
              src={tamarindoShore}
              alt={shoreline.imageAlt}
              sizes="(max-width: 768px) 100vw, 48rem"
              className="h-auto w-full"
            />
          </figure>
        </div>
      </Container>
    </section>
  );
}
