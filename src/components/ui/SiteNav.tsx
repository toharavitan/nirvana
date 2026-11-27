"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

import {
  DURATION,
  EASING,
  gsap,
  useGSAPAnimation,
  useScrollTo,
  watchPageScrollProgress,
} from "@leadstrikes/motion-engine";

import { getNav } from "@/content";
import {
  fill,
  localeLabels,
  localePath,
  locales,
  switchLocalePath,
  type Locale,
} from "@/i18n/config";
import { useContent, useLocale } from "@/i18n/LocaleProvider";

import nirvanaWordmark from "@/assets/nirvana-wordmark-bold.png";

/**
 * A header in two registers.
 *
 * Links on the left, the logo centred with "Tamarindo" set under it, and the
 * booking button on the right. Over the arrival it has no ground — chrome
 * over the footage. Once the video story is
 * behind the visitor it takes the solid bone bar. The switch is a data
 * attribute toggled from an IntersectionObserver — deliberately not a
 * ScrollTrigger, because this header mounts before the hero creates its pin
 * spacer and a trigger built against that early layout keeps a stale start.
 */
/**
 * EN · ES. Each language is its own root layout, so switching is a full page
 * load — a plain <a>, carrying the current #hash across so the visitor lands
 * on the same villa or section in the other language.
 */
function LanguageSwitch({ className = "" }: { className?: string }) {
  const pathname = usePathname();
  const locale = useLocale();
  const { ui } = useContent();

  return (
    <div role="group" aria-label={ui.nav.language} className={`flex items-center ${className}`}>
      {locales.map((target: Locale, i) => {
        const href = switchLocalePath(pathname, target);
        const active = target === locale;
        return (
          <span key={target} className="flex items-center">
            {i > 0 ? <span aria-hidden className="mx-1.5 opacity-40">/</span> : null}
            <a
              href={href}
              hrefLang={target}
              lang={target}
              aria-current={active ? "true" : undefined}
              onClick={(e) => {
                if (active) {
                  e.preventDefault();
                  return;
                }
                if (window.location.hash) {
                  e.preventDefault();
                  window.location.href = href + window.location.hash;
                }
              }}
              className={`transition-opacity ${active ? "opacity-100" : "opacity-50 hover:opacity-100"}`}
            >
              {localeLabels[target]}
            </a>
          </span>
        );
      })}
    </div>
  );
}

