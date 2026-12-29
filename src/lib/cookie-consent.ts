import { useSyncExternalStore } from "react";

/**
 * The visitor's answer to the cookie notice, kept in this browser.
 *
 * The one thing on the site that can set cookies is the Google map (our own
 * analytics are cookieless), so that is all it governs. The key predates the
 * notice, when "1" meant the visitor had loaded the map: they said yes already,
 * and are not asked again.
 */
const KEY = "nirvana:maps-consent";

/** "unknown" while rendering on the server, before the browser can be asked. */
export type CookieConsent = "unknown" | "unanswered" | "accepted" | "declined";

const listeners = new Set<() => void>();
/** Stands in for storage where the browser blocks it (some private modes). */
let answer: string | null = null;
let reopened = false;

function read(): string | null {
  try {
    return localStorage.getItem(KEY) ?? answer;
  } catch {
    return answer;
  }
}

function getConsent(): CookieConsent {
  const value = read();
  return value === "1" ? "accepted" : value === "0" ? "declined" : "unanswered";
}

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // Answering in one tab settles the others.
  window.addEventListener("storage", listener);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", listener);
  };
}

export function setCookieConsent(accepted: boolean) {
  answer = accepted ? "1" : "0";
  reopened = false;
  try {
    localStorage.setItem(KEY, answer);
  } catch {
    // Not stored; the answer holds until the page is reloaded.
  }
  emit();
}

/** Brings the notice back, so an answer can be changed. */
export function reopenCookieNotice() {
  reopened = true;
  emit();
}

export function useCookieConsent(): CookieConsent {
  return useSyncExternalStore(subscribe, getConsent, () => "unknown");
}

/** Whether the notice should be on screen. */
export function useCookieNoticeOpen(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => reopened || getConsent() === "unanswered",
    () => false,
  );
}
