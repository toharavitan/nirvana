import type { Metadata } from "next";

import { SiteFooter } from "@/components/sections/SiteFooter";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Headline, Lead } from "@/components/ui/Typography";
import { Decor } from "@/components/ui/Decor";
import { Botanical } from "@/components/ui/Botanical";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { SiteNav } from "@/components/ui/SiteNav";
import { getContent } from "@/content";
import { fill, localePath, localeTags, type Locale } from "@/i18n/config";
import { pageAlternates } from "@/i18n/metadata";

import decorDrawing from "@/assets/decor-decoration-drawing-svgrepo-com.svg";
import botanicalLeaf from "@/assets/decor/botanical-banana-leaf.jpg";
import botanicalBranch from "@/assets/decor/leaf_right.jpeg";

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
        <section className="relative overflow-hidden bg-bone pb-16 pt-36 text-center sm:pb-20 sm:pt-52">
          <Decor
            src={decorDrawing}
            className="-right-24 -top-16 size-[520px] rotate-6 sm:size-[620px]"
            color="var(--color-teak)"
            opacity={0.06}
          />
          <Container width="default" className="relative z-10">
            <Eyebrow index="—" className="justify-center">
              {faq.eyebrow}
            </Eyebrow>
            <Headline as="h1" className="mt-6 text-ink">
              {faq.headline}
            </Headline>
            <Lead className="mx-auto mt-8 max-w-2xl">{faq.lead}</Lead>
          </Container>
        </section>

        <section className="relative overflow-hidden bg-bone pb-28 sm:pb-40">
          <Botanical
            src={botanicalBranch}
            className="top-[42%] right-[-3%] hidden w-52 lg:block xl:w-64"
            opacity={0.55}
          />
          <Botanical
            src={botanicalLeaf}
            className="bottom-16 left-[-4%] hidden w-56 lg:block xl:w-72"
            opacity={0.6}
          />
          <Container width="default" className="relative z-10">
            <ol className="flex flex-col gap-12 sm:gap-14">
              {faq.items.map((item, index) => (
                <li
                  key={item.q}
                  className="grid gap-x-10 gap-y-3 border-t hairline pt-8 sm:grid-cols-12"
                >
                  <div className="flex gap-4 sm:col-span-5">
                    <span className="mt-1 font-sans text-[0.65rem] tracking-[0.22em] text-teak/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-display text-2xl font-light text-ink sm:text-[1.75rem]">
                      {item.q}
                    </h2>
                  </div>
                  <p className="font-sans text-[0.95rem] font-light leading-relaxed text-clay text-pretty sm:col-span-7">
                    {item.a}
                  </p>
                </li>
              ))}
            </ol>

            <p className="mt-16 border-t hairline pt-10 font-display text-xl font-light italic leading-relaxed text-teak sm:text-2xl">
              {fill(faq.closing, { email: site.contact.email })}
            </p>
          </Container>
        </section>
      </main>

      <SiteFooter locale={locale} />
      <FloatingActions />
    </>
  );
}
