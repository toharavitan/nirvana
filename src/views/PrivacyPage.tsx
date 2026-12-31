import type { Metadata } from "next";

import { SiteFooter } from "@/components/sections/SiteFooter";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Headline, Lead } from "@/components/ui/Typography";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { SiteNav } from "@/components/ui/SiteNav";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/config";
import { Breadcrumbs } from "@/i18n/JsonLd";
import { pageMetadata } from "@/i18n/metadata";

const LINK =
  "text-teak underline decoration-teak/30 underline-offset-4 transition-colors hover:text-ink";

export function privacyMetadata(locale: Locale): Metadata {
  const { meta } = getContent(locale);
  return pageMetadata(locale, "/privacy", meta.privacy);
}

/**
 * Privacy policy — the client's text, with TODO(client) markers in
 * content/site.ts where their document still has a blank to fill.
 */
export function PrivacyPage({ locale }: { locale: Locale }) {
  const { meta, privacy, site } = getContent(locale);

  return (
    <>
      <Breadcrumbs locale={locale} path="/privacy" name={meta.privacy.title} />
      <SiteNav />

      <main>
        <section className="relative overflow-hidden bg-bone pb-10 pt-32 sm:pt-40">
          <Container width="default" className="relative z-10">
            <Eyebrow>{privacy.eyebrow}</Eyebrow>
            <Headline as="h1" className="mt-6 text-ink">
              {privacy.headline}
            </Headline>
            <Lead className="mt-8 max-w-2xl">{privacy.lead}</Lead>
            {privacy.effectiveDate ? (
              <p className="mt-6 font-sans text-sm font-light text-clay">
                {privacy.effectiveLabel} {privacy.effectiveDate}
              </p>
            ) : null}
          </Container>
        </section>

        <section className="relative overflow-hidden bg-bone pb-16 sm:pb-20">
          <Container width="default" className="relative z-10">
            <ol className="flex flex-col gap-7">
              {privacy.sections.map((section) => (
                <li
                  key={section.heading}
                  className="grid gap-x-10 gap-y-3 border-t hairline pt-6 sm:grid-cols-12"
                >
                  <div className="flex items-baseline gap-4 sm:col-span-5">
                    <h2 className="font-rector text-xl text-ink">
                      {section.heading}
                    </h2>
                  </div>
                  <p className="font-sans text-[0.95rem] font-light leading-relaxed text-clay text-pretty whitespace-pre-line sm:col-span-7">
                    {section.body}
                  </p>
                </li>
              ))}
              <li className="grid gap-x-10 gap-y-3 border-t hairline pt-6 sm:grid-cols-12">
                <div className="flex items-baseline gap-4 sm:col-span-5">
                  <h2 className="font-rector text-xl text-ink">{privacy.contact.heading}</h2>
                </div>
                <p className="font-sans text-[0.95rem] font-light leading-relaxed text-clay text-pretty sm:col-span-7">
                  {privacy.contact.responsible} {privacy.contact.ask}{" "}
                  <a href={`mailto:${site.contact.email}`} className={LINK}>
                    {site.contact.email}
                  </a>{" "}
                  {privacy.contact.or}{" "}
                  <a href={`tel:${site.contact.phone.replace(/\s/g, "")}`} className={`${LINK} whitespace-nowrap`}>
                    {site.contact.phone}
                  </a>
                  . {privacy.contact.updates}
                </p>
              </li>
            </ol>
          </Container>
        </section>
      </main>

      <SiteFooter locale={locale} />
      <FloatingActions />
    </>
  );
}
