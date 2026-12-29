"use client";

import Link from "next/link";
import { useRef } from "react";

import { DURATION, EASING, reveal, useGSAPAnimation } from "@leadstrikes/motion-engine";

import { localePath } from "@/i18n/config";
import { useContent, useLocale } from "@/i18n/LocaleProvider";
import { setCookieConsent, useCookieNoticeOpen } from "@/lib/cookie-consent";

const BUTTON =
  "flex-1 cursor-pointer border border-ink px-3 py-3 font-sans text-[0.65rem] uppercase tracking-[0.16em] transition-colors duration-300";

function Notice() {
  const scope = useRef<HTMLDivElement>(null);
  const locale = useLocale();
  const { ui } = useContent();
  const t = ui.cookies;

  useGSAPAnimation(() => {
    reveal(".cookie-card", { distance: 24, duration: DURATION.base, delay: 0.6, ease: EASING.premium });
  }, { scope });

  return (
    // Leaves the right-hand corner to the WhatsApp and availability buttons.
    <div ref={scope} className="fixed bottom-6 left-4 right-24 z-50 sm:bottom-8 sm:left-8 sm:right-auto sm:w-[19rem]">
      <section
        aria-label={t.label}
        data-reveal
        className="cookie-card border border-ink/10 bg-bone p-5 text-ink shadow-[0_8px_30px_rgba(20,25,26,0.18)]"
      >
        <p className="font-sans text-[0.8rem] font-light leading-relaxed text-pretty">
          {t.body}{" "}
          <Link href={localePath(locale, "/privacy")} className="underline underline-offset-4">
            {ui.footer.privacy}
          </Link>
        </p>
        {/* The two answers carry equal weight, as consent rules ask. */}
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setCookieConsent(true)}
            className={`${BUTTON} hover:bg-ink hover:text-bone`}
          >
            {t.accept}
          </button>
          <button
            type="button"
            onClick={() => setCookieConsent(false)}
            className={`${BUTTON} hover:bg-ink hover:text-bone`}
          >
            {t.decline}
          </button>
        </div>
      </section>
    </div>
  );
}

/**
 * Asks once, on arrival, whether cookies are welcome. Yes lets the Google map
 * load by itself; no leaves the map behind its button. It never blocks the page.
 */
export function CookieNotice() {
  return useCookieNoticeOpen() ? <Notice /> : null;
}
