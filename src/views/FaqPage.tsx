import type { Metadata } from "next";

import { SiteFooter } from "@/components/sections/SiteFooter";
import { Container } from "@/components/ui/Container";
import { Headline } from "@/components/ui/Typography";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { SiteNav } from "@/components/ui/SiteNav";
import { getContent } from "@/content";
import { localePath, localeTags, type Locale } from "@/i18n/config";
import { pageAlternates } from "@/i18n/metadata";


export function faqMetadata(locale: Locale): Metadata {
  const { meta } = getContent(locale);
  return {
    title: meta.faq.title,
    description: meta.faq.description,
    alternates: pageAlternates(locale, "/faq"),
    robots: { index: true, follow: true },
  };
}

/**
 * Frequently asked questions, on their own page. Answers are shown in full
 * (not collapsed) so the content is directly visible to visitors and crawlers
 * alike — the safest form for search and AI indexing.
 *
 * The same list (content/site.ts → faq.items) feeds both the visible page and
 * the FAQPage structured data, so the two can never drift apart.
 */
export function FaqPage({ locale }: { locale: Locale }) {
  const { faq, site, ui } = getContent(locale);
  const url = `${site.url}${localePath(locale, "/faq")}`;

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${url}#faqpage`,
    name: `${site.fullName} — ${faq.headline}`,
    url,
    inLanguage: localeTags[locale].lang,
    about: { "@id": `${site.url}/#lodging` },
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: site.name, item: `${site.url}${localePath(locale, "/")}` },
      { "@type": "ListItem", position: 2, name: ui.footer.faq, item: url },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([faqJsonLd, breadcrumbJsonLd]),
        }}
      />
      <SiteNav />

      <main>
        <section className="relative overflow-hidden bg-bone pb-10 pt-32 text-center sm:pt-40">
          <Container width="default" className="relative z-10">
            <Headline as="h1" className="text-ink">
              {faq.headline}
            </Headline>
          </Container>
        </section>

        <section className="relative overflow-hidden bg-bone pb-16 sm:pb-20">
          <Container width="default" className="relative z-10">
            <ol className="flex flex-col gap-6">
              {faq.items.map((item) => (
                <li
                  key={item.q}
                  className="grid gap-x-10 gap-y-3 border-t hairline pt-6 sm:grid-cols-12"
                >
                  <div className="flex gap-4 sm:col-span-5">
                    <h2 className="font-sans text-[0.95rem] font-semibold text-ink">
                      {item.q}
                    </h2>
                  </div>
                  <p className="font-sans text-[0.95rem] font-light leading-relaxed text-clay text-pretty whitespace-pre-line sm:col-span-7">
                    {item.a}
                  </p>
                </li>
              ))}
            </ol>
          </Container>
        </section>
      </main>

      <SiteFooter locale={locale} />
      <FloatingActions />
    </>
  );
}
