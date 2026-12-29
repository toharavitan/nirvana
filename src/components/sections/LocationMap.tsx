"use client";

import { useRef } from "react";

import { reveal, textReveal, useGSAPAnimation } from "@leadstrikes/motion-engine";

import { Container } from "@/components/ui/Container";
import { Headline } from "@/components/ui/Typography";
import { fill } from "@/i18n/config";
import { useContent, useLocale } from "@/i18n/LocaleProvider";
import { setCookieConsent, useCookieConsent } from "@/lib/cookie-consent";

// Classic Google Maps embed — no API key required, but one pin to a map.
const mapSrc = (query: string, lang: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=15&hl=${lang}&output=embed`;
const openInMaps = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;

/**
 * Where the two houses are, each pinned on its own live Google map.
 *
 * Google Maps can set Google's own cookies, so nothing is requested from it
 * until the visitor agrees: in the cookie notice on arrival, or, having
 * declined there, with the button in the map's place.
 */
export function LocationMap() {
  const scope = useRef<HTMLDivElement>(null);
  const locale = useLocale();
  const { footerBrands, map } = useContent();
  const loaded = useCookieConsent() === "accepted";

  useGSAPAnimation(() => {
    const cleanup = textReveal(".map-headline", { split: "lines", scroll: true });
    reveal(".map-frame", { scroll: true });
    return cleanup;
  }, { scope });

  return (
    <section ref={scope} className="bg-bone py-10 sm:py-12" id="map">
      <Container >
        <Headline className="map-headline text-ink">{map.headline}</Headline>

        <div className="map-frame mt-10" data-reveal>
          {loaded ? null : (
            // Consent placeholder — no Google request is made until the visitor agrees.
            <div className="mb-8 flex flex-col items-center gap-5 border hairline bg-limestone px-6 py-16 text-center sm:py-20">
              <p className="max-w-md font-sans text-[0.78rem] leading-relaxed tracking-[0.04em] text-clay">
                {map.consent}
              </p>
              <button
                type="button"
                onClick={() => setCookieConsent(true)}
                className="inline-flex items-center gap-2 bg-ink px-6 py-3 font-sans text-[0.65rem] uppercase tracking-[0.2em] text-bone transition-opacity hover:opacity-90"
              >
                {map.load}
              </button>
            </div>
          )}

          <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
            {map.places.map((place) => (
              <li key={place.brand}>
                {loaded ? (
                  <div className="relative mb-5 aspect-[4/3] w-full overflow-hidden border hairline bg-limestone">
                    <iframe
                      title={fill(map.mapTitle, { name: place.name })}
                      src={mapSrc(place.query, locale)}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full border-0"
                    />
                  </div>
                ) : null}
                <h3 className="font-rector text-xl text-ink">{place.name}</h3>
                <p className="mt-1.5 font-sans text-sm font-light leading-relaxed text-clay">
                  {footerBrands[place.brand].join(", ")}
                </p>
                <a
                  href={openInMaps(place.query)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-2 font-sans text-[0.68rem] uppercase tracking-[0.22em] text-teak transition-colors hover:text-ink"
                >
                  {map.open}
                  <span aria-hidden>↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
