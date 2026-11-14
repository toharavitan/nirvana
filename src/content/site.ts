/**
 * All copy and hard facts for the site, in one place.
 *
 * ─────────────────────────────────────────────────────────────────────────────
 * PLACEHOLDER NOTICE
 *
 * Everything marked `TODO(client)` is a plausible stand-in written to the tone
 * of the brand, not a verified fact. It is confined to this file so replacing
 * it is a single editing pass and never a code change. The rest — materials,
 * layout, setting — is described from the client's own photography and is
 * accurate.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Nirvana",
  fullName: "Nirvana Tamarindo Boutique Villas",
  tagline: "Luxury villas & boutique hotel in Tamarindo, Costa Rica",
  description:
    "Nirvana Villas Tamarindo — a family-owned collection of luxury villas in " +
    "the heart of Tamarindo, Costa Rica. Each private villa has its own pool, " +
    "a short walk from the beach, blending modern architecture with the true " +
    "spirit of Pura Vida.",

  // Canonical origin, used for metadata, canonical URLs and schema.org.
  // TODO(client): confirm the live domain (inferred from the contact email).
  url: "https://nirvanatamarindo.com",

  // Search keywords the brand should rank for — kept here so metadata and
  // structured data draw from one list.
  keywords: [
    "Nirvana Villas Tamarindo",
    "villas in Tamarindo",
    "luxury villas Tamarindo Costa Rica",
    "Tamarindo boutique hotel",
    "private pool villa Tamarindo",
    "Tamarindo vacation rental",
    "Guanacaste villas",
    "villas near Playa Tamarindo",
    "family villas Costa Rica",
    "Pura Vida villas",
  ],

  location: {
    town: "Tamarindo",
    province: "Guanacaste",
    country: "Costa Rica",
    countryCode: "CR",
    // ISO 3166-2 region code for Guanacaste, used in geo meta tags.
    regionCode: "CR-G",
    street: "75X6+555, C. Corona",
    address: "75X6+555, C. Corona, Tamarindo, Guanacaste, Costa Rica",
    // The exact query Google Maps pins — the Plus Code + street, so the map
    // and Street View both centre on the property.
    mapQuery: "75X6+555, C. Corona, Tamarindo, Provincia de Guanacaste, Costa Rica",
    // Decoded from the Plus Code 762P75X6+555 (75X6+555 Tamarindo).
    latitude: 10.297887,
    longitude: -85.839516,
  },

  contact: {
    // TODO(client): confirm the booking email.
    email: "stay@nirvanatamarindo.com",
    phone: "+506 8506 2238",
    whatsapp: "+50685062238",
    airbnb: "https://www.airbnb.com/rooms/53234685",
    whatsappMessage:
      "Hello! We'd like to book a vacation at Nirvana Tamarindo — could you " +
      "share availability and rates?",
    whatsappLabel: "Want to book a vacation?",
  },
} as const;

// ---------------------------------------------------------------------------
// Sections
// ---------------------------------------------------------------------------

export const hero = {
  eyebrow: "Tamarindo · Guanacaste · Costa Rica",
  title: "Nirvana",
  subtitle: "Six private villas, a few streets back from the Pacific.",
  scrollHint: "Scroll to arrive",
  cta: "[ Explore the villas ]",
  // TODO(client): exact coordinates once the street address is confirmed
  coordinates: "10°18′N · 85°50′W",
} as const;

export const threshold = {
  eyebrow: "The arrival",
  headline: "Past the gate, the road goes quiet.",
  body:
    "The property turns inward. One palm walkway runs its length, six villas " +
    "open off it, and nothing passes through. What reaches you from here is " +
    "water, wind in the palms, and not much else.",
} as const;

export const essence = {
  eyebrow: "Introduction",
  headline: "Your private tropical oasis in the heart of Tamarindo.",
  body: [
    "Nirvana Villas is a family-owned collection of luxury villas, " +
      "thoughtfully designed to bring together modern architecture, natural " +
      "beauty, privacy, and comfort.",
    "Surrounded by lush tropical gardens and just a short walk from the " +
      "beach, each villa offers its own private pool and a peaceful space to " +
      "relax, unwind, and enjoy the true essence of Pura Vida. Welcome to " +
      "Nirvana — your home in paradise.",
  ],
  stats: [
    // Verified against the Airbnb listing (airbnb.com/rooms/53234685).
    // TODO(client): confirm total villa count for the whole compound.
    { value: "6", label: "private villas" },
    { value: "6", label: "guests per villa" },
    { value: "7 min", label: "walk to the beach" },
    { value: "4.99", label: "rating · 206 stays" },
  ],
  caption: "The palm walkway, midday",
} as const;

export const villa = {
  eyebrow: "About the villas",
  headline: "Every door opens onto water.",
  intro: [
    "Nirvana Villas is ideally located in the heart of Tamarindo, with " +
      "everything you need just a short walk away — the beach, restaurants, " +
      "cafés, bars, supermarkets, shops, banks, and local services all within " +
      "easy reach. Enjoy the convenience of being close to everything " +
      "Tamarindo has to offer, while coming home to the peaceful, private " +
      "atmosphere of your own tropical oasis.",
    "Each villa is completely private and thoughtfully designed to combine " +
      "modern architecture with relaxed tropical living. High ceilings, large " +
      "windows, abundant natural light, and an elegant blend of wood, " +
      "concrete, and lush greenery create bright, open spaces that feel both " +
      "sophisticated and inviting.",
  ],
  chapters: [
    {
      title: "The bedrooms",
      body:
        "Three of them, each with teak headboards, linen, and its own air " +
        "conditioning. In the master, a wall of glass slides away entirely — " +
        "wake up and the pool is three steps from the bed. Clerestory windows " +
        "run above the wardrobes, so the rooms fill with light without ever " +
        "being overlooked.",
      image: "bedroom-poolside",
    },
    {
      title: "The living room",
      body:
        "High ceilings, a teak roof, porthole windows, and a live-edge table " +
        "cut from a single slab. Large windows carry the light through, and " +
        "wood, concrete, and greenery meet the way they do outside. Deep enough " +
        "to be cool at midday, open enough that you'll spend most of it half " +
        "outside.",
      image: "living-room",
    },
    {
      title: "The kitchen",
      body:
        "Large and fully equipped — marble island, full-size appliances, " +
        "everything you need to cook properly — and a fish market fifteen " +
        "minutes away that makes it worth doing. Or don't. The terrace is right " +
        "there.",
      image: "kitchen",
    },
    {
      title: "The pool",
      body:
        "Yours alone, walled in planting, with a palapa and a daybed at the far " +
        "end for when the sun comes round, and a full outdoor bathroom at hand " +
        "so the day never has to go inside. Lit from within after dark.",
      image: "pool-palapa",
    },
  ],
} as const;

export const details = {
  eyebrow: "The particulars",
  headline: "What's here.",
  // Verified against the Airbnb listing (airbnb.com/rooms/53234685); the
  // room count, outdoor bathroom, A/C layout, TV, towels, toiletries and
  // square-metre figures are from the owner's own description.
  items: [
    { title: "Three bed, three bath", body: "Three spacious bedrooms and three full bathrooms — plus a fourth, outdoor, beside the pool." },
    { title: "Private pool & BBQ", body: "Walled and planted, lit at night, with an outdoor shower." },
    { title: "Full kitchen", body: "Large and fully equipped — marble island, full-size appliances, filtered water and ice." },
    { title: "Air conditioning", body: "Its own unit in each bedroom and across the living and kitchen areas, with ceiling fans throughout." },
    { title: "Wifi & workspace", body: "Reliable high-speed throughout, with a dedicated desk for the days you're half working." },
    { title: "TV & cable", body: "In the living room, for the evenings you'd rather stay in." },
    { title: "Towels & toiletries", body: "Fresh bath and pool towels, and bath products made in Costa Rica by a family business we're glad to support." },
    { title: "Daily housekeeping", body: "An on-site team tidies the villa every morning." },
    { title: "Concierge", body: "Airport transfers, tours and reservations, arranged for you." },
    { title: "Laundry", body: "Washer and dryer inside each villa." },
    { title: "Gated & secure", body: "24/7 security, keypad self check-in, private parking." },
    { title: "Room to spread out", body: "About 240 m² (2,583 sq ft) of private space in all, 160 m² (1,722 sq ft) of it under roof." },
  ],
} as const;

export const location = {
  eyebrow: "Experience Tamarindo",
  headline: "More than a destination — a way of life.",
  body:
    "Tamarindo is a vibrant beach town where tropical nature, warm Pacific " +
    "waters, beautiful sunsets, local culture, and an international community " +
    "come together. Here, life moves at a different rhythm — relaxed, warm, " +
    "and unhurried. Slow down, reconnect, embrace the moment, and experience " +
    "the true spirit of Pura Vida.",
  // Beach and town distances verified against the Airbnb listing.
  // TODO(client): verify Langosta and airport times.
  distances: [
    { label: "Playa Tamarindo", value: "7 min walk" },
    { label: "Shops & restaurants", value: "1 min walk" },
    { label: "Playa Langosta", value: "15 min walk" },
    { label: "Liberia airport (LIR)", value: "1 hr 15 drive" },
  ],
} as const;

export const fieldNotes = {
  eyebrow: "Field notes",
  headline: "Guanacaste keeps its own record.",
  // TODO(client): the second sentence of the first paragraph is a plausible
  // stand-in — confirm whether wild guaria morada is actually still found
  // locally, and name the spot if so. The 1939 date and the 1880s survey are
  // verifiable public fact and safe to keep as written.
  body: [
    "The guaria morada — Costa Rica's national flower since 1939 — is an " +
      "orchid native to this coast, and still turns up wild on old fence " +
      "posts and shade trees around town.",
    "The province was first surveyed in any real detail in the 1880s, when " +
      "Guanacaste's boundary was still being drawn on paper. The coastline it " +
      "traced has changed very little since: the same bay, the same reef " +
      "break, the same run of sand.",
  ],
  caption: "Guanacaste, in fragments",
} as const;

export const inquiry = {
  eyebrow: "Reservations",
  headline: "Come and stay.",
  body:
    "Tell us when you're thinking of coming and how many of you there are, and " +
    "we'll come back with availability and rates.",
  social: "Guest favourite on Airbnb — rated 4.99 across 206 stays.",
  success: {
    headline: "Thank you.",
    body: "We've got it, and we'll be in touch shortly.",
  },
} as const;

export const experiences = {
  // The concierge introduces the page before the menu of experiences.
  concierge: {
    eyebrow: "Nirvana Concierge",
    headline: "More than a service, a personal touch to your stay.",
    body: [
      "Our Nirvana Concierge is here to help you experience the very best of " +
        "Tamarindo and Costa Rica, taking care of the details so you can simply " +
        "enjoy every moment.",
      "From sunset catamarans, surfing and adventure tours to private chefs, " +
        "in-villa massages, hidden beaches, nature experiences and airport " +
        "transfers, we can help create a stay that feels entirely your own.",
    ],
    tagline: "Your stay. Your experience. Your Pura Vida.",
  },

  eyebrow: "Experiences",
  headline: "Discover Costa Rica, your way.",
  intro:
    "From ocean adventures and tropical wildlife to waterfalls, volcanoes and " +
    "unforgettable sunsets, Costa Rica is yours to explore. Our Nirvana " +
    "Concierge can help you discover and arrange carefully selected " +
    "experiences throughout Tamarindo and beyond — making every part of your " +
    "stay effortless.",

  // `page` is the 1-based page in the concierge guide each experience opens to.
  // TODO(client): adjust if the guide's page order changes.
  menu: [
    {
      category: "Ocean",
      items: [
        { name: "Surfing", page: 4 },
        { name: "Catamaran", page: 10 },
        { name: "Private Yacht", page: 10 },
        { name: "Snorkeling", page: 11 },
        { name: "Scuba Diving", page: 12 },
      ],
    },
    {
      category: "Adventure",
      items: [
        { name: "ATV", page: 8 },
        { name: "UTV", page: 8 },
        { name: "Zip Line", page: 9 },
        { name: "River Tubing", page: 14 },
        { name: "Horseback Riding", page: 7 },
      ],
    },
    {
      category: "Nature",
      items: [
        { name: "Rio Celeste", page: 17 },
        { name: "Waterfalls", page: 17 },
        { name: "Sloths", page: 18 },
        { name: "Wildlife", page: 19 },
        { name: "Tamarindo Estuary", page: 6 },
      ],
    },
    {
      category: "Volcano & Rainforest",
      items: [
        { name: "Rincón de la Vieja", page: 13 },
        { name: "Hot Springs", page: 13 },
        { name: "Mud Baths", page: 13 },
        { name: "Hanging Bridges", page: 15 },
      ],
    },
    {
      category: "Wellness",
      items: [
        { name: "In-Villa Massage", page: 5 },
        { name: "Relaxation", page: 5 },
        { name: "Wellness", page: 5 },
      ],
    },
    {
      category: "Explore",
      items: [
        { name: "Nearby Beaches", page: 3 },
        { name: "Private Transportation", page: 2 },
        { name: "Golf Cart Rental", page: 2 },
      ],
    },
  ],

  closing: {
    headline: "Let us create your experience.",
    body:
      "Contact our concierge to discover more experiences and plan your stay.",
    // The full concierge guide of everything we arrange.
    // TODO(client): this is a temporary Google Drive link — replace it with the
    // final guide once the organised folder of activities is ready.
    guideLabel: "Explore all experiences",
    guideUrl:
      "https://drive.google.com/file/d/1FRC7_vWeAnR_i_WGnuQRmMNzwUToxPnx/view",
    contactLabel: "Contact the concierge",
  },
} as const;

// ---------------------------------------------------------------------------
// Reviews
//
// Real guest reviews, pulled from the Airbnb listing (airbnb.com/rooms/53234685)
// in the guests' original English. The aggregate (rating / count / badge) is
// what Airbnb showed on 2026-09-18 — refresh it periodically. This is a curated
// selection shown in an on-site pop-up; the full set is linked out to Airbnb.
// TODO(client): top up this list from time to time, and update the aggregate.
// ---------------------------------------------------------------------------
export const reviews = {
  eyebrow: "Reviews",
  headline: "What guests say.",
  rating: "4.99",
  count: 206,
  badge: "Guest favourite",
  // Airbnb's own line: top 10% of homes, by ratings, reviews and reliability.
  distinction: "Top 10% of homes on Airbnb",
  url: site.contact.airbnb,
  allUrl: "https://www.airbnb.com/rooms/53234685/reviews",
  items: [
    {
      name: "Kiera",
      location: "New City, New York",
      date: "September 2026",
      text:
        "Absolutely loved this place! The villa was beautiful and so close to " +
        "the beach and amazing restaurants and bars. Our host was so helpful " +
        "and helped with booking all our excursions and recommended great " +
        "restaurants and things to do in the area. Would highly recommend and " +
        "would stay here again!",
    },
    {
      name: "Andrea",
      location: "New York, New York",
      date: "August 2026",
      text:
        "Loved our time staying at Nirvana Villas! As a group of 3 girls " +
        "staying alone, felt very safe and the team is so nice and responsive! " +
        "Thank you!!",
    },
    {
      name: "Susanne",
      location: "Airbnb guest of 12 years",
      date: "August 2026",
      text:
        "We very much enjoyed our 4 nights at Nirvana Villas. Everything was " +
        "as pictured. The location is walking distance to the beach and shops " +
        "and restaurants. The hosts helped us with organizing a day trip and " +
        "provided us with great recommendations for restaurants. We enjoyed " +
        "the villa and the pool.",
    },
    {
      name: "Carina",
      location: "Airbnb guest of 4 years",
      date: "August 2026",
      text:
        "We had a fantastic time at Nirvana Villas. The place is even better " +
        "than in the photos. The designer of the villa thought of every " +
        "little detail — huge space, very functional, amazing pool with a " +
        "large area to sit, covered from rain. The daily cleaning service was " +
        "a huge bonus also. This is the most professionally managed property " +
        "we have ever stayed in.",
    },
    {
      name: "JoDina",
      location: "Everett, Washington",
      date: "August 2026",
      text:
        "Such a gem in the heart of Tamarindo. Steps from everything you need " +
        "to enjoy your stay. The house and pool are stunning. I highly " +
        "recommend staying at Nirvana. You will not regret it!",
    },
    {
      name: "Irene",
      location: "Miami Shores, Florida",
      date: "July 2026",
      text:
        "The villa was above and beyond our expectations. Beautifully designed " +
        "with careful attention to every detail. The location was excellent — " +
        "walking distance to the beach, restaurants, shops, etc. Our hosts " +
        "were friendly and helpful, providing great recommendations to beach " +
        "clubs and restaurants. We will definitely come back again.",
    },
    {
      name: "Chris",
      location: "Airbnb guest of 5 years",
      date: "July 2026",
      text:
        "Our stay was amazing! The pictures do not do these villas justice. " +
        "The villa itself was perfect, clean and opened to a beautiful " +
        "landscaped pool, which was a hit for our family. The villas were " +
        "close enough to town without all the noise, as was described, but the " +
        "service from the hosts was top notch and made our experience here in " +
        "Tamarindo even better. Highly recommend this place to any and everyone.",
    },
    {
      name: "Jennifer",
      location: "Fredericksburg, Virginia",
      date: "June 2026",
      text:
        "This was our third time staying at Nirvana and it feels like a home " +
        "now. We're always so impressed by the level of service and kindness " +
        "we receive. They set up multiple excursions for us as well as our " +
        "transportation to and from the airport, and have great local " +
        "recommendations. A team comes daily to tidy up around the villa and " +
        "pool. I didn't lift a finger from the moment I arrived at the airport " +
        "to the moment we departed. The location is amazing — not in the " +
        "middle of all the hustle and bustle of Tamarindo, but simply around " +
        "the corner, so it's quite a bit more peaceful. It's truly a dream " +
        "spot. I can't wait to return.",
    },
    {
      name: "Daniel",
      location: "Airbnb guest of 3 years",
      date: "June 2026",
      text:
        "The Nirvana Villas were absolutely incredible. The property is " +
        "impeccable, with easy access to the beach, Tamarindo's best dining, " +
        "and great nightlife. I highly recommend staying at Nirvana if you're " +
        "making the trip!",
    },
    {
      name: "Ryan",
      location: "Jacksonville Beach, Florida",
      date: "May 2026",
      text:
        "This place is amazing. The place itself is like a work of art. Every " +
        "detail seemed to have been thought out. Super close to some good " +
        "restaurants and walkable to the beach and all of Tamarindo. The hosts " +
        "are amazing and very helpful. Stayed with young kids who had a blast. " +
        "10/10 would definitely stay again.",
    },
    {
      name: "Vernon",
      location: "Niagara-on-the-Lake, Canada",
      date: "May 2026",
      text:
        "Amazing stay and experience at this beautiful oasis in the heart of " +
        "Tamarindo! Our hosts were always responsive and friendly, arranging " +
        "local adventures including airport transport and surfing. Would " +
        "definitely recommend and would return!",
    },
    {
      name: "Alexander",
      location: "Chicago, Illinois",
      date: "July 2026",
      text:
        "Loved staying here! Great location, super clean, extremely friendly. " +
        "10/10.",
    },
  ],
} as const;

// ---------------------------------------------------------------------------
// Concierge guide
//
// The printed experiences guide, shown on-site as a page-flip "magazine" rather
// than an outbound PDF link. Pages live in /public/guide as page-01.webp …
// page-NN.webp, rasterised from the source PDF (~1200px, WebP, ~140KB each).
// TODO(client): when the guide is updated, re-export the pages and adjust
// pageCount; downloadUrl still points at the original Google Drive PDF.
// ---------------------------------------------------------------------------
export const guide = {
  title: "What to do while visiting Tamarindo",
  subtitle: "The Nirvana experiences guide",
  pageCount: 20,
  pathBase: "/guide/page-",
  downloadUrl:
    "https://drive.google.com/file/d/1FRC7_vWeAnR_i_WGnuQRmMNzwUToxPnx/view",
} as const;

// The House Manual, shown on-site as the same page-flip book. Pages live in
// /public/manual as page-01.webp … page-NN.webp; the download link points at
// the original PDF in /public/pdfs.
export const manual = {
  title: "House Manual",
  subtitle: "Nirvana Villas Tamarindo",
  pageCount: 28,
  pathBase: "/manual/page-",
  downloadUrl: "/pdfs/nirvana-house-manual.pdf",
} as const;

// ---------------------------------------------------------------------------
// The individual villas
//
// All share the /villas page, one row each at /villas#<slug> (the old
// /villas/<slug> pages redirect there). The sixth carries a name, Almendro,
// rather than a number.
// TODO(client): give villas 01–05 their real names, and per-villa copy/photos.
// Right now every villa page shares the same room, amenity and gallery content.
// ---------------------------------------------------------------------------
export const villas = [
  { slug: "villa-01", label: "Villa 01", name: "Villa 01", number: "01", image: "pool-villa-day", guests: 6 },
  { slug: "villa-02", label: "Villa 02", name: "Villa 02", number: "02", image: "terrace-pool", guests: 6 },
  { slug: "villa-03", label: "Villa 03", name: "Villa 03", number: "03", image: "bedroom-poolside", guests: 6 },
  { slug: "villa-04", label: "Villa 04", name: "Villa 04", number: "04", image: "indoor-outdoor", guests: 6 },
  { slug: "villa-05", label: "Villa 05", name: "Villa 05", number: "05", image: "pool-palapa", guests: 6 },
  { slug: "almendro", label: "Almendro", name: "Almendro", number: "06", image: "pool-dusk", guests: 8 },
] as const;

// ---------------------------------------------------------------------------
// Home page sections whose copy used to live in their components
// ---------------------------------------------------------------------------

export const moments = {
  eyebrow: "Tamarindo",
  headline: "A few moments.",
  // In the order of the photos in Moments.tsx.
  captions: ["In town", "The wildlife", "Waterfalls", "The surf", "The Pacific"],
} as const;

export const shoreline = {
  eyebrow: "The shoreline",
  headline: "The Pacific, a short walk from the gate.",
  body:
    "Playa Tamarindo curves for two kilometres along the bay — the town’s surf " +
    "break, calm swimming water, and a sunset over the ocean most evenings. " +
    "From Nirvana it is a short, shaded walk: leave the villa in flip‑flops " +
    "and you are on the sand before the ice in your glass has melted.",
  imageAlt: "Aerial view of Playa Tamarindo — the bay, golden sand and the Pacific",
} as const;

export const map = {
  eyebrow: "Find us",
  headline: "On the map.",
  viewLabel: "Map view",
  mapTab: "Map",
  streetTab: "Street View",
  mapTitle: "Map of Nirvana Villas, Tamarindo",
  streetTitle: "Street view near Nirvana Villas, Tamarindo",
  consent:
    "The interactive map is served by Google Maps, which may set its own " +
    "cookies. Load it to see the location on the map.",
  load: "Load the map",
  openFallback: "Or open in Google Maps",
  open: "Open in Google Maps",
} as const;

// ---------------------------------------------------------------------------
// Interface text — buttons, labels, form fields, dialogs
//
// `{name}`-style placeholders are filled in by the component.
// ---------------------------------------------------------------------------
export const ui = {
  nav: {
    villas: "Villas",
    concierge: "Concierge",
    faq: "FAQ",
    tamarindo: "Tamarindo",
    // The reservation page is switched off for now (see app/*/reservation).
    reservation: "Reservation",
    bookYourStay: "Book your stay",
    // The same button on narrow phones, where the full label may not fit.
    bookShort: "Book your stay",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    backToTop: "{name} — back to top",
    home: "{name} — home",
    language: "Language",
  },
  essence: { figure: "Fig. 01" },
  location: { imageAlt: "A misty green forested valley" },
  experiences: {
    whatsappMessage:
      "Hello! We'd love the Nirvana Concierge's help planning experiences for our stay.",
    openInGuide: "{name} — open in the guide",
    mapAlt: "Map of the Republic of Costa Rica, drawn in 1889",
  },
  inquiry: {
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@example.com",
    villa: "Villa",
    villaPlaceholder: "Which villa would you like?",
    notSure: "Not sure yet",
    guests: "Guests",
    guestsPlaceholder: "How many of you?",
    message: "Anything else",
    messagePlaceholder: "Occasion, questions, anything we should know",
    send: "Send inquiry",
    sending: "Sending…",
    errorName: "Please give us a name.",
    errorEmail: "That email address doesn't look right.",
    errorGeneric: "Something went wrong. Please try again.",
    errorNetwork:
      "We couldn't reach the server. Please check your connection and try again.",
  },
  calendar: {
    label: "Your dates",
    placeholder: "Select your arrival and departure",
  },
  reviews: {
    dialogLabel: "Guest reviews — rated {rating} from {count} stays",
    countLabel: "{count} reviews",
    close: "Close reviews",
    readAll: "Read all {count} reviews on Airbnb",
    originalLanguage: "",
  },
  guideBook: {
    dialogLabel: "{title} — flip-through guide",
    close: "Close guide",
    previous: "Previous page",
    next: "Next page",
    pageAlt: "{title} — page {n}",
    download: "Download PDF",
  },
  whatsapp: { messageUs: "Message us on WhatsApp" },
  availability: { label: "Check availability" },
  footer: {
    info: "Info",
    faq: "FAQ",
    terms: "Terms & Conditions",
    privacy: "Privacy Policy",
    accessibility: "Accessibility",
    houseManual: "House Manual",
    contact: "Contact",
    bookOnAirbnb: "Book on Airbnb",
    property: "The property",
    rights: "All rights reserved.",
    operatedBy: "Proudly operated by",
  },
} as const;

