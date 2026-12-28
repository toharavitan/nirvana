"use client";

import Image from "next/image";
import { useRef } from "react";

import { STAGGER, reveal, textReveal, useGSAPAnimation } from "@leadstrikes/motion-engine";

import { Container } from "@/components/ui/Container";
import { Headline, Lead } from "@/components/ui/Typography";
import { image } from "@/content/media";
import { useContent } from "@/i18n/LocaleProvider";

/**
 * The client's welcome, exactly one screen tall on laptops and up: large
 * title and text on one side, the photograph with its round inset on the
 * other, all visible at once below the nav bar. Type and picture scale with
 * the window's height as well as its width, so short windows fit too.
 * Phones stack it, compact enough to stay within about one screen.
 */
export function Essence() {
  const scope = useRef<HTMLDivElement>(null);
  const { essence } = useContent();
  const walkway = image("palm-walkway");
  const porthole = image("entrance-sign");

  useGSAPAnimation(() => {
    const cleanup = textReveal(".essence-headline", { split: "lines", scroll: true });
    reveal(".essence-body", { stagger: STAGGER.base, scroll: true });
    reveal(".essence-signoff", { scroll: true });
    return cleanup;
  }, { scope });

  return (
    <section
      ref={scope}
      className="relative overflow-clip bg-bone py-10 lg:h-[100svh] lg:min-h-[34rem] lg:pb-10 lg:pt-[6.75rem] lg:[--text-headline:clamp(2.5rem,min(5vw,9svh),5rem)] lg:[--text-lead:clamp(0.92rem,min(1.35vw,2.25svh),1.3rem)]"
      id="story"
    >
      <Container width="wide" className="h-full">
        <div className="grid h-full gap-7 lg:grid-cols-2 lg:gap-20">
          <div className="lg:self-center">
            <Headline className="essence-headline text-ink">{essence.headline}</Headline>

            <div className="mt-5 space-y-4 lg:mt-[3.5svh] lg:space-y-[2.5svh]">
              {essence.body.map((paragraph) => (
                <Lead key={paragraph.slice(0, 24)} className="essence-body" data-reveal>
                  {paragraph}
                </Lead>
              ))}
            </div>

            <p className="essence-signoff mt-5 font-rector text-lg text-ink lg:mt-[3.5svh] lg:text-2xl" data-reveal>
              {essence.signoff.split(/(Pura Vida)/).map((part) =>
                part === "Pura Vida" ? (
                  // The script runs small for its size, so it is set larger.
                  <span key={part} className="whitespace-nowrap font-script text-[1.45em] leading-none">
                    {part}
                  </span>
                ) : (
                  part
                ),
              )}
            </p>
          </div>

          <div className="relative aspect-[2/1] lg:aspect-auto lg:h-full">
            <div className="absolute inset-0 overflow-hidden bg-limestone">
              <Image
                src={walkway.src}
                alt={walkway.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* The architecture's round window, borrowed as an inset. */}
            <div className="absolute -bottom-4 -left-10 hidden size-[min(14rem,24svh)] overflow-hidden rounded-full ring-8 ring-bone lg:block">
              <Image
                src={porthole.src}
                alt={porthole.alt}
                fill
                sizes="14rem"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