export function SiteNav({ overHero = false }: {
  /**
   * The page opens on a full-screen hero: the bar starts see-through over it
   * and turns solid once the #story section arrives. Without one it is solid
   * from the start, as on every other page.
   */
  overHero?: boolean;
} = {}) {
  const scope = useRef<HTMLElement>(null);
  const locale = useLocale();
  const { site, ui } = useContent();
  const nav = getNav(locale);
  const home = localePath(locale, "/");
  const progressRef = useRef<HTMLSpanElement>(null);
  const scrollTo = useScrollTo();

  const logo = (
    <span className="flex flex-col items-center leading-none">
      <Image
        src={nirvanaWordmark}
        alt={site.fullName}
        priority
        className="h-5 w-auto select-none transition-[filter] duration-500 group-data-[solid=true]:brightness-0 sm:h-8 lg:h-9"
      />
      <span className="mt-1.5 font-sans text-[0.5rem] font-semibold uppercase tracking-[0.62em] [margin-right:-0.62em] sm:text-[0.58rem]">
        {ui.nav.logoLine}
      </span>
    </span>
  );

  // Which dropdown (if any) is open, keyed by its label.
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  // The mobile full-screen menu.
  const [mobileOpen, setMobileOpen] = useState(false);

  // Lock scroll and close on Escape while the mobile menu is open.
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  // The home page is one scrolled document; every other route is a plain page.
  // Off home the bar has no dark hero to sit over, so it starts solid and skips
  // the story observer entirely.
  const pathname = usePathname();
  const isHome = pathname === home;

  // A hash target resolves to a section on the home page. On home we scroll to
  // it; from any other route we send the visitor home first, hash and all.
  const resolveHash = (href: string) => (isHome ? href : `${home}${href}`);

  useGSAPAnimation(() => {
    const bar = scope.current;
    if (!bar) return;

    // On home it arrives with the wordmark, a beat behind it; elsewhere there's
    // no wordmark sequence to wait on, so it comes in promptly.
    gsap.set(bar, { autoAlpha: 0, y: -16 });
    gsap.to(bar, {
      autoAlpha: 1,
      y: 0,
      duration: DURATION.slow,
      delay: overHero ? 1.4 : 0.2,
      ease: EASING.premium,
    });

    // Only a page with a hero has something to switch the bar's register
    // against; anywhere else it stays solid, set from the server.
    if (!overHero) return;

    const story = document.getElementById("story");
    if (!story) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Solid once the story reaches the top 60% of the viewport, and for
        // everything below it.
        bar.dataset.solid = String(
          entry.isIntersecting || entry.boundingClientRect.top < 0,
        );
      },
      { rootMargin: "0px 0px -40% 0px" },
    );
    observer.observe(story);

    // The reader's place in the story, as a teak hairline under the bar.
    // Driven through a ref — never state — so it costs nothing per frame.
    const unwatch = watchPageScrollProgress((progress) => {
      const line = progressRef.current;
      if (line) line.style.transform = `scaleX(${progress})`;
    });

    return () => {
      observer.disconnect();
      unwatch();
    };
  }, { scope });

  return (
    <>
    <header
      ref={scope}
      data-solid={String(!overHero)}
      className="group fixed inset-x-0 top-0 z-50 text-bone transition-colors duration-500 data-[solid=true]:border-b data-[solid=true]:border-ink/5 data-[solid=true]:bg-bone/85 data-[solid=true]:text-ink data-[solid=true]:backdrop-blur-md"
    >
      <span
        ref={progressRef}
        aria-hidden
        className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-teak"
      />

      <div className="relative mx-auto grid max-w-[100rem] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-3 px-5 sm:gap-x-4 py-4 sm:px-10 lg:grid-cols-[minmax(max-content,1fr)_auto_minmax(max-content,1fr)] lg:gap-x-8">
        {/* Links, left. The bar is a three-column grid whose side columns
            share the leftover space equally, so the logo sits dead centre. */}
        <nav className="col-start-1 row-start-1 hidden items-center gap-7 justify-self-start lg:flex xl:gap-9">
          {nav.map((item) => {
            const linkClass =
              "relative cursor-pointer font-sans text-[0.7rem] font-semibold uppercase tracking-[0.22em] opacity-90 transition-opacity after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-teak after:transition-all after:duration-300 hover:opacity-100 hover:after:w-full";
            const isHash = item.href.startsWith("#");

            // Item with a submenu (the villas): the trigger links to the villas
            // index; hover or focus opens a dropdown of the individual villas.
            if (item.menu) {
              const open = openMenu === item.label;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setOpenMenu(item.label)}
                  onMouseLeave={() => setOpenMenu(null)}
                  onFocus={() => setOpenMenu(item.label)}
                  onBlur={(e) => {
                    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
                      setOpenMenu(null);
                    }
                  }}
                >
                  {/* Clicking the trigger goes to the villas index; hover or
                      focus opens the submenu of individual villas. */}
                  <Link
                    href={item.href}
                    aria-haspopup="menu"
                    aria-expanded={open}
                    onClick={() => setOpenMenu(null)}
                    className={`${linkClass} inline-flex items-center gap-1.5`}
                  >
                    {item.label}
                    <svg
                      viewBox="0 0 24 24"
                      aria-hidden
                      className={`size-3 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
                    >
                      <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
                    </svg>
                  </Link>

                  {/* pt-4 is a transparent bridge so the pointer can cross the
                      gap from trigger to panel without dropping the hover. */}
                  <div
                    className={`absolute left-1/2 top-full -translate-x-1/2 pt-4 transition-all duration-200 ${
                      open
                        ? "pointer-events-auto translate-y-0 opacity-100"
                        : "pointer-events-none -translate-y-1 opacity-0"
                    }`}
                  >
                    <ul
                      role="menu"
                      className="min-w-52 border border-ink/10 bg-bone/95 p-2 text-ink shadow-[0_24px_60px_rgba(20,25,26,0.22)] backdrop-blur-md"
                    >
                      {item.menu.map((sub) => (
                        <li key={sub.href} role="none">
                          <Link
                            role="menuitem"
                            href={sub.href}
                            onClick={() => setOpenMenu(null)}
                            className="block px-4 py-2.5 font-sans text-[0.68rem] uppercase tracking-[0.22em] text-clay transition-colors hover:bg-sand hover:text-ink"
                          >
                            {sub.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            }

            // Hash target (the footer's contact column, on every page):
            // smooth-scroll in place. Every other case is a real navigation.
            if (isHash) {
              return (
                <button
                  key={item.href}
                  type="button"
                  onClick={() => scrollTo(item.href)}
                  className={linkClass}
                >
                  {item.label}
                </button>
              );
            }

            return (
              <Link
                key={item.href}
                href={isHash ? resolveHash(item.href) : item.href}
                className={linkClass}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Menu toggle, left on phones and tablets. */}
          <button
            type="button"
            aria-label={ui.nav.openMenu}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen(true)}
            className="col-start-1 row-start-1 -ml-1 flex size-9 items-center justify-center justify-self-start lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            </svg>
          </button>

        {/* Logo, centred: the NIRVANA lettering with "Tamarindo" under it.
            White over the hero; darkened to ink once the bar is solid (the
            wordmark art is white on transparent). */}
        {isHome ? (
          <button
            type="button"
            onClick={() => scrollTo(0)}
            aria-label={fill(ui.nav.backToTop, { name: site.name })}
            className="col-start-2 row-start-1 flex cursor-pointer justify-self-center"
          >
            {logo}
          </button>
        ) : (
          <Link
            href={home}
            aria-label={fill(ui.nav.home, { name: site.name })}
            className="col-start-2 row-start-1 flex justify-self-center"
          >
            {logo}
          </Link>
        )}

        {/* Right cluster: language and the book button. Borders/text inherit
            the bar's current colour. */}
        <div className="col-start-3 row-start-1 flex items-center gap-3 justify-self-end sm:gap-4">
          <LanguageSwitch className="hidden font-sans text-[0.65rem] uppercase tracking-[0.22em] lg:flex" />

          <a
            href={site.contact.airbnb}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap border border-current px-3 py-2 font-sans text-[0.58rem] uppercase tracking-[0.18em] sm:py-2.5 sm:tracking-[0.22em] transition-colors duration-300 hover:border-teak hover:bg-teak hover:text-bone sm:px-5 sm:text-[0.68rem]"
          >
            <span className="sm:hidden">{ui.nav.bookShort}</span>
            <span className="hidden sm:inline">{ui.nav.bookYourStay}</span>
          </a>
        </div>
      </div>
    </header>

      {/* Mobile full-screen menu. Rendered outside <header> because GSAP leaves
          a transform on the bar, which would otherwise contain this fixed
          overlay to the header's box instead of the viewport. */}
      {mobileOpen ? (
        <div
          data-lenis-prevent
          className="fixed inset-0 z-[120] flex flex-col overscroll-contain bg-bone text-ink lg:hidden"
        >
          <div className="flex items-center justify-between px-6 py-5">
            <Image
              src={nirvanaWordmark}
              alt={site.fullName}
              className="h-6 w-auto select-none brightness-0"
            />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label={ui.nav.closeMenu}
              className="-mr-1 flex size-9 items-center justify-center text-clay transition-colors hover:text-ink"
            >
              <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
              </svg>
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-center gap-8 overflow-y-auto px-8 pb-12">
            {nav.map((item) => (
              <div key={item.label}>
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="font-display text-4xl font-light text-ink"
                >
                  {item.label}
                </Link>
                {item.menu ? (
                  <div className="mt-4 flex flex-col gap-3 border-l hairline pl-5">
                    {item.menu
                      .filter((sub) => sub.href !== item.href)
                      .map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          onClick={() => setMobileOpen(false)}
                          className="font-sans text-[0.75rem] uppercase tracking-[0.22em] text-clay transition-colors hover:text-teak"
                        >
                          {sub.label}
                        </Link>
                      ))}
                  </div>
                ) : null}
              </div>
            ))}
          </nav>

          <div className="px-8 pb-10">
            <LanguageSwitch className="mb-6 font-sans text-[0.75rem] uppercase tracking-[0.24em] text-ink" />
            <a
              href={site.contact.airbnb}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="block border border-ink px-6 py-4 text-center font-sans text-[0.7rem] uppercase tracking-[0.24em] text-ink transition-colors hover:border-teak hover:bg-teak hover:text-bone"
            >
              {ui.nav.bookYourStay}
            </a>
          </div>
        </div>
      ) : null}
    </>
  );
}