// ---------------------------------------------------------------------------
// Page titles and descriptions (browser tab, search results, link previews)
// ---------------------------------------------------------------------------
export const meta = {
  // The site-wide default title, and the suffix every page title gets.
  defaultTitle: "Nirvana Tamarindo Boutique Villas — Luxury Villas in Tamarindo, Costa Rica",
  ogTitle: "Nirvana Tamarindo Boutique Villas — Luxury Villas in Tamarindo",
  titleSuffix: "Nirvana Tamarindo",
  ogImageAlt: "Nirvana Tamarindo Boutique Villas, Tamarindo, Costa Rica",
  slogan: "Your home in paradise.",
  villas: {
    title: "Our Villas in Tamarindo",
    description:
      "The six private villas of Nirvana Tamarindo — each with its own pool, " +
      "three bedrooms and a short walk to Playa Tamarindo, Guanacaste, Costa Rica.",
  },
  experiences: {
    title: "Concierge",
    description:
      "The Nirvana Concierge — ocean, adventure, nature, volcano, wellness and " +
      "more, arranged across Tamarindo and beyond so your stay feels effortless.",
  },
  tamarindo: {
    title: "Tamarindo",
    description:
      "Tamarindo, Guanacaste — the beach, the seasons, how to get here from " +
      "Liberia and San José airports, and what there is to do nearby.",
  },
  reservation: {
    title: "Reservation",
    description:
      "Reserve your stay at Nirvana Villas Tamarindo — tell us your dates and " +
      "party size and we'll come back with availability and rates.",
  },
  faq: {
    title: "Frequently Asked Questions",
    description:
      "Answers to common questions about staying at Nirvana Villas Tamarindo — " +
      "location, villas and pools, check-in times, booking, amenities, the " +
      "concierge, getting here from Liberia airport, and house policies.",
  },
  terms: {
    title: "Terms & Conditions",
    description: "Guest policies and house rules for a stay at Nirvana Villas Tamarindo.",
  },
  privacy: {
    title: "Privacy Policy",
    description:
      "How Nirvana Villas Tamarindo collects, uses and protects the information " +
      "you share when enquiring about a stay.",
  },
  accessibility: {
    title: "Accessibility",
    description:
      "Our commitment to keeping the Nirvana Villas Tamarindo website usable for " +
      "everyone, and how to reach us if something gets in your way.",
  },
} as const;

