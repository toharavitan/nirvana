import { fill } from "@/i18n/config";
import { useContent } from "@/i18n/LocaleProvider";

import type { Booking } from "./GuideBook";

/**
 * The concierge book's activities as WhatsApp booking links, one per
 * activity, each opening a message that already names it.
 */
export function useGuideBookings(): Booking[] {
  const { experiences, site, ui } = useContent();
  const number = site.contact.whatsapp.replace(/\D/g, "");

  return experiences.activities.map(({ page, title }) => ({
    page,
    label: fill(ui.experiences.book, { title }),
    href: `https://wa.me/${number}?text=${encodeURIComponent(fill(ui.experiences.bookMessage, { title }))}`,
  }));
}
