"use client";

import { useRef } from "react";

import { reveal, useGSAPAnimation } from "@leadstrikes/motion-engine";

import { Container } from "@/components/ui/Container";
import { ReviewsDialog } from "@/components/ui/ReviewsDialog";
import { fill } from "@/i18n/config";
import { useContent } from "@/i18n/LocaleProvider";

type Review = {
  name: string;
  location: string;
  date: string;
  text: string;
};

/** Avatar grounds, cycled per guest — brand tones, never photos we don't have. */
const AVATAR_TONES = [
  "bg-teak text-bone",
  "bg-lagoon text-bone",
  "bg-slate-deep text-bone",
  "bg-limestone text-ink",
  "bg-clay text-bone",
];

/** A laurel branch, drawn; `flip` mirrors it for the right-hand side. */
function Laurel({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 40 72"
      aria-hidden
      className={`h-16 w-auto text-ink sm:h-20 ${flip ? "-scale-x-100" : ""}`}
    >
      <path d="M30 70 C14 58 8 40 12 6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
      {[
        [11, 10, -20],
        [9, 22, -35],
        [9, 34, -45],
        [12, 46, -55],
        [18, 57, -65],
      ].map(([x, y, r]) => (
        <ellipse
          key={`${x}-${y}`}
          cx={x}
          cy={y}
          rx="4.2"
          ry="8"
          fill="currentColor"
          transform={`rotate(${r} ${x} ${y}) translate(-5 0)`}
        />
      ))}
      {[
        [16, 16, 30],
        [16, 28, 40],
        [18, 40, 50],
        [23, 51, 60],
      ].map(([x, y, r]) => (
        <ellipse
          key={`r-${x}-${y}`}
          cx={x}
          cy={y}
          rx="3.6"
          ry="7"
          fill="currentColor"
          transform={`rotate(${r} ${x} ${y}) translate(5 0)`}
        />
      ))}
    </svg>
  );
}

/**
 * One review, styled as a received message: the words in a bubble whose tail
 * points down to the guest, then the guest's avatar, name and where they're
 * from — the way a note reads in the Airbnb inbox.
 */
function MessageCard({ review, tone }: { review: Review; tone: string }) {
  return (
    <figure className="flex w-[19rem] shrink-0 flex-col sm:w-[23rem]">
      <blockquote className="relative flex-1 rounded-[1.75rem] rounded-bl-md bg-bone p-6 shadow-[0_1px_2px_rgba(20,25,26,0.06),0_12px_32px_-12px_rgba(20,25,26,0.18)] transition-transform duration-500 ease-out hover:-translate-y-1">
        <div className="flex items-center justify-between gap-4">
          <span aria-hidden className="text-[0.8rem] tracking-[0.12em] text-ink">
            ★★★★★
          </span>
          <span className="font-sans text-[0.7rem] text-stone">{review.date}</span>
        </div>
        <p
          lang="en"
          className="mt-3 line-clamp-6 font-sans text-[0.95rem] leading-relaxed text-ink/80"
        >
          {review.text}
        </p>
        {/* The bubble's tail. */}
        <span
          aria-hidden
          className="absolute -bottom-2 left-0 size-4 bg-bone [clip-path:polygon(0_0,100%_0,0_100%)]"
        />
      </blockquote>
      <figcaption className="mt-4 flex items-center gap-3 pl-1">
        <span
          aria-hidden
          className={`flex size-10 items-center justify-center rounded-full font-sans text-sm font-semibold ${tone}`}
        >
          {review.name.charAt(0)}
        </span>
        <span className="flex flex-col">
          <span className="font-sans text-sm font-semibold text-ink">{review.name}</span>
          <span className="font-sans text-xs text-stone">{review.location}</span>
        </span>
      </figcaption>
    </figure>
  );
}

/**
 * A row of message cards drifting sideways forever. The list is rendered
 * twice and the track slides by exactly half its width, so the loop has no
 * seam; the copy is hidden from assistive tech. Hovering pauses it, and under
 * reduced motion it stands still and scrolls by hand instead.
 */
function MessageRow({
  reviews,
  reverse = false,
  offset = 0,
}: {
  reviews: Review[];
  reverse?: boolean;
  offset?: number;
}) {
  const cards = (hidden: boolean) =>
    reviews.map((review, i) => (
      <li key={`${review.name}-${hidden}`} aria-hidden={hidden || undefined}>
        <MessageCard
          review={review}
          tone={AVATAR_TONES[(i + offset) % AVATAR_TONES.length]}
        />
      </li>
    ));

  return (
    <div className="marquee [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]">
      <ul
        className="marquee-track flex gap-6 pb-4 pr-6"
        data-reverse={reverse || undefined}
      >
        {cards(false)}
        {cards(true)}
      </ul>
    </div>
  );
}

/**
 * Guest experiences on the home page, in the Airbnb idiom: the Guest
 * favourite rating between laurels, then the guests' own words as message
 * cards in two rows drifting in opposite directions. Eight real reviews,
 * chosen in `reviews.featured`, stay in the guests' own English in every
 * language; the full set opens in the reviews pop-up.
 */
export function GuestReviews() {
  const scope = useRef<HTMLElement>(null);
  const { reviews, ui } = useContent();

  const featured = reviews.featured
    .map((name) => reviews.items.find((r) => r.name === name))
    .filter((r): r is (typeof reviews.items)[number] => Boolean(r));
  const half = Math.ceil(featured.length / 2);

  useGSAPAnimation(() => {
    reveal(".reviews-head", { scroll: true });
    reveal(".reviews-rows", { scroll: true });
  }, { scope });

  return (
    <section ref={scope} className="overflow-hidden bg-sand py-24 sm:py-32" id="reviews">
      <Container width="wide">
        <header className="reviews-head flex flex-col items-center text-center" data-reveal>
          <div className="flex items-center gap-2 sm:gap-4">
            <Laurel />
            <span className="font-rector text-7xl leading-none text-ink sm:text-8xl">
              {reviews.rating}
            </span>
            <Laurel flip />
          </div>
          <h2 className="mt-4 font-sans text-xl font-semibold text-ink sm:text-2xl">
            {reviews.badge}
          </h2>
          <p className="mt-2 max-w-sm font-sans text-sm text-clay">
            {reviews.distinction} · {fill(ui.reviews.countLabel, { count: reviews.count })}
          </p>
        </header>
      </Container>

      <div className="reviews-rows mt-14 flex flex-col gap-6 sm:mt-16" data-reveal>
        <MessageRow reviews={featured.slice(0, half)} />
        <MessageRow reviews={featured.slice(half)} reverse offset={2} />
      </div>

      <Container width="wide">
        <div className="mt-10 flex flex-col items-center gap-4">
          <ReviewsDialog className="cursor-pointer rounded-xl border border-ink px-7 py-3.5 font-sans text-sm font-semibold text-ink transition-colors duration-300 hover:bg-ink hover:text-bone">
            {fill(ui.reviews.showAll, { count: reviews.count })}
          </ReviewsDialog>
          {ui.reviews.originalLanguage ? (
            <p className="font-sans text-xs text-stone">{ui.reviews.originalLanguage}</p>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
