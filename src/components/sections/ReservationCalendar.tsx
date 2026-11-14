"use client";

import { useEffect, useState } from "react";
import { enUS, es } from "react-day-picker/locale";
import type { DateRange } from "react-day-picker";

import { Calendar } from "@/components/ui/calendar";
import { localeTags, type Locale } from "@/i18n/config";
import { useContent, useLocale } from "@/i18n/LocaleProvider";

// Mirrors Inquiry's own LABEL token. Duplicated rather than imported so this
// component has no dependency on the section that happens to host it.
const LABEL =
  "block font-sans text-[0.65rem] uppercase tracking-[0.22em] text-bone/50";

function toISODate(date?: Date): string {
  if (!date) return "";
  // Avoids the UTC-shift bug plain toISOString() has for local dates: without
  // this, a guest west of Greenwich booking late in the day gets the previous
  // day's date submitted.
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60_000);
  return local.toISOString().slice(0, 10);
}

function formatRange(range: DateRange | undefined, locale: Locale): string {
  if (!range?.from) return "";
  const fmt = new Intl.DateTimeFormat(localeTags[locale].intl, {
    month: "short",
    day: "numeric",
  });
  if (!range.to || range.to.getTime() === range.from.getTime()) {
    return fmt.format(range.from);
  }
  return `${fmt.format(range.from)} – ${fmt.format(range.to)}`;
}

/**
 * Replaces the two separate "Arriving" / "Leaving" date inputs with a single
 * range picker — a stay is one decision, not two fields that happen to
 * bracket it. Month and day names follow the site's language.
 *
 * Still submits as plain `arrival` / `departure` strings via hidden inputs,
 * so Inquiry's existing FormData handling needed no changes.
 */
export function ReservationCalendar() {
  const locale = useLocale();
  const t = useContent().ui.calendar;
  const [range, setRange] = useState<DateRange | undefined>(undefined);
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(min-width: 640px)");
    const update = () => setWide(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <div className="inquiry-field" data-reveal>
      <label className={LABEL}>{t.label}</label>

      <p className="mt-2 min-h-6 font-sans text-base font-light text-bone">
        {range?.from ? (
          formatRange(range, locale)
        ) : (
          <span className="text-bone/35">{t.placeholder}</span>
        )}
      </p>

      <div className="mt-4 w-full overflow-x-auto rounded-md border border-bone/10 p-3 sm:p-4">
        <Calendar
          mode="range"
          selected={range}
          onSelect={setRange}
          defaultMonth={range?.from}
          numberOfMonths={wide ? 2 : 1}
          locale={locale === "es" ? es : enUS}
        />
      </div>

      <input type="hidden" name="arrival" value={toISODate(range?.from)} readOnly />
      <input type="hidden" name="departure" value={toISODate(range?.to)} readOnly />
    </div>
  );
}