// ---------------------------------------------------------------------------
// The Tamarindo page
//
// Built only from facts stated elsewhere on the site (the FAQ's seasons and
// airports, the location distances, the concierge's experiences).
// ---------------------------------------------------------------------------
export const tamarindoPage = {
  eyebrow: "Tamarindo",
  headline: "A beach town with its own rhythm.",
  lead:
    "Tamarindo sits on the Pacific coast of Guanacaste, in Costa Rica's " +
    "northwest — a vibrant beach town where tropical nature, warm water, " +
    "sunsets over the ocean, local culture and an international community " +
    "come together. Life here moves at a different pace: relaxed, warm and " +
    "unhurried.",
  seasons: {
    eyebrow: "When to come",
    headline: "Warm all year.",
    items: [
      {
        name: "Dry season",
        months: "Roughly December – April",
        body: "Clear skies and the most sunshine of the year.",
      },
      {
        name: "Green season",
        months: "May – November",
        body: "Lush landscapes, fewer crowds and short afternoon showers.",
      },
    ],
    note: "The surf is good in every season.",
  },
  gettingHere: {
    eyebrow: "Getting here",
    headline: "Closer than you'd think.",
    airports: [
      { name: "Liberia — Daniel Oduber Quirós (LIR)", value: "About 75 minutes by road" },
      { name: "San José — Juan Santamaría (SJO)", value: "About 4–5 hours by road" },
    ],
    transfer:
      "Our concierge can arrange a private airport transfer, so a driver is " +
      "waiting for you when you land.",
    fromVillas: "From the villas",
  },
  thingsToDo: {
    eyebrow: "Things to do",
    headline: "Ocean, forest and volcano, close by.",
    body:
      "Surf lessons, sunset catamarans, snorkelling and diving, ziplines, the " +
      "Tamarindo Estuary, the hot springs and waterfalls around Rincón de la " +
      "Vieja — our concierge can arrange all of it.",
    cta: "See what the concierge arranges",
  },
} as const;

