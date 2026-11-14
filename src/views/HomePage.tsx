import { Essence } from "@/components/sections/Essence";
import { HeroSlideshow } from "@/components/sections/HeroSlideshow";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { SiteNav } from "@/components/ui/SiteNav";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/config";

/**
 * One page, read top to bottom as a single arrival.
 *
 *   HeroSlideshow  full-screen photos, each slowly pushing in (Ken Burns)
 *               and cross-fading to the next. It replaced the scroll-scrubbed
 *               drone video, which is still in components/sections/Hero.tsx.
 *   Essence     the introduction — welcome, and what the place is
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
      {/* See-through over the slideshow, solid once the introduction arrives. */}
      <SiteNav overHero />

      <main>
        {/* The page's main heading, for search and screen readers — the
            slideshow's own line is a tagline, not the name. */}
        <h1 className="sr-only">{site.fullName}</h1>
        <HeroSlideshow />
        <Essence />
      </main>

      <SiteFooter locale={locale} />
      <FloatingActions />
    </>
  );
}
