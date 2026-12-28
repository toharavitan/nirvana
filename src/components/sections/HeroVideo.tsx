"use client";

import { useEffect, useRef } from "react";

import { prefersReducedMotion } from "@leadstrikes/motion-engine";

import { INTRO_VIDEO } from "@/content/media";

/**
 * The home page's opening: a full-screen drone clip, muted and looping —
 * the garden past a villa's pool, an aerial over the villa, then the front
 * gate. No copy over it: the client wants the pictures to speak, with only
 * the centred logo in the bar above.
 *
 * The source is chosen on the client so phones pull the lighter rendition.
 * A CSS grade makes the footage brighter and warmer (the client's request)
 * without re-encoding it; it covers the poster too.
 *
 * Until it plays — and always under reduced motion — the first frame shows
 * as the poster, so the hero is never empty.
 */
export function HeroVideo() {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = video.current;
    if (!el || prefersReducedMotion()) return;

    const mobile = window.matchMedia("(max-width: 767px)").matches;
    el.src = mobile ? INTRO_VIDEO.mobile : INTRO_VIDEO.desktop;
    // Muted autoplay is allowed everywhere; if a browser still refuses (low
    // power mode, data saver), the poster simply stays.
    el.play().catch(() => {});
  }, []);

  return (
    <section className="relative isolate h-[100svh] min-h-[560px] overflow-hidden bg-ink">
      <video
        ref={video}
        poster={INTRO_VIDEO.poster}
        muted
        loop
        playsInline
        preload="auto"
        aria-label={INTRO_VIDEO.description}
        className="absolute inset-0 h-full w-full object-cover [filter:brightness(1.18)_sepia(0.14)_saturate(1.18)]"
      />

      {/* A veil under the bar only, so the white logo and links read over
          bright sky; the rest of the frame is left untouched. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 z-10 h-48 bg-[linear-gradient(to_bottom,rgba(17,17,17,0.45),transparent)]"
      />
    </section>
  );
}