// ---------------------------------------------------------------------------
// The villas page
// ---------------------------------------------------------------------------
export const villasPage = {
  eyebrow: "The villas",
  headline: "Our villas.",
  lead:
    "A family-owned collection in the heart of Tamarindo — each villa completely " +
    "private, with its own pool, three bedrooms and a short walk to the beach.",
  rowEyebrow: "Nirvana Villas",
  // TODO(client): per-villa copy — every villa shares this text for now.
  blurb:
    "A completely private villa in the heart of Tamarindo — its own walled pool " +
    "and BBQ, three bedrooms and three full bathrooms, and an outdoor bathroom " +
    "beside the water. Playa Tamarindo is a seven-minute walk.",
  facts: "Sleeps {guests} · 3 bedrooms · 3 baths · Private pool",
  viewAmenities: "View amenities",
  stayHere: "Stay here",
  photosLabel: "{name} photos",
  previousPhoto: "Previous {name} photo",
  nextPhoto: "Next {name} photo",
  photoAlt: "{name} at Nirvana Tamarindo — view {n}",
} as const;

// ---------------------------------------------------------------------------
// FAQ
//
// Plain question/answer pairs: the same list feeds the visible page and the
// FAQPage structured data. Every answer is grounded in the property facts
// above; nothing here invents a price or a policy.
// ---------------------------------------------------------------------------
export const faq = {
  eyebrow: "Good to know",
  headline: "Frequently Asked Questions",
  lead:
    "Everything guests usually ask before a stay — where we are, how the villas " +
    "work, and what to expect once you arrive.",
  closing: "Still have a question? Write to us at {email} — we answer personally.",
  items: [
    {
      q: "Where is Nirvana Villas Tamarindo located?",
      a:
        `Nirvana Villas is in the heart of ${site.location.town}, ` +
        `${site.location.province}, ${site.location.country}, at ` +
        `${site.location.address}. The property sits a few quiet streets back ` +
        "from Playa Tamarindo, a short walk from the beach, restaurants and the " +
        "town centre.",
    },
    {
      q: "How many villas are there, and how many guests can each one sleep?",
      a:
        "There are six private villas. Five of them — Villa 01 through Villa 05 " +
        "— each sleep up to 6 guests, with three bedrooms and three bathrooms. " +
        "The largest, Almendro, sleeps up to 8 guests. The whole collection can " +
        "be booked together for larger groups and events.",
    },
    {
      q: "Does each villa have its own private pool?",
      a:
        "Yes. Every villa has its own private pool, surrounded by lush tropical " +
        "gardens, so your outdoor space is never shared with other guests.",
    },
    {
      q: "What are the check-in and check-out times?",
      a:
        "Check-in is from 3:00 PM and check-out is by 10:00 AM. If you need an " +
        "early check-in or late check-out, ask our concierge in advance and we " +
        "will do our best to accommodate it around other stays.",
    },
    {
      q: "How do I book a stay at Nirvana Villas?",
      a:
        `You can book directly on our Airbnb listing, email us at ${site.contact.email}, ` +
        `or message us on WhatsApp at ${site.contact.phone}. We are happy to ` +
        "help you choose the right villa for your group.",
    },
    {
      q: "How far is the beach?",
      a:
        "Playa Tamarindo is a short walk away — just a few streets from the " +
        "property gate. It is one of Guanacaste's best-known surf and swimming " +
        "beaches, with sunsets over the Pacific most evenings.",
    },
    {
      q: "How do I get to Nirvana Villas from the airport?",
      a:
        "The nearest international airport is Daniel Oduber Quirós International " +
        "Airport (LIR) in Liberia, roughly a 75-minute drive away. Juan " +
        "Santamaría International Airport (SJO) near San José is about four to " +
        "five hours by road. Our concierge can arrange a private airport " +
        "transfer so a driver is waiting for you on arrival.",
    },
    {
      q: "Is the property good for families with children?",
      a:
        "Very much so. Nirvana is a family-owned collection designed for " +
        "families, with spacious villas, private pools and a gated, car-free " +
        "walkway through the property. Children must be supervised by an adult " +
        "at all times in and around the pools.",
    },
    {
      q: "What amenities are included in each villa?",
      a:
        "Each villa includes a private pool, air conditioning, free high-speed " +
        "WiFi, a fully equipped kitchen, a washer and dryer, and one designated " +
        "parking space within the property. Daily housekeeping, concierge " +
        "service and beach access are part of every stay.",
    },
    {
      q: "Is daily housekeeping included?",
      a:
        "Yes. A daily cleaning service is provided between 9:00 AM and 12:00 PM. " +
        "The team refreshes the bedrooms and bathrooms, tidies the living spaces " +
        "and kitchen, washes any dishes left in the sink, removes the trash and " +
        "lightly cleans the villa each day. Additional cleaning can be arranged " +
        "during your stay whenever possible, and extra fees may apply depending " +
        "on the request.",
    },
    {
      q: "Is there a cleaning fee?",
      a:
        "Yes. A one-time $95 cleaning fee is added to each reservation. It " +
        "supports the daily housekeeping that keeps your villa fresh, clean and " +
        "comfortable throughout your stay.",
    },
    {
      q: "Is parking available?",
      a:
        "Yes. Each villa comes with one designated parking space within the " +
        "gated property.",
    },
    {
      q: "Is the WiFi fast enough to work remotely?",
      a:
        "Yes. Every villa has free high-speed WiFi suitable for remote work and " +
        "video calls, making Nirvana a comfortable base for a longer working " +
        "stay in Tamarindo.",
    },
    {
      q: "Can the concierge arrange activities and tours?",
      a:
        "Yes. Our concierge can arrange the full range of Guanacaste " +
        "experiences — surfing lessons, catamaran and yacht days, snorkelling " +
        "and scuba, horseback riding, ATV tours, ziplining, wildlife and sloth " +
        "spotting, hot springs, waterfalls and more — and can book them before " +
        "or during your stay. The on-site Experiences guide has the full list.",
    },
    {
      q: "What languages does your team speak?",
      a: "Our team speaks both English and Spanish.",
    },
    {
      q: "Are pets allowed?",
      a:
        "No. Pets are not permitted anywhere on the property. Unauthorised pets " +
        "may result in a $500 fee.",
    },
    {
      q: "Is smoking allowed?",
      a:
        "No. Smoking, candles and incense are strictly prohibited inside the " +
        "villas. Smoking indoors results in a $500 fee and immediate " +
        "termination of the stay.",
    },
    {
      q: "Are parties or events allowed?",
      a:
        "No. Parties, events and large gatherings are strictly prohibited, and " +
        "only guests registered on the reservation are permitted on the " +
        "property. Quiet hours run from 10:00 PM to 7:00 AM out of respect for " +
        "other guests and neighbours.",
    },
    {
      q: "When is the best time of year to visit Tamarindo?",
      a:
        "Tamarindo is warm and tropical year-round. The dry season runs roughly " +
        "December to April with the most sunshine, while the green season from " +
        "May to November brings lush landscapes, fewer crowds and short " +
        "afternoon showers. The surf is good in every season.",
    },
    {
      q: "How well reviewed is Nirvana Villas?",
      a:
        `Guests rate Nirvana Villas ${reviews.rating} out of 5 across ` +
        `${reviews.count} stays, consistently praising the privacy, the pools, ` +
        "the cleanliness and the walkable location near the beach.",
    },
  ],
} as const;

