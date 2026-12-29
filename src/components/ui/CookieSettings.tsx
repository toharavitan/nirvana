"use client";

import { useContent } from "@/i18n/LocaleProvider";
import { reopenCookieNotice } from "@/lib/cookie-consent";

/** The footer link that brings the cookie notice back. */
export function CookieSettings({ className }: { className?: string }) {
  const { ui } = useContent();
  return (
    <button type="button" onClick={reopenCookieNotice} className={className}>
      {ui.cookies.settings}
    </button>
  );
}
