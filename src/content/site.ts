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
    // Confirmed with the client (website brief, Nov 2026).
    email: "stay@nirvanavillastamarindo.com",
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

// The client's own welcome text, from their website brief.
export const essence = {
  headline: "Welcome to Nirvana Villas",
  body: [
    "We are a family-owned collection of luxury villas in the heart of " +
      "Tamarindo, created to offer the perfect balance of comfort and " +
      "relaxation. Surrounded by tropical gardens, our villas combine modern " +
      "architecture with the natural warmth of wood and concrete, creating a " +
      "peaceful and elegant oasis designed for your perfect vacation.",
    "Every detail has been thoughtfully considered to create a memorable " +
      "stay, where you can slow down, unwind, and experience the true spirit " +
      "of Pura Vida. We warmly welcome you to Nirvana Villas and hope your " +
      "stay with us will be both enjoyable and comfortable.",
  ],
  signoff: "Welcome to Nirvana. Welcome to Pura Vida.",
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
    { label: "Playa Tamarindo", value: "8 min walk" },
    { label: "Shops & restaurants", value: "1 min walk" },
    { label: "Playa Langosta", value: "15 min walk" },
    { label: "Liberia airport (LIR)", value: "1.5 hr drive" },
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
  headline: "What to do while visiting Tamarindo",
  intro:
    "From ocean adventures to tropical wildlife, waterfalls, volcanoes and unforgettable sunsets, Costa Rica is yours to explore. Our Nirvana concierge team can help you discover and arrange carefully selected experiences in Tamarindo and beyond, making every part of your stay effortless.",
  // The activities in the client's concierge book, in its order. No prices, at
  // the client's request. `image` picks the photo in Experiences.tsx, `page`
  // is where the activity is in the concierge book (`guide` below).
  activities: [
    {
      image: "transportation",
      page: 2,
      title: "Private Transportation",
      body: "We arrange private transportation to and from the villas, from Liberia, San José and Tamarindo airports. Send us your flight details and we'll take care of the rest.",
      includes: "",
    },
    {
      image: "golf-cart",
      page: 2,
      title: "Golf Cart Rental",
      body: "A convenient way to explore the town.",
      includes: "",
    },
    {
      image: "northern-beaches",
      page: 3,
      title: "Northern Beaches Trip",
      body: "Visit Brasilito, Flamingo, Penca, Conchal and Potrero beaches, with the freedom to explore each one at your own pace.",
      includes: "Half-day tour · Pick-up & drop-off · Water, beer, sodas & snacks",
    },
    {
      image: "surfing",
      page: 4,
      title: "Surfing Lessons",
      body: "A must-do in town. Private, semi-private and group classes for beginners and experienced surfers, scheduled around the tide.",
      includes: "2-hour class · Certified instructor · Surfboard, rash guard & water",
    },
    {
      image: "massage",
      page: 5,
      title: "Massage at the Villa",
      body: "Relaxing, deep tissue, reflexology, hot stones or bamboo, with a certified professional massage therapist, without leaving the villa.",
      includes: "",
    },
    {
      image: "estuary",
      page: 6,
      title: "Tamarindo Estuary Boat Tour",
      body: "Experience nature up close: monkeys, crocodiles, vibrant birds and much more.",
      includes: "2-hour tour · Pick-up & drop-off · Local bilingual guide · Water & fruit",
    },
    {
      image: "horseback",
      page: 7,
      title: "Horseback Riding",
      body: "Ride along Tamarindo beach, or choose the longer tour through beach and forest.",
      includes: "1 or 2-hour tour · Tour guide",
    },
    {
      image: "atv",
      page: 8,
      title: "ATV & UTV Tour",
      body: "Head out to Puerto Viejo and Playa Real, with a stop for swimming or snorkeling. It can also be combined with the zip line.",
      includes: "2 to 2.5-hour tour · Pick-up & drop-off · Tour guide, water & fruit",
    },
    {
      image: "zip-line",
      page: 8,
      title: "Zip Line",
      body: "A thrilling outdoor adventure: glide along cables through the forest and enjoy stunning views.",
      includes: "1.5 to 2-hour tour · Pick-up & drop-off · Bilingual guide · 7 zip lines",
    },
    {
      image: "boat",
      page: 10,
      title: "Morning or Sunset Boat Tour",
      body: "The beauty of Tamarindo's coastal waters and nearby beaches, on a private yacht, a private catamaran or a shared catamaran.",
      includes: "5-hour tour · Snorkeling · Open bar · Lunch or snacks",
    },
    {
      image: "snorkeling",
      page: 11,
      title: "Snorkeling at Las Catalinas",
      body: "One of the finest spots in Guanacaste for snorkeling, with reef fish, spotted eagle rays, sea turtles and coral.",
      includes: "5-hour tour · Pick-up & drop-off · Bilingual instructor · Equipment",
    },
    {
      image: "scuba",
      page: 12,
      title: "Scuba Diving at Las Catalinas",
      body: "World-renowned dive sites and diverse sea life, from dolphins and sea turtles to manta rays and reef sharks. For beginners and certified divers.",
      includes: "5-hour tour · Bilingual instructor · Equipment · Water, fruit & snacks",
    },
    {
      image: "rincon",
      page: 13,
      title: "Rincón de la Vieja Volcano & National Park",
      body: "Hike to the Oropendola Waterfall for a refreshing swim, then relax in the hot springs and mud bath at Río Negro. Choose the adventure or the relaxing version.",
      includes: "Full-day tour · Pick-up & drop-off · Costa Rican lunch · Bilingual guide",
    },
    {
      image: "la-leona",
      page: 14,
      title: "La Leona Waterfall & Tubing",
      body: "A hike along the celeste waters of Río Blanco, through caves and canyons, to the cave that houses La Leona Waterfall, followed by river tubing.",
      includes: "Full-day tour · Pick-up & drop-off · Costa Rican lunch · Bilingual guide",
    },
    {
      image: "buena-vista",
      page: 15,
      title: "Buena Vista Adventure Combo",
      body: "Zip line, jungle waterslide, hanging bridges, horseback riding, a waterfall, hot springs and mud bath, all at Rincón de la Vieja.",
      includes: "Full-day tour · Pick-up & drop-off · Costa Rican lunch · Bilingual guide",
    },
    {
      image: "guachipelin",
      page: 16,
      title: "Guachipelín Mega Combo",
      body: "Zip line over the Río Blanco canyon, horseback riding, river tubing, hot springs in Río Negro and a volcanic mud bath.",
      includes: "Full-day tour · Pick-up & drop-off · Costa Rican lunch · Bilingual guide",
    },
    {
      image: "rio-celeste",
      page: 17,
      title: "Río Celeste & Llanos del Cortez Waterfall",
      body: "A rainforest hike to the striking turquoise waters of Río Celeste, then a swim at the Llanos del Cortez Waterfall.",
      includes: "Full-day tour · Pick-up & drop-off · Costa Rican lunch · Bilingual guide",
    },
    {
      image: "sloth",
      page: 18,
      title: "Río Celeste & Sloth Sanctuary",
      body: "Hike to Río Celeste, then visit the Jungle Life Sloth Sanctuary to see sloths, frogs, birds and flowers up close.",
      includes: "Full-day tour · Pick-up & drop-off · Costa Rican lunch · Bilingual guide",
    },
    {
      image: "llanos",
      page: 19,
      title: "Llanos del Cortez Waterfall & Sloth Sanctuary",
      body: "Breathtaking views and a refreshing swim at the waterfall, followed by a visit to the Jungle Life Sloth Sanctuary.",
      includes: "Full-day tour · Pick-up & drop-off · Costa Rican lunch · Bilingual guide",
    },
  ],
  // How the page groups the activities above: `lead` gets the large picture,
  // `items` the cards beside or below it. Both name an activity's `image`.
  chapters: [
    {
      id: "water",
      title: "On the water",
      lead: "boat",
      items: ["surfing", "snorkeling", "scuba", "estuary"],
    },
    {
      id: "land",
      title: "Beach and forest",
      lead: "horseback",
      items: ["northern-beaches", "atv", "zip-line"],
    },
    {
      id: "day-trips",
      title: "Full-day trips",
      lead: "rio-celeste",
      items: ["rincon", "la-leona", "buena-vista", "guachipelin", "sloth", "llanos"],
    },
    {
      id: "villa",
      title: "At the villa and around town",
      lead: "",
      items: ["massage", "transportation", "golf-cart"],
    },
  ],
  // Opens the concierge guide (`guide` below) as a page-turning book.
  openBook: "Open the concierge book",
  contact: {
    headline: "Contact our concierge team",
    body: "Tell us what you have in mind, or ask us for more information. We'll help you plan it.",
    email: "Email us",
    whatsapp: "Write on WhatsApp",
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
  eyebrow: "Guest experiences",
  headline: "What guests say.",
  // The six shown on the home page, by name, in this order.
  featured: ["Carina", "Irene", "Kiera", "Ryan", "Susanne", "Vernon"],
  ratingLabel: "{rating} rating · {count} stays on Airbnb",
  rating: "4.99",
  count: 206,
  badge: "Guest favourite",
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
// /villas/<slug> pages redirect there). Per the client: villas are numbered
// plainly ("Villa 1", "#1" — never "01"), and the sixth, Almendro, is its own
// collection — its row reads "Almendro Villas" where the others read
// "Nirvana Villas", and it carries no number. The slugs keep their old
// zero-padded form so existing links still land.
// TODO(client): Almendro's bedroom/bathroom counts — it sleeps 8, so the
// shared "3 bedrooms · 3 bathrooms" line may not be right for it.
// ---------------------------------------------------------------------------
export const villas = [
  { slug: "villa-01", label: "Villa 1", name: "Villa 1", number: "1", collection: "nirvana", image: "pool-villa-day", guests: 6 },
  { slug: "villa-02", label: "Villa 2", name: "Villa 2", number: "2", collection: "nirvana", image: "terrace-pool", guests: 6 },
  { slug: "villa-03", label: "Villa 3", name: "Villa 3", number: "3", collection: "nirvana", image: "bedroom-poolside", guests: 6 },
  { slug: "villa-04", label: "Villa 4", name: "Villa 4", number: "4", collection: "nirvana", image: "indoor-outdoor", guests: 6 },
  { slug: "villa-05", label: "Villa 5", name: "Villa 5", number: "5", collection: "nirvana", image: "pool-palapa", guests: 6 },
  { slug: "almendro", label: "Almendro", name: "Almendro", number: "", collection: "almendro", image: "pool-dusk", guests: 8 },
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

// The two marks in the footer, each with its location under it.
export const footerBrands = {
  nirvana: ["Corona St, Tamarindo", "Guanacaste, Costa Rica"],
  almendro: ["Vascos St, Tamarindo", "Guanacaste, Costa Rica"],
} as const;

export const map = {
  headline: "On the map",
  // Both houses, by the names of their own Google Maps listings, so each pin
  // is the real one. The addresses are the footer's.
  places: [
    { brand: "nirvana", name: "Nirvana Boutique Villas", query: "Nirvana Boutique Villas, Tamarindo, Costa Rica" },
    { brand: "almendro", name: "Almendro Boutique Villa", query: "Almendro Boutique Villa, Tamarindo, Costa Rica" },
  ],
  mapTitle: "Map showing {name}",
  consent:
    "The interactive maps are served by Google Maps, which may set its own " +
    "cookies. Load them to see where our villas are.",
  load: "Load the maps",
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
    // Set under the logo in the bar.
    logoLine: "Tamarindo",
    // The reservation page is switched off for now (see app/*/reservation).
    reservation: "Reservation",
    bookYourStay: "Book your stay",
    // The same button on narrow phones, where the full label may not fit.
    bookShort: "Book",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    backToTop: "{name} — back to top",
    home: "{name} — home",
    language: "Language",
  },
  location: { imageAlt: "A misty green forested valley" },
  experiences: {
    whatsappMessage:
      "Hello! We'd love the Nirvana Concierge's help planning experiences for our stay.",
    viewAndBook: "View and book",
    openInBook: "{title}: view and book in the concierge book",
    book: "Book {title}",
    bookMessage:
      "Hello! We'd like to book: {title}.\nDate:\nNumber of people:",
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
    showAll: "Show more reviews",
    previous: "Previous review",
    next: "Next review",
    pause: "Pause the reviews",
    play: "Play the reviews",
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
  cookies: {
    label: "Cookies",
    body: "We'd like to show you where our villas are on Google Maps, which may set Google's cookies. Is that OK?",
    accept: "Accept",
    decline: "Decline",
    // In the footer; brings the question back.
    settings: "Cookie settings",
  },
  footer: {
    info: "Info",
    faq: "FAQ",
    terms: "Terms & Conditions",
    privacy: "Privacy Policy",
    accessibility: "Accessibility",
    houseManual: "House Manual",
    contact: "Contact",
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
  // Kept near 155 characters, about what a search result shows.
  description:
    "Family-owned luxury villas in the heart of Tamarindo, Costa Rica. Six private " +
    "villas, each with its own pool, a short walk from the beach.",
  titleSuffix: "Nirvana Tamarindo",
  ogImageAlt: "Nirvana Tamarindo Boutique Villas, Tamarindo, Costa Rica",
  slogan: "Your home in paradise.",
  villas: {
    title: "Private Pool Villas in Tamarindo",
    description:
      "Six private villas in Tamarindo, Costa Rica, each with its own pool, for six " +
      "to eight guests, an eight-minute walk from the beach.",
  },
  experiences: {
    title: "Tamarindo Tours & Concierge",
    description:
      "Surfing, boat trips, zip lines, Río Celeste, volcano day trips and massages at " +
      "the villa: tours from Tamarindo, arranged for you by the Nirvana concierge.",
  },
  tamarindo: {
    title: "Tamarindo, Costa Rica: Town & Beaches",
    description:
      "Get to know Tamarindo, Costa Rica: the surf town by the sea and the beaches " +
      "around it, from Playa Langosta and Playa Grande to Conchal and Las Catalinas.",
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
      "Check-in times, cancellations, parking, getting here and what's nearby: answers " +
      "to common questions about staying at Nirvana Tamarindo.",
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
// The client's text (Dec 2026): the article, then the beaches as a grid of
// pictures whose descriptions open in place, then the map. `**…**` marks the
// lines the client set in bold.
// The beach photos are the client's own, one per slug (see BeachGrid.tsx).
// ---------------------------------------------------------------------------
export const tamarindoPage = {
  title: "Tamarindo",
  titleRest: "& the pura vida lifestyle",
  paragraphs: [
    "It began as a fishing village. Then the surfers found it, and the rest is history.",
    "Today, Tamarindo is a small town by the sea with a big personality. The jungle is never far, green is everywhere, howler monkeys in the trees, birdsong at sunrise and the ocean at the end of every road.",
    "Tamarindo Bay is one of the best places to learn how to surf, with soft, friendly waves that make it a great choice for beginners and families. For experienced surfers, a whole coastline of waves is waiting nearby, from Playa Langosta to Playa Grande to Playa Avellanas. Whatever your level, there's a wave in Tamarindo with your name on it.",
    "But what really makes this place special is its people. They come from every corner of the world, each with their own language and story, and somehow they all find common ground. It's a town where every table is a mix of accents and every conversation starts with a smile. Strangers become neighbors, and neighbors become friends, often over a shared cocktail at sunset.",
    "And perhaps the best way to understand life here is through two words: Pura Vida.",
    "You'll hear them everywhere in Costa Rica. They can mean hello, thank you, or simply that all is good. But it's more than an expression. It's a way of looking at life: appreciating what you have, making time for people, staying close to nature and enjoying the little things.",
    "So while you're here, take your time. Explore the beaches, swim in the ocean, and discover your own meaning of Pura Vida.",
  ],
  panoramaAlt: "Tamarindo bay from the air, with the town, the estuary and Playa Grande beyond",
  beaches: {
    title: "Beaches Around",
    open: "Read about {name}",
    close: "Close",
    items: [
      {
        slug: "langosta",
        name: "Playa Langosta",
        paragraphs: [
          "Just south of Tamarindo, Playa Langosta is a quieter, more natural stretch of coast. Golden sand, rocky shoreline and Pacific sunsets make it feel peaceful and untouched, yet it's only minutes from town.",
          "It's also known for its surf. The left and right breaks attract intermediate and experienced surfers, while the rocks, reef and stronger currents make it less suited to beginners and call for extra care when swimming.",
          "Not a surfer? Bring a book and find a spot in the shade of the trees along the sand. It's an easy escape from the buzz of Tamarindo.",
          "**Come for the surf, stay for the sunset. Langosta is one of Tamarindo's most beautiful escapes.**",
        ],
      },
      {
        slug: "grande",
        name: "Playa Grande",
        paragraphs: [
          "Wide, wild and beautifully natural, Playa Grande is part of Las Baulas National Marine Park and one of the region's best-known surf beaches.",
          "Its long stretch of sand and protected surroundings make it ideal for beach walks, quiet time and nature. The consistent waves attract experienced surfers, while strong currents can make swimming challenging.",
          "Playa Grande is also a protected nesting site for leatherback sea turtles, and turtle watching is possible only on guided tours during nesting season.",
          "From Tamarindo, a small taxi boat can take you across the estuary in just a few minutes, depending on the tide. You can also get here by car.",
          "**Raw, open and shaped by the Pacific, Playa Grande is one of the coast's true classics.**",
        ],
      },
      {
        slug: "avellanas",
        name: "Playa Avellanas",
        paragraphs: [
          "About 30 minutes south of Tamarindo, Playa Avellanas is a wide stretch of light sand, shady trees and unspoiled coastline, with mangroves just behind the beach. The barefoot, relaxed atmosphere makes it perfect for a long walk, a lazy hour in the shade, or a whole day by the ocean.",
          "It's also one of the area's favorite surf spots. Several breaks along the beach offer something for every level, from gentle waves for beginners to fast, powerful surf for experienced riders, including the famous Little Hawaii.",
          "There's no town here, just nature, good waves and sunsets worth staying for.",
          "**Natural, laid-back and made for long beach days, Avellanas captures the easygoing spirit of Costa Rica's Pacific coast.**",
        ],
      },
      {
        slug: "catalinas",
        name: "Las Catalinas",
        paragraphs: [
          "About 45 minutes north of Tamarindo, Las Catalinas is a beautifully designed coastal town set between the Pacific and the tropical dry forest of Guanacaste. Mediterranean-inspired architecture, charming plazas and ocean views give it a character unlike anywhere else on the coast, and with no cars allowed in the center, you explore it all on foot.",
          "The town sits on Playa Danta, a calm, sheltered bay that's perfect for swimming, kayaking and paddle-boarding. In the hills behind, you will find hiking and mountain biking trails through the forest with beautiful views of the coastline. From the beach, you can also see the Santa Catalina Islands, well known for diving.",
          "Spend the day wandering the streets, browsing the shops, exploring the trails or relaxing on the beach.",
          "**With nature, architecture and an easy coastal lifestyle all in one place, Las Catalinas makes a wonderful day trip from Tamarindo.**",
          "On the way, Playa Flamingo is worth a stop. Its marina is a lovely spot for coffee or a light bite, with views of the boats and the Pacific.",
          "A little different from anywhere else on the coast, and well worth the drive.",
        ],
      },
      {
        slug: "conchal",
        name: "Playa Conchal",
        paragraphs: [
          "Famous for its turquoise water and a shoreline made of millions of tiny shell fragments, Playa Conchal is one of Guanacaste's most recognizable beaches. Its name comes from the Spanish word concha, meaning shell, and the crushed shells give parts of the beach their distinctive look and texture.",
          "The water is clear and calm, ideal for swimming and snorkeling. Surrounded by tropical greenery, it has everything you want from a classic Guanacaste beach day: warm water, sunshine and a shoreline like no other.",
          "Turquoise water, a shore made of shells. Conchal is Guanacaste at its most beautiful.",
        ],
      },
      {
        slug: "piratas",
        name: "Bahía de los Piratas",
        paragraphs: [
          "Also known as Playa Real, but called Bahía de los Piratas by locals, this secluded beach is about 35 minutes from Tamarindo. Surrounded by nature and usually quieter than the area's better-known beaches, it's a lovely place for swimming, snorkeling and relaxing by the sea.",
          "Its most distinctive feature is the small island just offshore. At low tide, you can cross the rocky shore to the island and explore its little cave, a mini adventure that gives Piratas much of its character. Check the tide before you go and head back before the water rises. Water shoes are a must.",
          "**Secluded, natural and a little adventurous, Bahía de los Piratas is one of the area's hidden gems.**",
        ],
      },
      {
        slug: "minas",
        name: "Playa Minas",
        paragraphs: [
          "Also known as Playa Zapotillal, Playa Minas is a secluded, undeveloped beach about 30 minutes from Tamarindo, far from the busier beach towns. With light sand, clear blue water and shade beneath the trees, it's the perfect place to slow down and discover a quieter side of Guanacaste.",
          "A small trail near the beach leads up to Punta Sabana, with panoramic views along the coast to Playa Conchal and Playa Flamingo. It's a short detour and a lovely way to see this part of Guanacaste from above.",
          "The road here is unpaved and rough, so a high-clearance vehicle is recommended, especially in the green season. There are no facilities at the beach, and currents can be strong, so bring everything you need for the day and swim with care.",
          "Far from the crowds and beautifully untouched, Playa Minas is for those who want to get a little farther away from it all.",
        ],
      },
      {
        slug: "negra",
        name: "Playa Negra",
        paragraphs: [
          "About 30 minutes south of Tamarindo, Playa Negra is one of Costa Rica's best-known surf beaches. Despite its name, the sand is not black. Light sand, a rocky coastline and powerful Pacific waves give it a raw, natural character all its own.",
          "The real draw is the surf. Made famous by the cult film The Endless Summer II, its right-hand reef break produces fast, powerful waves and impressive barrels, attracting intermediate and experienced surfers from around the world.",
          "Even if you don't surf, Negra is worth a visit for its laid-back atmosphere and the chance to watch the surfers from the beach. Because of the reef and rocks, swim with care.",
          "Raw, relaxed and built around one great wave, Playa Negra is a true piece of Guanacaste surf history.",
        ],
      },
    ],
  },
} as const;

// ---------------------------------------------------------------------------
// The villas page
// ---------------------------------------------------------------------------
export const villasPage = {
  // The page opens straight on the villas (the client asked for no
  // introduction); this heading is kept for search and screen readers only.
  headline: "Our villas",
  rowEyebrow: { nirvana: "Nirvana Villas", almendro: "Almendro Villas" },
  facts: "{guests} guests · 3 bedrooms · 3 bathrooms · Private pool",
  // From the client's house manual, FAQ and terms.
  thingsToKnow: "Things to know",
  know: [
    { title: "Check-in / check-out", lines: ["Check-in from 3:00 PM", "Check-out at 10:00 AM"] },
    {
      title: "Parking",
      lines: [
        "Each villa has one designated parking space.",
        "Additional vehicles can park on the street, next to the complex entrance.",
        "Keep the car locked and remove all valuables.",
      ],
    },
    {
      title: "Location",
      lines: [
        "Corona St, Tamarindo, Guanacaste.",
        "Google Maps or Waze: Nirvana Boutique Villas.",
        "8-minute walk to the beach; 3 minutes to the supermarket, bank and pharmacy.",
      ],
    },
    {
      title: "House rules",
      lines: [
        "No smoking, candles or incense inside the villa",
        "No pets",
        "Quiet hours from 10:00 PM to 7:00 AM",
        "No parties or events",
        "Registered guests only",
        "Children must be supervised at the pool; no glass in the pool area",
      ],
    },
  ],
  allRules: "All terms and conditions",
  viewAmenities: "View amenities",
  // The client's amenities list. The first line takes the villa's own
  // guest count.
  amenities: [
    "Up to {guests} guests",
    "Master room — king-size bed, en-suite bathroom, walk-in closet and safe",
    "Mini master — queen-size bed, en-suite bathroom, closet and a private balcony overlooking a small garden",
    "Middle room — king-size bed, closet and a large floating window facing a private garden (full bathroom just down the hall)",
    "Local bath products",
    "Premium linens and towels",
    "Fresh bath and pool towels",
    "Individually controlled AC units",
    "Ceiling fans",
    "Reliable high-speed Wi-Fi",
    "Blackout curtains",
    "Fully equipped kitchen",
    "Dining table",
    "Filtered drinking water and ice",
    "Living room with a large sofa",
    "Smart TV",
    "Board games",
    "Private pool with outdoor furniture and daybeds",
    "Outdoor shower",
    "Charcoal BBQ",
    "Washer, dryer & laundry detergent",
  ],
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
  headline: "Frequently Asked Questions",
  // The client's own questions and answers, in the client's order (Dec 2026).
  // Line breaks inside an answer are kept on the page.
  items: [
    { q: "What time is check-in?", a: "3:00 PM." },
    { q: "What time is check-out?", a: "10:00 AM." },
    {
      q: "Can I check in early?",
      a:
        "Early check-in is subject to villa availability, whether we have " +
        "guests checking out on the day of your arrival, and our cleaning " +
        "schedule. We will do our best to accommodate your request whenever " +
        "possible.",
    },
    {
      q: "Is late check-out possible?",
      a:
        "Late check-out is subject to villa availability, whether we have " +
        "guests checking in on the day of your departure, and our cleaning " +
        "schedule. Late check-out at 12:00 PM or later is subject to an " +
        "additional fee. We will do our best to accommodate your request " +
        "whenever possible.",
    },
    {
      q: "What are your cancellation policies?",
      a:
        "If the reservation is canceled or modified within 30 days of the " +
        "arrival date, 100% of the reservation will be charged.\n" +
        "Please note that 100% of the total amount of the reservation will be " +
        "charged in the case of a no-show.",
    },
    {
      q: "How do I make a reservation?",
      a:
        "You are welcome to make a reservation on our website by clicking " +
        "“Book your stay” in the top right corner, or by sending us an email " +
        `at ${site.contact.email}.`,
    },
    {
      q: "What's your address?",
      a:
        "Corona St, Guanacaste Province, Tamarindo.\n" +
        "You can find us on Google Maps or Waze as: Nirvana Boutique Villas.",
    },
    {
      q: "Are pets allowed?",
      a:
        "Our villas are pet-free, and we do not allow pets on the property. " +
        "Thank you for your understanding.",
    },
    {
      q: "What if I have a service dog?",
      a:
        "Guests traveling with a service dog are kindly asked to inform us in " +
        "advance and provide any documentation required by applicable law.",
    },
    {
      q: "Is there parking available?",
      a:
        "Each villa has one designated parking space. If you have an " +
        "additional vehicle, street parking is available next to the complex " +
        "entrance.",
    },
    {
      q: "Is smoking permitted in the villas?",
      a:
        "Smoking is strictly prohibited inside the villas. Guests may smoke in " +
        "the outdoor patio areas, including the poolside terrace and back " +
        "patio. We kindly ask that all doors and windows remain closed while " +
        "smoking outside to prevent smoke and odors from entering the villa.",
    },
    {
      q: "Is Wi-Fi available in the villa?",
      a: "Yes, all our villas are equipped with complimentary high-speed Wi-Fi, available throughout the villa.",
    },
    {
      q: "Is it easy to get around Tamarindo without a car?",
      a:
        "Yes! Tamarindo is a small, walkable town, and our villas are " +
        "conveniently located within walking distance of the beach, " +
        "restaurants, shops, and local services. Exploring Tamarindo on foot " +
        "is easy and enjoyable, so a car is not necessary during your stay.",
    },
    { q: "How far are we from the beach?", a: "An 8-minute walk from our villas." },
    {
      q: "Which airport should I fly into?",
      a:
        "Liberia Airport is a 1.5-hour drive to Nirvana Villas.\n" +
        "San José Airport is a 5-hour drive to Nirvana Villas.",
    },
    {
      q: "Can you help me arrange transportation?",
      a:
        "Yes, we are happy to arrange transportation to and from our villas. " +
        `Please contact our concierge team at ${site.contact.email} for ` +
        "assistance with your transportation needs.",
    },
    {
      q: "Are domestic flights available?",
      a: "Yes! Domestic flights are available from San José to Tamarindo Airport, which is just a short drive from our villas. Our concierge team will be happy to assist.",
    },
    {
      q: "Is there a supermarket nearby?",
      a:
        "The nearest supermarket is Vindi, a convenience store a 3-minute walk " +
        "from the villa.",
    },
    {
      q: "Where is the closest ATM?",
      a:
        "The nearest bank is BAC, next to Vindi, a 3-minute walk from the " +
        "villa. For money exchange at the bank, you will need your passport.",
    },
    {
      q: "Where is the closest pharmacy?",
      a:
        "The nearest pharmacy is Fischel, next to Vindi, a 3-minute walk from " +
        "the villa.",
    },
    {
      q: "Where is the closest doctor?",
      a:
        "For emergencies in town:\n\n" +
        "Diria Emergency Center\n+506 6325 7355\nOpen 24/7\n\n" +
        "Doctor Piloto\n+506 2653 1974\n9 AM – 5 PM",
    },
    {
      q: "What's the size of the villa?",
      a:
        "Each villa offers approximately 240 m² (2,583 sq ft) of total private " +
        "space, including the villa and private pool area. The covered living " +
        "area spans approximately 160 m² (1,722 sq ft).",
    },
    {
      q: "Are your villas wheelchair accessible?",
      a:
        "Yes, our villas are wheelchair accessible, with step-free access and " +
        "wide doorways and pathways for easy movement throughout the property.",
    },
    {
      q: "Is the water safe to drink?",
      a:
        "Each villa is equipped with a refrigerator that provides filtered " +
        "water and ice. We recommend using these for drinking during your stay.",
    },
    {
      q: "Is laundry service available?",
      a: "Each villa is equipped with a private washer and dryer, and complimentary laundry detergent is provided for your convenience.",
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
  // The client's terms, from their website brief.
  // TODO(client): "Standard payment" is still to be written — add it here as
  // the first section once the client sends it.
  sections: [
    {
      heading: "Check-in / check-out times",
      body: "Check-in: 3:00 PM\nCheck-out: 10:00 AM",
    },
    {
      heading: "Villa occupancy",
      body:
        "The maximum capacity of the villa is 6 guests (Nirvana) and 8 guests " +
        "(Almendro).",
    },
    {
      heading: "Smoking, candles & incense",
      body:
        "Smoking, candles, and incense are strictly prohibited inside the villa. " +
        "Smoking inside the villa will result in a $500 fine and immediate " +
        "termination of the stay.",
    },
    {
      heading: "Pets",
      body:
        "Pets are not permitted on the property. Unauthorized pets may result in " +
        "a $500 fine.\n" +
        "Service animals: guests traveling with a service dog are kindly asked " +
        "to inform us in advance and provide any documentation required by " +
        "applicable law.",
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
        "are provided for use during your stay. A $25 fee will apply for each " +
        "lost or damaged towel.",
    },
    {
      heading: "Damages",
      body: "Any damage to the villa must be reported to the Nirvana team immediately.",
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
      // TODO(client): add the legal entity name and registered address.
      heading: "Who we are",
      body:
        "Nirvana Villas Tamarindo (“Nirvana”, “we”, “us”) operates this website " +
        "to present our villas and to receive reservation enquiries. This policy " +
        "explains what information we collect and how we handle it.",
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
        "small preferences needed for the site to work, such as your cookie " +
        "choice. The interactive location map is provided by Google Maps, which " +
        "may set Google's own cookies. We ask when you arrive, and the map loads " +
        "by itself only if you accept. You can change your answer at any time " +
        "with “Cookie settings” at the foot of every page.",
    },
    {
      // TODO(client): confirm a specific retention period.
      heading: "Data retention",
      body:
        "We keep enquiry details for as long as needed to respond to you and to " +
        "keep a record of bookings, then delete or anonymise them.",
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
  footerBrands,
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
