import type { Metadata } from "next";

import { Inquiry } from "@/components/sections/Inquiry";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { SiteNav } from "@/components/ui/SiteNav";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/config";
import { pageAlternates } from "@/i18n/metadata";

export function reservationMetadata(locale: Locale): Metadata {
  const { meta } = getContent(locale);
  return {
    title: meta.reservation.title,
    description: meta.reservation.description,
    alternates: pageAlternates(locale, "/reservation"),
  };
}

/**
 * The reservation form, on its own page. Lifted out of every other page so the
 * ask lives in one place, reached from the "Reservation" nav item.
 */
export function ReservationPage({ locale }: { locale: Locale }) {
  return (
    <>
      <SiteNav />

      <main>
        <Inquiry />
      </main>

      <SiteFooter locale={locale} />
      <FloatingActions />
    </>
  );
}
