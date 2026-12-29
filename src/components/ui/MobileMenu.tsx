"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type MouseEvent, type ReactNode, type RefObject } from "react";

import {
  DURATION,
  EASING,
  gsap,
  prefersReducedMotion,
  STAGGER,
  useGSAPAnimation,
  useLenis,
} from "@leadstrikes/motion-engine";

import type { NavItem } from "@/content";
import { useContent } from "@/i18n/LocaleProvider";

import nirvanaWordmark from "@/assets/nirvana-wordmark-bold.png";

/**
 * Set when a link in the menu leads to another page. Every page mounts its own
 * header, so the menu stays up while the new page loads behind it, and that
 * page's menu starts open and lifts away.
 */
let coveringNavigation = false;

/** Slides both layers. Responds at once to a tap, then settles gently. */
const SLIDE = "power2.inOut";

/**
 * Uncovers the menu. Every tween starts from wherever things are now, so a tap
 * while it is still closing simply turns it around.
 */
function showMenu(panel: HTMLElement) {
  const q = gsap.utils.selector(panel);
  gsap.set(panel, { visibility: "visible" });
  gsap.to(panel, { yPercent: 0, duration: 0.7, ease: SLIDE, overwrite: true });
  gsap.to(q("[data-menu-inner]"), { yPercent: 0, duration: 0.7, ease: SLIDE, overwrite: true });
  gsap.to(q("[data-menu-link]"), {
    yPercent: 0,
    duration: DURATION.base,
    delay: 0.3,
    stagger: STAGGER.base,
    ease: EASING.premium,
    overwrite: true,
  });
  gsap.to(q("[data-menu-fade]"), {
    autoAlpha: 1,
    y: 0,
    duration: DURATION.fast,
    delay: 0.55,
    stagger: STAGGER.base,
    ease: EASING.soft,
    overwrite: true,
  });
}

/** Puts everything where opening starts from. */
function resetMenu(panel: HTMLElement) {
  const q = gsap.utils.selector(panel);
  gsap.set(panel, { yPercent: -100, visibility: "hidden", overwrite: true });
  gsap.set(q("[data-menu-inner]"), { yPercent: 100, overwrite: true });
  gsap.set(q("[data-menu-link]"), { yPercent: 115, overwrite: true });
  gsap.set(q("[data-menu-fade]"), { autoAlpha: 0, y: 16, overwrite: true });
}

/** Lifts the menu away as one piece, quicker than it arrived. */
function hideMenu(panel: HTMLElement) {
  const q = gsap.utils.selector(panel);
  gsap.to(q("[data-menu-inner]"), { yPercent: 100, duration: 0.5, ease: SLIDE, overwrite: true });
  gsap.to(panel, {
    yPercent: -100,
    duration: 0.5,
    ease: SLIDE,
    overwrite: true,
    onComplete: () => resetMenu(panel),
  });
}

/** Fully open, with no motion. */
function openAtOnce(panel: HTMLElement) {
  const q = gsap.utils.selector(panel);
  gsap.set(panel, { yPercent: 0, visibility: "visible", overwrite: true });
  gsap.set(q("[data-menu-inner], [data-menu-link]"), { yPercent: 0, overwrite: true });
  gsap.set(q("[data-menu-fade]"), { autoAlpha: 1, y: 0, overwrite: true });
}

/**
 * The full-screen menu on phones and tablets, always in the page.
 *
 * The panel is a window sliding down while its contents slide up by the same
 * amount: the menu is uncovered in place, moving only transforms.
 */
