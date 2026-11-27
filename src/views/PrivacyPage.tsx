import type { Metadata } from "next";

import { SiteFooter } from "@/components/sections/SiteFooter";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Headline, Lead } from "@/components/ui/Typography";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { SiteNav } from "@/components/ui/SiteNav";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/config";
import { pageAlternates } from "@/i18n/metadata";


export function privacyMetadata(locale: Locale): Metadata {
  const { meta } = getContent(locale);
  return {
    title: meta.privacy.title,
    description: meta.privacy.description,
    alternates: pageAlternates(locale, "/privacy"),
    robots: { index: true, follow: true },
  };
}

/**
 * Privacy policy. Written to this site's actual data flow (the reservation
 * enquiry form), with TODO(client) markers where a legal specific is needed.
 */
export function PrivacyPage({ locale }: { locale: Locale }) {
  const { privacy, site } = getContent(locale);

  return (
    <>
      <SiteNav />

      <main>
        <section className="relative overflow-hidden bg-bone pb-16 pt-36 sm:pb-20 sm:pt-52">
          <Container width="default" className="relative z-10">
            <Eyebrow>{privacy.eyebrow}</Eyebrow>
            <Headline as="h1" className="mt-6 text-ink">
              {privacy.headline}
            </Headline>
            <Lead className="mt-8 max-w-2xl">{privacy.lead}</Lead>
          </Container>
        </section>

        <section className="relative overflow-hidden bg-bone pb-28 sm:pb-40">
          <Container width="default" className="relative z-10">
            <ol className="flex flex-col gap-12 sm:gap-14">
              {privacy.sections.map((section) => (
                <li
                  key={section.heading}
                  className="grid gap-x-10 gap-y-3 border-t hairline pt-8 sm:grid-cols-12"
                >
                  <div className="flex items-baseline gap-4 sm:col-span-5">
                    <h2 className="font-display text-2xl font-light text-ink sm:text-[1.75rem]">
                      {section.heading}
                    </h2>
                  </div>
                  <p className="font-sans text-[0.95rem] font-light leading-relaxed text-clay text-pretty whitespace-pre-line sm:col-span-7">
                    {section.body}
                  </p>
                </li>
              ))}
            </ol>

            <p className="mt-16 border-t hairline pt-10 font-sans text-[0.95rem] font-light leading-relaxed text-clay">
              {privacy.closing}{" "}
              <a
                href={`mailto:${site.contact.email}`}
                className="text-teak underline decoration-teak/30 underline-offset-4 transition-colors hover:text-ink"
              >
                {site.contact.email}
              </a>
              .
            </p>
          </Container>
        </section>
      </main>

      <SiteFooter locale={locale} />
      <FloatingActions />
    </>
  );
}