// ---------------------------------------------------------------------------
// Legal pages
// ---------------------------------------------------------------------------
export const terms = {
  eyebrow: "Guest policies",
  headline: "Terms and Conditions",
  lead:
    "A few house rules that keep every villa — and every stay — as peaceful and " +
    "private as it should be.",
  sections: [
    {
      heading: "Smoking, candles & incense",
      body:
        "Smoking, candles, and incense are strictly prohibited inside the villa. " +
        "Smoking inside the villa will result in a $500 fee and immediate " +
        "termination of the stay.",
    },
    {
      heading: "Pets",
      body:
        "Pets are not permitted on the property. Unauthorized pets may result in " +
        "a $500 fee.",
    },
    {
      heading: "Quiet hours",
      body:
        "Quiet hours are from 10:00 PM to 7:00 AM. Please be considerate of other " +
        "guests and our neighbors by keeping noise and music at a respectful " +
        "level.",
    },
    {
      heading: "Parties & events",
      body:
        "Parties, events, and large gatherings are strictly prohibited. Violation " +
        "of this policy will result in immediate termination of the stay.",
    },
    {
      heading: "Registered guests only",
      body:
        "Only guests registered on the reservation are permitted on the property. " +
        "Outside visitors and unregistered guests are not allowed. This policy is " +
        "in place for the safety, privacy, and comfort of everyone staying at " +
        "Nirvana Villas.",
    },
    {
      heading: "Towels & linens",
      body:
        "Bath towels and linens must remain inside the villa. Pool/beach towels " +
        "are provided for use during your stay. A $25 replacement fee will apply " +
        "for each lost or damaged towel.",
    },
    {
      heading: "Damages",
      body:
        "Any damage to the villa must be reported to the Nirvana Villas team " +
        "immediately.",
    },
    {
      heading: "Illegal activity",
      body:
        "Illegal activity of any kind is strictly prohibited on the property and " +
        "will result in immediate termination of the stay.",
    },
    {
      heading: "Air conditioning",
      body:
        "Please turn off the air conditioning when leaving the villa and keep " +
        "doors and windows closed while the AC is in use.",
    },
    {
      heading: "Pool safety",
      body:
        "Use of the pool is at your own risk. Glass is not permitted in or around " +
        "the pool area. Children must be supervised by an adult at all times " +
        "while using or being near the pool.",
    },
    {
      heading: "Septic system",
      body:
        "Our villas use a septic system. Please do not flush toilet paper, wipes, " +
        "feminine hygiene products, or any other sanitary products down the " +
        "toilets. Please dispose of these items in the waste bins provided in " +
        "each bathroom.",
    },
  ],
  closing:
    "Thank you for helping us care for our villas and for respecting the comfort " +
    "and privacy of everyone at Nirvana Villas.",
} as const;

