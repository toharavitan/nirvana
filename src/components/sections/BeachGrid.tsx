"use client";

import Image, { type StaticImageData } from "next/image";
import { useEffect, useRef, useState } from "react";

import { Container } from "@/components/ui/Container";
import { Headline } from "@/components/ui/Typography";
import { Rich } from "@/components/ui/Rich";
import { fill } from "@/i18n/config";
import { useContent } from "@/i18n/LocaleProvider";

import conchal from "@/assets/beaches/conchal.webp";
import grande from "@/assets/beaches/grande.webp";
import langosta from "@/assets/beaches/langosta.webp";
import minas from "@/assets/beaches/minas.webp";
import snorkeling from "@/assets/concierge/snorkeling.webp";
import surf from "@/assets/concierge/ocean.webp";
import surfboards from "@/assets/decor/cr-surfboards.jpg";
import palmBeach from "@/assets/decor/cr-beach.jpg";

/**
 * TODO(client): replace with a real photo of each beach. Only `grande` (across
 * the estuary, in the client's aerial of the bay), `langosta` (as paired in
 * the house manual) and `catalinas` (the guide's snorkelling trip there) come
 * from material about that place; the rest are mood pictures. Because of
 * that, the pictures carry no alt text claiming to show the beach.
 */
const PHOTOS: Record<string, { src: StaticImageData; position?: string }> = {
  langosta: { src: langosta },
  grande: { src: grande },
  avellanas: { src: surfboards, position: "50% 52%" },
  catalinas: { src: snorkeling },
  conchal: { src: conchal },
  piratas: { src: palmBeach, position: "50% 88%" },
  minas: { src: minas },
  negra: { src: surf },
};

/** A picture per beach; clicking one opens its description over the page. */
export function BeachGrid() {
  const { beaches } = useContent().tamarindoPage;
  const [open, setOpen] = useState<number | null>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const beach = open === null ? null : beaches.items[open];

  useEffect(() => {
    if (open === null) return;
    const opener = document.activeElement as HTMLElement | null;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      // The close button is the only control, so focus stays on it.
      if (e.key === "Tab") {
        e.preventDefault();
        panelRef.current?.querySelector("button")?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
      opener?.focus();
    };
  }, [open]);

  return (
    <section className="bg-bone py-10 sm:py-12" id="beaches">
      <Container>
        <Headline className="text-center text-ink">{beaches.title}</Headline>
        <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-5 sm:gap-x-6 lg:grid-cols-4">
          {beaches.items.map((item, i) => (
            <li key={item.slug}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                aria-haspopup="dialog"
                aria-label={fill(beaches.open, { name: item.name })}
                className="group block w-full cursor-pointer text-left"
              >
                <span className="relative block aspect-[4/3] overflow-hidden lg:aspect-[8/5] bg-limestone">
                  <Image
                    src={PHOTOS[item.slug].src}
                    alt=""
                    fill
                    sizes="(max-width: 1024px) 50vw, 17rem"
                    style={{ objectPosition: PHOTOS[item.slug].position }}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </span>
                <span className="mt-2 flex items-baseline justify-between gap-2 font-rector text-lg leading-tight text-ink">
                  {item.name}
                  <span aria-hidden className="font-sans text-base font-light">+</span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      </Container>

      {beach ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={beach.name}
          className="fixed inset-0 z-[200] flex items-end justify-center sm:items-center sm:p-6"
        >
          <div aria-hidden onClick={() => setOpen(null)} className="absolute inset-0 bg-ink/70" />
          <div
            ref={panelRef}
            tabIndex={-1}
            data-lenis-prevent
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto overscroll-contain bg-bone text-ink outline-none"
          >
            <div className="relative aspect-[16/8] w-full">
              <Image
                src={PHOTOS[beach.slug].src}
                alt=""
                fill
                sizes="42rem"
                style={{ objectPosition: PHOTOS[beach.slug].position }}
                className="object-cover"
              />
            </div>
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label={beaches.close}
              className="absolute right-3 top-3 flex size-11 cursor-pointer items-center justify-center rounded-full bg-bone text-ink transition-colors hover:bg-ink hover:text-bone"
            >
              <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
              </svg>
            </button>
            <div className="px-6 py-7 sm:px-10 sm:py-9">
              <h3 className="font-rector text-2xl sm:text-3xl">{beach.name}</h3>
              <div className="mt-4 space-y-3 font-sans text-[0.92rem] font-light leading-relaxed text-clay">
                {beach.paragraphs.map((p) => (
                  <p key={p}>
                    <Rich text={p} />
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
