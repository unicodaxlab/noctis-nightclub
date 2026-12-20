/**
 * CENTRAL VENUE CONFIGURATION
 * ---------------------------------------------------------------
 * Every venue detail used across the site lives here. Replace the
 * SAMPLE values below with the real business details before launch.
 * Anything marked `SAMPLE` is demonstration data only.
 */

export const venue = {
  name: "NOCTIS",
  legalName: "[Company Legal Name] Ltd", // SAMPLE — replace with registered company name
  tagline: "Where the night comes alive.",
  shortDescription:
    "A midnight-purple temple to sound, light and late hours. Four rooms, one heartbeat, open until the city wakes.",
  city: "Manchester", // SAMPLE — used for local SEO copy across the site
  region: "Greater Manchester",
  country: "United Kingdom",
  siteUrl: "https://www.example.com", // SAMPLE — replace with the live domain (used for sitemap & metadata)

  address: {
    line1: "12 Example Street", // SAMPLE
    line2: "Northern Quarter", // SAMPLE
    city: "Manchester",
    postcode: "M1 1AA", // SAMPLE
  },

  // Coordinates only used for the map placeholder + optional structured data.
  geo: { lat: 53.4839, lng: -2.2365 }, // SAMPLE

  contact: {
    email: "hello@noctis.example", // SAMPLE (.example is a reserved, non-routable domain)
    vipEmail: "vip@noctis.example", // SAMPLE
    pressEmail: "press@noctis.example", // SAMPLE
    phone: "0161 496 0000", // SAMPLE — Ofcom drama-reserved number
    phoneHref: "+441614960000",
  },

  /** Paste a Google Maps embed URL here to replace the designed map placeholder. */
  mapEmbedUrl: "",
  directionsUrl: "https://www.google.com/maps/dir/?api=1&destination=Northern+Quarter+Manchester", // SAMPLE

  openingHours: [
    { day: "Monday", hours: "Closed" },
    { day: "Tuesday", hours: "Closed" },
    { day: "Wednesday", hours: "Closed" },
    { day: "Thursday", hours: "22:00 – 03:00", note: "Student & industry night" },
    { day: "Friday", hours: "22:00 – 04:00" },
    { day: "Saturday", hours: "22:00 – 05:00" },
    { day: "Sunday", hours: "Selected bank holidays only" },
  ],

  transport: [
    { mode: "Tram", detail: "Market Street & Shudehill Metrolink stops — 5 minutes on foot." },
    { mode: "Train", detail: "Manchester Piccadilly & Victoria — 10 minutes on foot." },
    { mode: "Night bus", detail: "Frequent night services from Piccadilly Gardens until late." },
    { mode: "Taxi", detail: "Licensed taxi rank at the corner of the street from 01:00." },
  ],
  parking:
    "We have no on-site parking. The nearest 24-hour multi-storey car parks are a short walk away. Please never drink and drive — book a licensed taxi home.",

  policies: {
    minimumAge: 18,
    acceptedId: ["Passport", "UK photocard driving licence", "PASS-accredited ID card", "Military ID"],
    dressCode:
      "Dress to impress. Smart, stylish and expressive. No sportswear, football shirts or work boots.",
    lastEntry: "One hour before close",
  },

  seo: {
    titleTemplate: "%s | NOCTIS Manchester",
    defaultTitle: "NOCTIS — Nightclub, VIP Tables & Club Events in Manchester",
    defaultDescription:
      "NOCTIS is a luxury nightclub in Manchester. Book VIP tables, get tickets for club events this weekend and discover the best DJs performing in Manchester.",
    ogImage:
      "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&h=630&q=80",
    /**
     * Structured data is only output when the details above are real.
     * Set to `true` once the address, phone and hours are accurate.
     */
    publishStructuredData: false,
  },
} as const;

export type Venue = typeof venue;