export const privacy = {
  eyebrow: "Legal",
  headline: "Privacy Policy",
  lead: "What we collect when you enquire about a stay, and how we look after it.",
  sections: [
    {
      heading: "Who we are",
      body:
        "Nirvana Villas Tamarindo (“Nirvana”, “we”, “us”) operates this website " +
        "to present our villas and to receive reservation enquiries. This policy " +
        "explains what information we collect and how we handle it. " +
        "TODO(client): add the legal entity name and registered address.",
    },
    {
      heading: "Information we collect",
      body:
        "When you send a reservation enquiry we collect the details you provide " +
        "in the form: your name, email address, the villa you're interested in, " +
        "your arrival and departure dates, the number of guests, and any message " +
        "you add. We do not ask for payment details on this website.",
    },
    {
      heading: "How we use your information",
      body:
        "We use these details only to respond to your enquiry, check " +
        "availability, and help arrange your stay. We do not sell or rent your " +
        "personal information to anyone.",
    },
    {
      heading: "How it's shared",
      body:
        "Enquiries are delivered to our own booking and concierge team through a " +
        "secured connection. We share your information with service providers " +
        "only as needed to respond to you and manage your stay, and only to the " +
        "extent required to do so.",
    },
    {
      heading: "Third-party services",
      body:
        "Some links and features take you to services with their own privacy " +
        "policies — booking on Airbnb, messaging us on WhatsApp, and the guide " +
        "hosted on Google Drive. The site also uses Google Fonts for typography " +
        "and is served through our hosting provider. We don't control how those " +
        "third parties process data on their platforms.",
    },
    {
      heading: "Cookies & analytics",
      body:
        "This website does not set advertising or cross-site tracking cookies, " +
        "and our own visitor analytics are cookieless. Your browser may store " +
        "small preferences needed for the site to work. The interactive location " +
        "map is provided by Google Maps and only loads after you choose to load " +
        "it; doing so may set Google's own cookies, so we leave that choice to " +
        "you. TODO(client): update this section if analytics or marketing tools " +
        "are added later.",
    },
    {
      heading: "Data retention",
      body:
        "We keep enquiry details for as long as needed to respond to you and to " +
        "keep a record of bookings, then delete or anonymise them. " +
        "TODO(client): confirm a specific retention period.",
    },
    {
      heading: "Your rights",
      body:
        "You may ask us to access, correct, or delete the personal information " +
        "you've shared with us. Contact us at the email below and we'll help.",
    },
    {
      heading: "Children's privacy",
      body:
        "This website is intended for adults planning a stay. We do not knowingly " +
        "collect personal information from children.",
    },
    {
      heading: "Changes to this policy",
      body:
        "We may update this policy from time to time. Any changes will be posted " +
        "on this page.",
    },
  ],
  // The email address follows this line.
  closing: "Questions about your privacy? Write to us at",
} as const;

