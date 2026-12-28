"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";

import { gsap, prefersReducedMotion, useReducedMotion } from "@leadstrikes/motion-engine";

import { Container } from "@/components/ui/Container";
import { ReviewsDialog } from "@/components/ui/ReviewsDialog";
import { Headline } from "@/components/ui/Typography";
import { fill } from "@/i18n/config";
import { useContent } from "@/i18n/LocaleProvider";

/** How fast the row drifts, in pixels a second. */
const SPEED = 32;
/** A card at the edges, relative to the one in the middle. */
const SMALL = 0.84;

/** One big double quote mark, drawn so both of its sizes match. */
function QuoteMark({ className }: { className: string }) {
  return (
    <svg viewBox="0 0 48 36" fill="currentColor" aria-hidden className={className}>
      <path d="M20 0C8 3 0 12 0 24c0 7 4.500 12 10.500 12S20 31.500 20 26s-3.500-9.500-9-9.500c-1 0-2 .2-2.500.4C9.500 11 14 6 20 4zM47 0C35 3 27 12 27 24c0 7 4.500 12 10.500 12S47 31.500 47 26s-3.500-9.500-9-9.500c-1 0-2 .2-2.500.4C36.500 11 41 6 47 4z" />
    </svg>
  );
}

const CONTROL =
  "group flex h-11 cursor-pointer items-center justify-center text-ink";

/** A long, fine arrow whose line draws out further under the pointer. */
function LongArrow({ back = false }: { back?: boolean }) {
  return (
    <span aria-hidden className={`flex w-16 items-center sm:w-24 ${back ? "rotate-180" : ""}`}>
      <span className="h-px flex-1 origin-right scale-x-[0.65] bg-current transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none" />
      <svg viewBox="0 0 8 14" className="-ml-[7px] h-3.5 w-2 shrink-0">
        <path d="M1 1l6 6-6 6" stroke="currentColor" fill="none" />
      </svg>
    </span>
  );
}

/**
 * Guest reviews as a row of cards drifting past a large panel, each growing
 * as it reaches the middle. The row pauses under the pointer and with the
 * button, can be dragged or stepped, and stands still for visitors who ask
 * for less motion. Chosen in `reviews.featured`; reviews stay in the guests'
 * own English in every language.
 */
