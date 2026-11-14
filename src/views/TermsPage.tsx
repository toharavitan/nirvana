import type { Metadata } from "next";

import { SiteFooter } from "@/components/sections/SiteFooter";
import { Container } from "@/components/ui/Container";
import { Eyebrow, Headline, Lead } from "@/components/ui/Typography";
import { Decor } from "@/components/ui/Decor";
import { Botanical } from "@/components/ui/Botanical";
import { FloatingActions } from "@/components/ui/FloatingActions";
import { SiteNav } from "@/components/ui/SiteNav";
import { getContent } from "@/content";
import type { Locale } from "@/i18n/config";
import { pageAlternates } from "@/i18n/metadata";

import decorBotanical from "@/assets/botanical-continuous-line-decor-svgrepo-com.svg";
import botanicalSketch from "@/assets/decor/botanical-sketch.jpg";

export function termsMetadata(locale: Locale): Metadata {
  const { meta } = getContent(locale);
  return {
    title: meta.terms.title,
    description: meta.terms.description,
    alternates: pageAlternates(locale, "/terms"),
    robots: { index: true, follow: true },
  };
}

/**
 * Guest policies / house rules, on their own page.
 */
export function TermsPage({ locale }: { locale: Locale }) {
  const { terms } = getContent(locale);

  return (
    <>
      <SiteNav />

      <main>
        <section className="relative overflow-hidden bg-bone pb-16 pt-36 text-center sm:pb-20 sm:pt-52">
          <Decor
            src={decorBotanical}
            className="-right-24 -top-16 size-[520px] rotate-6 sm:size-[620px]"
            color="var(--color-teak)"
            opacity={0.06}
          />
          <Container width="default" className="relative z-10">
            <Eyebrow index="—" className="justify-center">
              {terms.eyebrow}
            </Eyebrow>
            <Headline as="h1" className="mt-6 text-ink">
              {terms.headline}
            </Headline>
            <Lead className="mx-auto mt-8 max-w-2xl">{terms.lead}</Lead>
          </Container>
        </section>

        <section className="relative overflow-hidden bg-bone pb-28 sm:pb-40">
          <Botanical
            src={botanicalSketch}
            className="bottom-16 right-[-4%] hidden w-56 lg:block xl:w-72"
            opacity={0.6}
          />
          <Container width="default" className="relative z-10">
            <ol className="flex flex-col gap-12 sm:gap-14">
              {terms.sections.map((section, index) => (
                <li
                  key={section.heading}
                  className="grid gap-x-10 gap-y-3 border-t hairline pt-8 sm:grid-cols-12"
                >
                  <div className="flex items-baseline gap-4 sm:col-span-5">
                    <span className="font-sans text-[0.65rem] tracking-[0.22em] text-teak/70">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-display text-2xl font-light text-ink sm:text-[1.75rem]">
                      {section.heading}
                    </h2>
                  </div>
                  <p className="font-sans text-[0.95rem] font-light leading-relaxed text-clay text-pretty sm:col-span-7">
                    {section.body}
                  </p>
                </li>
              ))}
            </ol>

            <p className="mt-16 border-t hairline pt-10 font-display text-xl font-light italic leading-relaxed text-teak sm:text-2xl">
              {terms.closing}
            </p>
          </Container>
        </section>
      </main>

      <SiteFooter locale={locale} />
      <FloatingActions />
    </>
  );
}
