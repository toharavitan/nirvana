import type { Metadata } from "next";

import { Essence } from "@/components/sections/Essence";
import { GuestReviews } from "@/components/sections/GuestReviews";
import { HeroVideo } from "@/components/sections/HeroVideo";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { SiteNav } from "@/components/ui/SiteNav";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/config";
import { pageMetadata } from "@/i18n/metadata";

export function homeMetadata(locale: Locale): Metadata {
  const { meta } = getContent(locale);
  return pageMetadata(locale, "/", { title: meta.defaultTitle, description: meta.description });
}

/**
 * One page, read top to bottom as a single arrival.
 *
 *   HeroVideo   a full-screen drone clip past a villa's pool, muted and
 *               looping. It replaced the photo slideshow (still in
 *               components/sections/HeroSlideshow.tsx), which had replaced the
 *               scroll-scrubbed journey (components/sections/Hero.tsx).
 *   Essence     the client's welcome, and the three headline facts
 *   GuestReviews  real guest reviews drifting past, and the Airbnb rating
 *   (Moments, the strip of generic Costa Rica photos, is off for now —
 *   components/sections/Moments.tsx — until the client's own photos replace
 *   them.)
 *
 * The beach, the distances and the map live on the Tamarindo page, and all
 * the villas share one page (/villas, a row each at /villas#<slug>) — so the
 * home stays a lean introduction.
 *
 * (The old hero's two source clips were shot as one continuous camera move
 * and played as one: concatenated at encode time, scrubbed by a single pinned
 * section.)
 */
export function HomePage({ locale }: { locale: Locale }) {
  const { site } = getContent(locale);

  return (
    <>
      {/* See-through over the video, solid once the introduction arrives. */}
      <SiteNav overHero />

      <main>
        {/* The page's main heading, for search and screen readers — the
            video's line is a tagline, not the name. */}
        <h1 className="sr-only">{site.fullName}</h1>
        <HeroVideo />
        <Essence />
        <GuestReviews />
      </main>

      <SiteFooter locale={locale} />
      <FloatingActions />
    </>
  );
}