export const accessibility = {
  eyebrow: "Legal",
  headline: "Accessibility",
  lead: "Keeping this site usable for everyone — and how to reach us if it falls short.",
  figures: {
    entranceAlt: "A tape measure showing the width of the guest entrance threshold",
    entranceCaption: "Guest entrance wider than 32 inches",
    pathAlt: "A lit, level paved path leading to the guest entrance",
    pathCaption: "A lit, level path to the guest entrance",
  },
  sections: [
    {
      heading: "Our commitment",
      body:
        "We want everyone to be able to explore our villas and plan a stay, " +
        "whatever device or assistive technology they use. We aim to meet the " +
        "spirit of the WCAG 2.1 AA guidelines and to keep improving.",
    },
    {
      heading: "What we've done",
      body:
        "The site is built with meaningful headings and landmarks, is navigable " +
        "by keyboard, and gives images descriptive alternative text. Colours are " +
        "chosen for readable contrast, and the layout adapts to small screens " +
        "and to zooming in.",
    },
    {
      heading: "Motion & animation",
      body:
        "If your device is set to reduce motion, the site honours that — " +
        "scroll-driven and decorative animations are eased off so the content " +
        "stays calm and still.",
    },
    {
      heading: "Known limitations",
      body:
        "A few features rely on visuals: the concierge guide is presented as a " +
        "page-turning book, so a plain PDF version is linked alongside it, and " +
        "some external tools (such as Airbnb) follow their own accessibility " +
        "standards once you leave our site.",
    },
    {
      heading: "Need a hand?",
      body:
        "If anything on this site gets in your way, or you'd like help planning " +
        "a reservation another way, please contact us — we're glad to assist by " +
        "email, phone or WhatsApp.",
    },
    {
      heading: "Ongoing work",
      body:
        "Accessibility is never finished. We review the site as we add to it and " +
        "welcome feedback that helps us do better.",
    },
  ],
  // The email address follows this line.
  closing: "Reach us at",
} as const;

/**
 * Everything above, as one bundle. The Spanish copy (site.es.ts) overrides the
 * text in this bundle and inherits everything else — image keys, links,
 * numbers — so a fact only ever needs changing here.
 */
export const content = {
  site,
  hero,
  threshold,
  essence,
  villa,
  details,
  location,
  fieldNotes,
  inquiry,
  experiences,
  reviews,
  guide,
  manual,
  villas,
  moments,
  shoreline,
  map,
  ui,
  meta,
  villasPage,
  tamarindoPage,
  faq,
  terms,
  privacy,
  accessibility,
} as const;
