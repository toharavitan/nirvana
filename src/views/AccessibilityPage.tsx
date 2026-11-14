import type { Metadata } from "next";
import Image from "next/image";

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

import decorBotanic from "@/assets/beautiful-beauty-botanic-svgrepo-com.svg";
import botanicalVine from "@/assets/decor/botanical-vine.jpg";
import accessEntrance from "@/assets/decor/access-entrance.webp";
import accessPath from "@/assets/decor/access-path.webp";

export function accessibilityMetadata(locale: Locale): Metadata {
  const { meta } = getContent(locale);
  return {
    title: meta.accessibility.title,
    description: meta.accessibility.description,
    alternates: pageAlternates(locale, "/accessibility"),
    robots: { index: true, follow: true },
  };
}

/**
 * Accessibility statement. Describes measures the site genuinely takes
 * (semantics, keyboard use, alt text, reduced-motion support, responsive
 * zoom) and how to get help.
 */
export function AccessibilityPage({ locale }: { locale: Locale }) {
  const { accessibility, site } = getContent(locale);
  const { figures } = accessibility;

  return (
    <>
      <SiteNav />

      <main>
        <section className="relative overflow-hidden bg-bone pb-16 pt-36 sm:pb-20 sm:pt-52">
          <Decor
            src={decorBotanic}
            className="-right-20 -top-12 size-[460px] sm:size-[560px]"
            color="var(--color-teak)"
            opacity={0.06}
          />
          <Container width="default" className="relative z-10">
            <Eyebrow index="—">{accessibility.eyebrow}</Eyebrow>
            <Headline as="h1" className="mt-6 text-ink">
              {accessibility.headline}
            </Headline>
            <Lead className="mt-8 max-w-2xl">{accessibility.lead}</Lead>
          </Container>
        </section>

        <section className="bg-bone pb-20 sm:pb-28">
          <Container width="default">
            <div className="grid gap-4 sm:grid-cols-2 sm:gap-6">
              <figure>
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-limestone">
                  <Image
                    src={accessEntrance}
                    alt={figures.entranceAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 font-sans text-[0.65rem] uppercase tracking-[0.22em] text-stone">
                  {figures.entranceCaption}
                </figcaption>
              </figure>

              <figure>
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-limestone">
                  <Image
                    src={accessPath}
                    alt={figures.pathAlt}
                    fill
                    sizes="(max-width: 640px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-3 font-sans text-[0.65rem] uppercase tracking-[0.22em] text-stone">
                  {figures.pathCaption}
                </figcaption>
              </figure>
            </div>
          </Container>
        </section>

        <section className="relative overflow-hidden bg-bone pb-28 sm:pb-40">
          <Botanical
            src={botanicalVine}
            className="bottom-16 right-[-4%] hidden w-60 lg:block xl:w-72"
            opacity={0.55}
          />
          <Container width="default" className="relative z-10">
            <ol className="flex flex-col gap-12 sm:gap-14">
              {accessibility.sections.map((section, index) => (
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

            <p className="mt-16 border-t hairline pt-10 font-sans text-[0.95rem] font-light leading-relaxed text-clay">
              {accessibility.closing}{" "}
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
