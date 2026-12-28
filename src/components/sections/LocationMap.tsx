"use client";

import { useEffect, useRef, useState } from "react";

import { reveal, textReveal, useGSAPAnimation } from "@leadstrikes/motion-engine";

import { Container } from "@/components/ui/Container";
import { Headline } from "@/components/ui/Typography";
import { map as mapContent } from "@/content/site";
import { useContent, useLocale } from "@/i18n/LocaleProvider";

// The town of Tamarindo, not the property — the client's request.
const QUERY = encodeURIComponent(mapContent.query);

// Classic Google Maps embed — no API key required.
const mapSrc = (lang: string) =>
  `https://maps.google.com/maps?q=${QUERY}&z=14&hl=${lang}&output=embed`;
const OPEN_IN_MAPS = `https://www.google.com/maps/search/?api=1&query=${QUERY}`;

// Remember the visitor's "load the map" consent so they aren't asked again on
// return visits. Loading Google Maps can set Google's own cookies, so the
// embed stays off until the visitor explicitly opts in (cookie-consent
// compliant by default — no third-party cookies drop before this click).
const CONSENT_KEY = "nirvana:maps-consent";

/**
 * Tamarindo on a live Google map (the key-free classic embed).
 *
 * The Google embed is deferred behind an explicit "load the map" click so no
 * third-party (Google) cookies are set until the visitor consents — this keeps
 * the site free of a sitewide cookie banner for its own, cookieless analytics.
 */
export function LocationMap() {
  const scope = useRef<HTMLDivElement>(null);
  const locale = useLocale();
  const { map } = useContent();
  const [loaded, setLoaded] = useState(false);

  // Restore a previously-given consent (stored per browser).
  useEffect(() => {
    try {
      if (localStorage.getItem(CONSENT_KEY) === "1") setLoaded(true);
    } catch {
      // localStorage can throw in private mode — fall back to asking.
    }
  }, []);

  const loadMap = () => {
    setLoaded(true);
    try {
      localStorage.setItem(CONSENT_KEY, "1");
    } catch {
      // Ignore storage failures; the map still loads for this visit.
    }
  };

  useGSAPAnimation(() => {
    const cleanup = textReveal(".map-headline", { split: "lines", scroll: true });
    reveal(".map-frame", { scroll: true });
    return cleanup;
  }, { scope });

  return (
    <section ref={scope} className="bg-bone py-10 sm:py-12" id="map">
      <Container >
        <Headline className="map-headline text-ink">{map.headline}</Headline>

        <div className="map-frame mt-10 overflow-hidden border hairline bg-limestone" data-reveal>
          <div className="relative aspect-[16/10] w-full sm:aspect-[16/6] sm:max-h-[calc(100svh-18rem)]">
            {loaded ? (
              <iframe
                title={map.mapTitle}
                src={mapSrc(locale)}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
                className="absolute inset-0 h-full w-full border-0"
              />
            ) : (
              // Consent placeholder — no Google request is made until the click.
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-5 px-6 text-center">
                <p className="max-w-md font-sans text-[0.78rem] leading-relaxed tracking-[0.04em] text-clay">
                  {map.consent}
                </p>
                <button
                  type="button"
                  onClick={loadMap}
                  className="inline-flex items-center gap-2 bg-ink px-6 py-3 font-sans text-[0.65rem] uppercase tracking-[0.2em] text-bone transition-opacity hover:opacity-90"
                >
                  {map.load}
                </button>
                <a
                  href={OPEN_IN_MAPS}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-sans text-[0.62rem] uppercase tracking-[0.22em] text-teak transition-colors hover:text-ink"
                >
                  {map.openFallback} ↗
                </a>
              </div>
            )}
          </div>
        </div>

        {loaded ? (
          <a
            href={OPEN_IN_MAPS}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 font-sans text-[0.68rem] uppercase tracking-[0.22em] text-teak transition-colors hover:text-ink"
          >
            {map.open}
            <span aria-hidden>↗</span>
          </a>
        ) : null}
      </Container>
    </section>
  );
}
