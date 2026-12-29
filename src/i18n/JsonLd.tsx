import { getContent } from "@/content";

import { localePath, type Locale } from "./config";

/** A schema.org block. `<` is escaped so no text can close the script tag. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Home → this page, for the trail search engines show above a result. */
export function Breadcrumbs({ locale, path, name }: { locale: Locale; path: string; name: string }) {
  const { site } = getContent(locale);
  const url = (p: string) => `${site.url}${localePath(locale, p)}`.replace(/\/$/, "");
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: site.name, item: url("/") },
          { "@type": "ListItem", position: 2, name, item: url(path) },
        ],
      }}
    />
  );
}
