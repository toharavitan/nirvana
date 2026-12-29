import Image from "next/image";

import { Container } from "@/components/ui/Container";
import { CookieSettings } from "@/components/ui/CookieSettings";
import { GuideFlipbook } from "@/components/ui/GuideFlipbook";
import { getContent } from "@/content";
import { localePath, type Locale } from "@/i18n/config";

import almendroLogo from "@/assets/almendro-logo.svg";
import nirvanaLogo from "@/assets/nirvana-logo-bold.png";
import leadstrikesIcon from "@/assets/leadstrikes-icon.svg";

function Address({ lines }: { lines: readonly string[] }) {
  return (
    <p className="mt-4 font-sans text-sm font-light leading-relaxed text-bone/80">
      {lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </p>
  );
}

/** The two houses and where they are, the essential links, and how to reach us. */
export function SiteFooter({ locale }: { locale: Locale }) {
  const { footerBrands, manual, site, ui, villas } = getContent(locale);
  const t = ui.footer;
  const almendro = villas.find((v) => v.collection === "almendro")?.name ?? "Almendro";
  const to = (path: string) => localePath(locale, path);

  return (
    <footer className="border-t border-bone/10 bg-ink pb-10 pt-14 text-bone">
      <Container width="wide">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[auto_1fr_1fr]">
          <div className="flex gap-10 sm:col-span-2 sm:gap-16 lg:col-span-1 lg:pr-16">
            <div>
              <div className="flex h-24 items-end">
                <Image src={nirvanaLogo} alt={site.fullName} className="h-24 w-auto" />
              </div>
              <Address lines={footerBrands.nirvana} />
            </div>
            <div>
              <div className="flex h-24 items-end">
                <Image src={almendroLogo} alt={almendro} className="h-6 w-auto" />
              </div>
              <Address lines={footerBrands.almendro} />
            </div>
          </div>

          <div>
            <p className="font-sans text-[0.65rem] uppercase tracking-[0.22em] text-bone/60">
              {t.info}
            </p>
            <ul className="mt-4 flex flex-col gap-2 font-sans text-sm font-light text-bone/80">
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
              <li>
                <CookieSettings className="w-fit cursor-pointer text-left transition-colors hover:text-bone" />
              </li>
            </ul>
          </div>

          <div id="contact" className="scroll-mt-32">
            <p className="font-sans text-[0.65rem] uppercase tracking-[0.22em] text-bone/60">
              {t.contact}
            </p>
            <div className="mt-4 flex flex-col gap-2 font-sans text-sm font-light text-bone/80">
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
            </div>
          </div>

        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-bone/10 pt-8 font-sans text-xs font-light text-bone/80 sm:flex-row sm:items-center sm:justify-between">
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