export function GuestReviews() {
  const rowRef = useRef<HTMLUListElement>(null);
  // Null until the visitor uses a control; until then, the system decides.
  const [choice, setChoice] = useState<boolean | null>(null);
  const reducedMotion = useReducedMotion();
  const playing = choice ?? !reducedMotion;
  const { reviews, ui } = useContent();
  const t = ui.reviews;

  // Read by the ticker every frame, so kept out of React state.
  const motion = useRef({ offset: 0, playing: true, hover: false, drag: null as number | null, tween: null as gsap.core.Tween | null });

  const featured = reviews.featured
    .map((name) => reviews.items.find((r) => r.name === name))
    .filter((r): r is (typeof reviews.items)[number] => Boolean(r));
  // Twice over, so the loop still fills a very wide screen.
  const cards = [...featured, ...featured];

  useEffect(() => {
    motion.current.playing = playing;
  }, [playing]);

  useEffect(() => {
    const row = rowRef.current;
    if (!row) return;
    const m = motion.current;
    const items = Array.from(row.children) as HTMLElement[];

    let step = 0;
    const measure = () => {
      step = items[0].offsetWidth + 20;
    };
    measure();
    const resize = new ResizeObserver(measure);
    resize.observe(items[0]);

    const frame = (_time: number, delta: number) => {
      if (m.playing && !m.hover && m.drag === null && !m.tween?.isActive()) {
        m.offset += (SPEED * Math.min(delta, 50)) / 1000 / step;
      }
      const n = items.length;
      items.forEach((item, i) => {
        // Distance from the middle, in cards, wrapped into [-n/2, n/2).
        const d = gsap.utils.wrap(-n / 2, n / 2, i - m.offset);
        const near = Math.max(0, 1 - Math.abs(d) / 1.5);
        const eased = near * near * (3 - 2 * near);
        item.style.transform = `translate3d(calc(${d * step}px - 50%), 0, 0) scale(${SMALL + (1 - SMALL) * eased})`;
        item.style.zIndex = String(Math.round(eased * 10));
      });
    };

    // Only runs while the row is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      gsap.ticker.remove(frame);
      if (entry.isIntersecting) gsap.ticker.add(frame);
    });
    observer.observe(row);

    return () => {
      observer.disconnect();
      resize.disconnect();
      gsap.ticker.remove(frame);
      m.tween?.kill();
    };
  }, []);

  const stepBy = (direction: 1 | -1) => {
    const m = motion.current;
    m.tween?.kill();
    // Stepping is reading at one's own pace, so the drift stops.
    setChoice(false);
    m.tween = gsap.to(m, {
      offset: Math.round(m.offset) + direction,
      duration: prefersReducedMotion() ? 0 : 0.7,
      ease: "power3.out",
    });
  };

  const onPointerDown = (e: PointerEvent<HTMLUListElement>) => {
    if (e.button !== 0) return;
    motion.current.tween?.kill();
    motion.current.drag = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };
  const onPointerMove = (e: PointerEvent<HTMLUListElement>) => {
    const m = motion.current;
    if (m.drag === null) return;
    const card = e.currentTarget.firstElementChild as HTMLElement;
    m.offset -= (e.clientX - m.drag) / (card.offsetWidth + 20);
    m.drag = e.clientX;
  };
  const endDrag = () => {
    motion.current.drag = null;
  };

  return (
    <section className="overflow-hidden bg-sand py-16 sm:py-20" id="reviews">
      <div className="relative">
        {/* The panel the cards pass in front of. */}
        <Container className="absolute inset-x-0 top-0 h-[calc(100%-3rem)]">
          <div className="relative h-full rounded-2xl bg-bone shadow-[0_18px_50px_-20px_rgba(17,17,17,0.25)]">
            <QuoteMark className="absolute left-6 top-6 w-14 text-sand sm:left-12 sm:top-10 sm:w-28" />
          </div>
        </Container>

        <header className="relative px-6 pt-20 text-center sm:pt-14">
          <Headline className="text-ink">{reviews.headline}</Headline>
          <span aria-hidden className="mx-auto mt-4 flex w-24 gap-1.5">
            <span className="h-px flex-1 bg-ink" />
            <span className="h-px w-2 bg-ink" />
          </span>
          <p className="mt-4 font-sans text-sm text-clay">
            {reviews.rating} <span aria-hidden>★</span> {reviews.badge} ·{" "}
            {fill(t.countLabel, { count: reviews.count })}
          </p>
        </header>

        <ul
          ref={rowRef}
          onPointerEnter={(e) => {
            if (e.pointerType === "mouse") motion.current.hover = true;
          }}
          onPointerLeave={() => {
            motion.current.hover = false;
          }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          className="relative mt-8 h-[30rem] sm:h-[28rem] cursor-grab touch-pan-y select-none active:cursor-grabbing"
        >
          {cards.map((review, i) => {
            const d = i < featured.length ? i : i - cards.length;
            const start: CSSProperties = {
              transform: `translate3d(calc(${d} * (100% + 20px) - 50%), 0, 0) scale(${d ? SMALL : 1})`,
            };
            return (
              <li
                key={i}
                aria-hidden={i >= featured.length || undefined}
                style={start}
                className="absolute left-1/2 top-0 flex h-[29rem] w-[19rem] flex-col items-center rounded-2xl bg-bone px-7 py-7 shadow-[0_18px_44px_-18px_rgba(17,17,17,0.32)] will-change-transform sm:h-[27rem] sm:w-[21rem]"
              >
                <span
                  aria-hidden
                  className="flex size-14 shrink-0 items-center justify-center rounded-full bg-ink font-rector text-2xl leading-none text-bone"
                >
                  {review.name[0]}
                </span>
                <p className="mt-3 font-rector text-xl leading-tight text-ink">{review.name}</p>
                <p className="mt-1 text-center font-sans text-xs text-stone">
                  {review.location} · {review.date}
                </p>
                <blockquote lang="en" className="relative mt-5 w-full flex-1">
                  <QuoteMark className="absolute -left-2 -top-2 w-10 text-sand" />
                  <p className="relative font-sans text-[0.86rem] font-light leading-[1.65] text-ink/80 text-pretty">
                    {review.text}
                  </p>
                </blockquote>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="mt-8 flex flex-col items-center gap-6 px-6">
        <div className="flex items-center gap-5 sm:gap-8">
          <button type="button" onClick={() => stepBy(-1)} aria-label={t.previous} className={CONTROL}>
            <LongArrow back />
          </button>
          <button type="button" onClick={() => setChoice(!playing)} aria-label={playing ? t.pause : t.play} className={`${CONTROL} w-11 transition-opacity hover:opacity-60`}>
            <svg viewBox="0 0 24 24" className="size-5" aria-hidden>
              {playing ? (
                <path d="M9 6v12M15 6v12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
              ) : (
                <path d="M8 5.500v13l10.500-6.500z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" fill="none" />
              )}
            </svg>
          </button>
          <button type="button" onClick={() => stepBy(1)} aria-label={t.next} className={CONTROL}>
            <LongArrow />
          </button>
        </div>
        <ReviewsDialog className="cursor-pointer border border-ink px-6 py-3 font-sans text-[0.68rem] uppercase tracking-[0.2em] text-ink transition-colors duration-300 hover:bg-ink hover:text-bone">
          {t.showAll}
        </ReviewsDialog>
        {t.originalLanguage ? (
          <p className="font-sans text-xs text-stone">{t.originalLanguage}</p>
        ) : null}
      </div>
    </section>
  );
}
