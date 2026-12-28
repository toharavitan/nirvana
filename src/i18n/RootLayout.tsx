import type { Metadata, Viewport } from "next";
import { Dancing_Script, Poppins } from "next/font/google";
import Script from "next/script";
import type { ReactNode } from "react";

import { SmoothScrollProvider } from "@leadstrikes/motion-engine";

import { getContent } from "@/content";

import { localePath, localeTags, type Locale } from "./config";
import { LocaleProvider } from "./LocaleProvider";
import { pageAlternates } from "./metadata";

import "@/app/globals.css";

// Cloudflare Web Analytics — privacy-friendly and cookieless (no consent
// banner needed). Set NEXT_PUBLIC_CF_BEACON_TOKEN to the site token from the
// Cloudflare dashboard (Analytics & Logs → Web Analytics) to switch it on;
// with no token set, nothing loads. See .env.example.
const cfBeaconToken = process.env.NEXT_PUBLIC_CF_BEACON_TOKEN;

// Poppins stands in for Sendero's body face (Sofia Pro) — a warm geometric
// sans that carries the same airy, light-weight register. Weights kept lean to
// match the delicate feel the design already leans on (font-light everywhere).
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  display: "swap",
});

// Only for "Pura Vida" in the home page's welcome, so it is not preloaded.
const dancingScript = Dancing_Script({
  variable: "--font-dancing-script",
  subsets: ["latin"],
  display: "swap",
  preload: false,
});

const ogImage = "/images/pool-dusk.webp";

export const viewport: Viewport = {
  themeColor: "#111111",
};

export function rootMetadata(locale: Locale): Metadata {
  const { site, meta } = getContent(locale);
  return {
    metadataBase: new URL(site.url),
    title: {
      default: meta.defaultTitle,
      template: `%s — ${meta.titleSuffix}`,
    },
    description: site.description,
    keywords: [...site.keywords],
    applicationName: site.fullName,
    alternates: pageAlternates(locale, "/"),
    openGraph: {
      title: meta.ogTitle,
      description: site.description,
      url: localePath(locale, "/"),
      siteName: site.fullName,
      type: "website",
      locale: localeTags[locale].og,
      alternateLocale: Object.values(localeTags)
        .map((t) => t.og)
        .filter((og) => og !== localeTags[locale].og),
      images: [{ url: ogImage, alt: meta.ogImageAlt }],
    },
    twitter: {
      card: "summary_large_image",
      title: meta.ogTitle,
      description: site.description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large" },
    },
    // Classic geo tags — help local/GEO discovery pin the site to Tamarindo.
    other: {
      "geo.region": site.location.regionCode,
      "geo.placename": `${site.location.town}, ${site.location.province}, ${site.location.country}`,
      "geo.position": `${site.location.latitude};${site.location.longitude}`,
      ICBM: `${site.location.latitude}, ${site.location.longitude}`,
    },
  };
}

/**
 * schema.org LodgingBusiness/Resort and WebSite — the structured record that
 * ties the site to Tamarindo (address + geo coordinates), to villas and to the
 * hotel/lodging category, with the real Airbnb rating. Rendered as JSON-LD on
 * every page, in the page's language.
 */
function structuredData(locale: Locale) {
  const { site, reviews, villas, meta, ui } = getContent(locale);
  const home = `${site.url}${localePath(locale, "/")}`.replace(/\/$/, "");

  const lodging = {
    "@context": "https://schema.org",
    "@type": ["Resort", "LodgingBusiness"],
    "@id": `${site.url}/#lodging`,
    name: site.fullName,
    alternateName: "Nirvana Villas Tamarindo",
    description: site.description,
    url: home,
    image: [`${site.url}${ogImage}`],
    email: site.contact.email,
    telephone: site.contact.phone,
    priceRange: "$$$",
    currenciesAccepted: "USD",
    knowsLanguage: ["en", "es"],
    numberOfRooms: villas.length,
    checkinTime: "15:00",
    checkoutTime: "10:00",
    petsAllowed: false,
    smokingAllowed: false,
    slogan: meta.slogan,
    keywords: site.keywords.join(", "),
    address: {
      "@type": "PostalAddress",
      streetAddress: site.location.street,
      addressLocality: site.location.town,
      addressRegion: site.location.province,
      addressCountry: site.location.countryCode,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: site.location.latitude,
      longitude: site.location.longitude,
    },
    hasMap: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.location.mapQuery)}`,
    areaServed: `${site.location.town}, ${site.location.province}, ${site.location.country}`,
    amenityFeature: [
      "Private pool",
      "Air conditioning",
      "Free high-speed WiFi",
      "Fully equipped kitchen",
      "Beach access",
      "Daily housekeeping",
      "Concierge service",
      "Private parking",
    ].map((name) => ({
      "@type": "LocationFeatureSpecification",
      name,
      value: true,
    })),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: reviews.rating,
      reviewCount: reviews.count,
      bestRating: "5",
    },
    review: reviews.items.slice(0, 3).map((r) => ({
      "@type": "Review",
      author: { "@type": "Person", name: r.name },
      datePublished: r.date,
      reviewRating: { "@type": "Rating", ratingValue: "5", bestRating: "5" },
      reviewBody: r.text,
      inLanguage: "en",
    })),
    containsPlace: villas.map((v) => ({
      "@type": "Accommodation",
      name: v.name,
      url: `${site.url}${localePath(locale, `/villas#${v.slug}`)}`,
      accommodationCategory: "Villa",
      numberOfBedrooms: 3,
      occupancy: { "@type": "QuantitativeValue", maxValue: v.guests, unitText: "guests" },
    })),
    potentialAction: {
      "@type": "ReserveAction",
      target: site.contact.airbnb,
      name: ui.nav.bookYourStay,
    },
    sameAs: [site.contact.airbnb],
  };

  const website = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    url: home,
    name: site.fullName,
    alternateName: site.name,
    description: site.description,
    inLanguage: localeTags[locale].lang,
    publisher: { "@id": `${site.url}/#lodging` },
  };

  return [website, lodging];
}

/** The <html> shell shared by the English and Spanish root layouts. */
export function RootLayout({ locale, children }: { locale: Locale; children: ReactNode }) {
  return (
    <html
      lang={localeTags[locale].lang}
      className={`${poppins.variable} ${dancingScript.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/*
          Entrance animations start from opacity 0. Without this the server HTML
          paints at full opacity for a frame before GSAP takes over, which reads
          as a flash. Setting the flag here — synchronously, before first paint —
          lets globals.css hide those elements, and the class is only ever added
          when scripting is available, so content can never be stranded hidden.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js')`,
          }}
        />
        {/* Structured data: the website and the local lodging business. */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData(locale)),
          }}
        />
      </head>
      <body className="bg-bone text-ink">
        <LocaleProvider locale={locale}>
          <SmoothScrollProvider>{children}</SmoothScrollProvider>
        </LocaleProvider>

        {/* Cloudflare Web Analytics beacon — loads only when a token is set. */}
        {cfBeaconToken ? (
          <Script
            src="https://static.cloudflareinsights.com/beacon.min.js"
            strategy="afterInteractive"
            data-cf-beacon={`{"token": "${cfBeaconToken}"}`}
          />
        ) : null}
      </body>
    </html>
  );
}
