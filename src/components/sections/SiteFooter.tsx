import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { GuideFlipbook } from "@/components/ui/GuideFlipbook";
import { getContent, getNav } from "@/content";
import { localePath, type Locale } from "@/i18n/config";

import nirvanaLogo from "@/assets/nirvana-logo-bold.png";
import leadstrikesIcon from "@/assets/leadstrikes-icon.svg";

/**
 * The colophon. The wordmark runs at plate scale — the last thing the visitor
 * reads is the name, set the way it opened the page, closing the loop.
 */
export function SiteFooter({ locale }: { locale: Locale }) {
  const { manual, site, ui } = getContent(locale);
  const t = ui.footer;
  const nav = getNav(locale);
  const to = (path: string) => localePath(locale, path);

  return (
    <footer className="border-t border-bone/10 bg-ink pb-16 pt-20 text-bone">
      <Container width="wide">
        <p
          aria-hidden
          className="select-none text-center font-display text-[clamp(3rem,11vw,9.5rem)] font-light uppercase leading-none tracking-[0.22em] text-bone/[0.07]"
        >
          {site.name}
        </p>

        <div className="mt-16 grid gap-12 border-t border-bone/10 pt-14 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src={nirvanaLogo}
              alt={site.fullName}
              className="h-28 w-auto sm:h-32"
              priority={false}
            />
            <p className="mt-4 font-sans text-sm font-light leading-relaxed text-bone/50">
              {site.tagline}
            </p>
          </div>

          <div>
            <p className="font-sans text-[0.65rem] uppercase tracking-[0.22em] text-bone/40">
              {t.info}
            </p>
            <ul className="mt-4 flex flex-col gap-2 font-sans text-sm font-light text-bone/60">
              {[
                { label: t.faq, href: to("/faq") },
                { label: t.terms, href: to("/terms") },
                { label: t.privacy, href: to("/privacy") },
                { label: t.accessibility, href: to("/accessibility") },
              ].map((page) => (
                <li key={page.href}>
                  <a
                    href={page.href}
                    className="w-fit transition-colors hover:text-bone"
                  >
                    {page.label}
                  </a>
                </li>
              ))}
              <li>
                {/* Opens the House Manual as an on-site flip-book. */}
                <GuideFlipbook
                  book={manual}
                  className="w-fit cursor-pointer text-left transition-colors hover:text-bone"
                >
                  {t.houseManual}
                </GuideFlipbook>
              </li>
            </ul>
          </div>

          <div id="contact" className="scroll-mt-32">
            <p className="font-sans text-[0.65rem] uppercase tracking-[0.22em] text-bone/40">
              {t.contact}
            </p>
            <div className="mt-4 flex flex-col gap-2 font-sans text-sm font-light text-bone/60">
              <a
                href={`mailto:${site.contact.email}`}
                className="w-fit transition-colors hover:text-bone"
              >
                {site.contact.email}
              </a>
              <a
                href={`tel:${site.contact.phone.replace(/\s/g, "")}`}
                className="w-fit transition-colors hover:text-bone"
              >
                {site.contact.phone}
              </a>
              <a
                href={site.contact.airbnb}
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit transition-colors hover:text-bone"
              >
                {t.bookOnAirbnb}
              </a>
            </div>
          </div>

          <div>
            <p className="font-sans text-[0.65rem] uppercase tracking-[0.22em] text-bone/40">
              {t.property}
            </p>
            <ul className="mt-4 flex flex-col gap-2 font-sans text-sm font-light text-bone/60">
              {nav
                // FAQ is already listed under Info, and Contact is the column
                // beside this one.
                .filter((item) => item.href !== to("/faq") && !item.href.startsWith("#"))
                .map((item) => {
                // A menu item (Villas) points at its first entry, the villas
                // page; hash targets live on the home page, so prefix them
                // with the home path to resolve from any route.
                const href = item.menu
                  ? item.menu[0].href
                  : item.href.startsWith("#")
                    ? `${to("/")}${item.href}`
                    : item.href;
                return (
                  <li key={item.label}>
                    <a
                      href={href}
                      className="w-fit transition-colors hover:text-bone"
                    >
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-bone/10 pt-8 font-sans text-xs font-light text-bone/30 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.fullName}. {t.rights}
          </p>

          {/* Operator credit — LeadStrikes. The mark carries its own dark tile,
              so it sits cleanly on the ink footer. */}
          <a
            href="https://leadstrikes.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 transition-colors hover:text-bone/70"
          >
            <span className="uppercase tracking-[0.18em]">
              {t.operatedBy}
            </span>
            <Image
              src={leadstrikesIcon}
              alt=""
              aria-hidden
              className="h-5 w-5"
            />
            <span className="font-medium tracking-[0.06em] text-bone/60 transition-colors group-hover:text-bone">
              LeadStrikes
            </span>
          </a>
        </div>
      </Container>
    </footer>
  );
}