export function MobileMenu({
  open,
  onClose,
  nav,
  language,
  toggleRef,
}: {
  open: boolean;
  onClose: () => void;
  nav: readonly NavItem[];
  /** The language switch, shared with the bar. */
  language: ReactNode;
  /** The button that opens the menu; focus goes back to it. */
  toggleRef: RefObject<HTMLButtonElement | null>;
}) {
  const { site, ui } = useContent();
  const pathname = usePathname();
  const lenis = useLenis();
  const root = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const wasOpen = useRef(false);

  useGSAPAnimation(() => {
    const panel = root.current;
    if (!panel) return;
    if (coveringNavigation && !prefersReducedMotion()) {
      openAtOnce(panel);
      hideMenu(panel);
    } else {
      resetMenu(panel);
    }
    // Cleared late: React's development double-run needs to see it twice.
    const arrived = window.setTimeout(() => {
      coveringNavigation = false;
    }, 100);
    return () => {
      window.clearTimeout(arrived);
      gsap.killTweensOf([panel, ...panel.querySelectorAll("*")]);
    };
  }, { scope: root });

  // Play it either way as `open` changes.
  useEffect(() => {
    const panel = root.current;
    if (!panel || open === wasOpen.current) return;
    wasOpen.current = open;

    if (prefersReducedMotion()) {
      if (open) openAtOnce(panel);
      else resetMenu(panel);
    } else if (open) {
      showMenu(panel);
    } else {
      hideMenu(panel);
    }

    if (open) closeRef.current?.focus({ preventScroll: true });
    else toggleRef.current?.focus({ preventScroll: true });
  }, [open, toggleRef]);

  // While open: hold the page still, and keep the keyboard inside.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key !== "Tab") return;
      const items = root.current?.querySelectorAll<HTMLElement>("a[href], button");
      if (!items?.length) return;
      const [first, last] = [items[0], items[items.length - 1]];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    // The bar shows its full navigation from this width, and the menu is gone.
    const desktop = window.matchMedia("(min-width: 1024px)");
    const onDesktop = () => desktop.matches && onClose();

    const html = document.documentElement;
    const { overflow } = document.body.style;
    const { scrollbarGutter } = html.style;
    lenis?.stop();
    // Keep the scrollbar's space, or the page jumps sideways as it goes.
    html.style.scrollbarGutter = "stable";
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onDesktop);
    return () => {
      document.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onDesktop);
      document.body.style.overflow = overflow;
      html.style.scrollbarGutter = scrollbarGutter;
      lenis?.start();
    };
  }, [open, onClose, lenis]);

  const onLink = (href: string) => (e: MouseEvent) => {
    // Opening in a new tab leaves this page, and its menu, as they are.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (href.split("#")[0] === pathname) onClose();
    else coveringNavigation = true;
  };

  return (
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label={site.name}
      inert={!open}
      data-lenis-prevent
      className="invisible fixed inset-0 z-[120] overflow-hidden text-ink will-change-transform lg:hidden"
    >
      <div data-menu-inner className="flex h-full flex-col bg-bone will-change-transform">
        <div className="flex items-center justify-between px-6 py-5">
          <Image
            src={nirvanaWordmark}
            alt={site.fullName}
            className="h-6 w-auto select-none brightness-0"
          />
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={ui.nav.closeMenu}
            className="-mr-1 flex size-9 items-center justify-center text-clay transition-colors hover:text-ink"
          >
            <svg viewBox="0 0 24 24" className="size-6" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" fill="none" />
            </svg>
          </button>
        </div>

        {/* The auto margins centre the links, yet let a short screen scroll. */}
        <nav className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto overscroll-contain px-8 pb-12 before:mt-auto after:mb-auto">
          {nav.map((item) => (
            <div key={item.label}>
              {/* The mask each link rises out of. */}
              <div className="overflow-hidden py-1">
                <Link
                  data-menu-link
                  href={item.href}
                  onClick={onLink(item.href)}
                  className="block w-fit font-display text-4xl font-light text-ink"
                >
                  {item.label}
                </Link>
              </div>
              {item.menu ? (
                <div data-menu-fade className="mt-4 flex flex-col gap-3 border-l hairline pl-5">
                  {item.menu
                    .filter((sub) => sub.href !== item.href)
                    .map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={onLink(sub.href)}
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
          <div data-menu-fade>{language}</div>
          <div data-menu-fade>
            <a
              href={site.contact.airbnb}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
              className="block border border-ink px-6 py-4 text-center font-sans text-[0.7rem] uppercase tracking-[0.24em] text-ink transition-colors hover:border-teak hover:bg-teak hover:text-bone"
            >
              {ui.nav.bookYourStay}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
