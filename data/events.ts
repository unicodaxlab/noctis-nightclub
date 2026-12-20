import { images } from "./images";
import type { Genre } from "./artists";

/**
 * SAMPLE EVENTS — demonstration data only. Dates, line-ups and prices are
 * illustrative. Replace with real listings (or fetch from your ticketing
 * provider) before launch.
 */

export type EventCategory = "Club Night" | "Residency" | "Guest Showcase" | "Special Event" | "Holiday";
export const EVENT_CATEGORIES: EventCategory[] = [
  "Club Night",
  "Residency",
  "Guest Showcase",
  "Special Event",
  "Holiday",
];

export type TicketTier = {
  id: string;
  name: string;
  price: number; // GBP
  description: string;
  status: "available" | "limited" | "sold-out";
  remaining?: number;
  maxPerOrder?: number;
};

export type LineupSlot = { name: string; artistSlug?: string; time: string; room: string; headliner?: boolean };

export type ClubEvent = {
  slug: string;
  title: string;
  subtitle: string;
  category: EventCategory;
  genres: Genre[];
  date: string; // YYYY-MM-DD (event start date)
  doors: string; // HH:MM
  close: string; // HH:MM (next morning)
  image: string;
  imageAlt: string;
  lineup: LineupSlot[];
  description: string[];
  tickets: TicketTier[];
  availability: "on-sale" | "limited" | "sold-out";
  featured?: boolean;
  countdown?: boolean;
  dressCode?: string;
};

const tiers = (base: number, opts: { soldEarly?: boolean; limited?: boolean; vip?: number } = {}): TicketTier[] => [
  {
    id: "early",
    name: "Early Bird",
    price: Math.max(base - 5, 5),
    description: "First release. Entry before midnight.",
    status: opts.soldEarly ? "sold-out" : "limited",
    remaining: opts.soldEarly ? 0 : 24,
    maxPerOrder: 4,
  },
  {
    id: "general",
    name: "General Admission",
    price: base,
    description: "Standard entry, all rooms, until last entry.",
    status: opts.limited ? "limited" : "available",
    remaining: opts.limited ? 38 : undefined,
    maxPerOrder: 8,
  },
  {
    id: "priority",
    name: "Priority Entry",
    price: base + 8,
    description: "Dedicated fast-track lane at the door.",
    status: "available",
    maxPerOrder: 6,
  },
  {
    id: "vip",
    name: "VIP Lounge Pass",
    price: opts.vip ?? base + 30,
    description: "Fast-track, mezzanine lounge access and a welcome drink.",
    status: "limited",
    remaining: 12,
    maxPerOrder: 4,
  },
];

export const events: ClubEvent[] = [
  {
    slug: "ultraviolet-solve-naia",
    title: "ULTRAVIOLET",
    subtitle: "SÖLVE b2b NAÏA — all night long",
    category: "Guest Showcase",
    genres: ["Techno"],
    date: "2026-12-12",
    doors: "22:00",
    close: "05:00",
    image: images.stagePurple,
    imageAlt: "Purple and blue stage lights cutting through haze above a crowd",
    featured: true,
    countdown: true,
    availability: "limited",
    lineup: [
      { name: "SÖLVE b2b NAÏA", artistSlug: "solve", time: "23:00 – 05:00", room: "Main Room", headliner: true },
      { name: "Kassia Noor", artistSlug: "kassia-noor", time: "22:00 – 02:00", room: "Velvet Room" },
      { name: "Marlowe Vance", artistSlug: "marlowe-vance", time: "02:00 – 05:00", room: "Velvet Room" },
    ],
    description: [
      "Our resident and Berlin's most fearless selector go back-to-back for six unbroken hours. The main room drops to ultraviolet only — no screens, no distractions, just the system, the strobes and you.",
      "Upstairs the Velvet Room runs warm house and late R&B for anyone who needs a breather.",
    ],
    tickets: tiers(22, { soldEarly: true, limited: true }),
  },
  {
    slug: "velvet-fridays-december",
    title: "Velvet Fridays",
    subtitle: "Kassia Noor & Juno Reyes",
    category: "Residency",
    genres: ["House", "Disco"],
    date: "2026-12-18",
    doors: "22:00",
    close: "04:00",
    image: images.discoBallRays,
    imageAlt: "A disco ball scattering beams of light across a dark room",
    availability: "on-sale",
    lineup: [
      { name: "Juno Reyes", artistSlug: "juno-reyes", time: "00:30 – 03:00", room: "Main Room", headliner: true },
      { name: "Kassia Noor", artistSlug: "kassia-noor", time: "22:00 – 00:30", room: "Main Room" },
      { name: "Kassia Noor (vinyl)", artistSlug: "kassia-noor", time: "03:00 – 04:00", room: "Main Room" },
    ],
    description: [
      "The Friday residency that turned the city's dancefloors to disco. Mirrorballs, filtered house and the warmest crowd in town — this month with Lisbon's Juno Reyes on headline duty.",
    ],
    tickets: tiers(15),
  },
  {
    slug: "eclipse-amapiano",
    title: "Eclipse",
    subtitle: "Amapiano & Afro House — Halden, Tamsin Oke",
    category: "Club Night",
    genres: ["Amapiano", "Afro House"],
    date: "2026-12-19",
    doors: "22:00",
    close: "05:00",
    image: images.dimClubCrowd,
    imageAlt: "A crowd dancing in a dimly lit club beneath stage lights",
    availability: "on-sale",
    featured: true,
    lineup: [
      { name: "Halden", artistSlug: "halden", time: "00:00 – 03:00", room: "Main Room", headliner: true },
      { name: "Tamsin Oke (live percussion)", artistSlug: "tamsin-oke", time: "22:00 – 00:00", room: "Main Room" },
      { name: "Halden & Tamsin Oke", time: "03:00 – 05:00", room: "Main Room" },
    ],
    description: [
      "Log drums, soulful vocals and live congas. Eclipse is our Afro house and amapiano party — the room heats up early and stays there.",
    ],
    tickets: tiers(18),
  },
  {
    slug: "the-last-light-nye",
    title: "The Last Light",
    subtitle: "New Year's Eve — four rooms, five residents",
    category: "Holiday",
    genres: ["House", "Techno", "R&B", "Disco"],
    date: "2026-12-31",
    doors: "21:00",
    close: "06:00",
    image: images.confetti,
    imageAlt: "Red stage lights beaming through falling gold confetti",
    featured: true,
    countdown: true,
    availability: "limited",
    dressCode: "Black tie optional. Sequins encouraged.",
    lineup: [
      { name: "SÖLVE", artistSlug: "solve", time: "00:00 – 03:00", room: "Main Room", headliner: true },
      { name: "Kassia Noor", artistSlug: "kassia-noor", time: "21:00 – 00:00", room: "Main Room" },
      { name: "Halden", artistSlug: "halden", time: "03:00 – 06:00", room: "Main Room" },
      { name: "Marlowe Vance", artistSlug: "marlowe-vance", time: "21:00 – 03:00", room: "Velvet Room" },
    ],
    description: [
      "Say goodbye to the year under a ceiling of confetti. Every resident, every room, one countdown. Champagne at midnight for VIP Lounge Pass holders.",
      "This is our busiest night of the year — tickets will not be available on the door.",
    ],
    tickets: tiers(45, { soldEarly: true, limited: true, vip: 95 }),
  },
  {
    slug: "halcyon-drum-and-bass",
    title: "Halcyon",
    subtitle: "Drum & Bass with Veil Theory",
    category: "Guest Showcase",
    genres: ["Drum & Bass"],
    date: "2027-01-09",
    doors: "22:30",
    close: "05:00",
    image: images.strobeTeal,
    imageAlt: "Teal strobe lights in thick haze",
    availability: "on-sale",
    lineup: [
      { name: "Veil Theory (3 decks)", artistSlug: "veil-theory", time: "01:00 – 03:30", room: "Main Room", headliner: true },
      { name: "Support TBA", time: "22:30 – 01:00", room: "Main Room" },
    ],
    description: [
      "174 all night. Glasgow's Veil Theory brings a three-deck set from liquid rollers to full-throttle jump-up.",
    ],
    tickets: tiers(16),
  },
  {
    slug: "gold-standard-garage",
    title: "Gold Standard",
    subtitle: "UK Garage — Okoro & Lyle all night",
    category: "Guest Showcase",
    genres: ["UK Garage", "House"],
    date: "2027-01-16",
    doors: "22:00",
    close: "04:00",
    image: images.partyRoom,
    imageAlt: "People partying in a crowded room",
    availability: "on-sale",
    lineup: [{ name: "Okoro & Lyle", artistSlug: "okoro-lyle", time: "22:00 – 04:00", room: "Main Room", headliner: true }],
    description: [
      "Two-step, speed garage and bass-weight house, played all night on vinyl by Bristol's finest duo.",
    ],
    tickets: tiers(14),
  },
  {
    slug: "midnight-mass-techno",
    title: "Midnight Mass",
    subtitle: "SÖLVE extended residency",
    category: "Residency",
    genres: ["Techno", "Trance"],
    date: "2027-01-23",
    doors: "23:00",
    close: "05:00",
    image: images.smokyVenue,
    imageAlt: "A crowd gathered in a dim, smoky venue",
    availability: "on-sale",
    lineup: [{ name: "SÖLVE (live hardware)", artistSlug: "solve", time: "23:00 – 05:00", room: "Main Room", headliner: true }],
    description: [
      "Our resident's monthly six-hour ritual. Lights low, hardware on, phones in pockets.",
    ],
    tickets: tiers(15),
  },
  {
    slug: "velvet-room-rnb",
    title: "Velvet Room R&B",
    subtitle: "Marlowe Vance & Dex Ambrose",
    category: "Club Night",
    genres: ["R&B", "Hip-Hop"],
    date: "2027-01-30",
    doors: "22:00",
    close: "04:00",
    image: images.redNeonRoom,
    imageAlt: "Red neon lights over a crowded room",
    availability: "sold-out",
    lineup: [
      { name: "Dex Ambrose", artistSlug: "dex-ambrose", time: "00:30 – 02:30", room: "Main Room", headliner: true },
      { name: "Marlowe Vance", artistSlug: "marlowe-vance", time: "22:00 – 00:30", room: "Main Room" },
    ],
    description: [
      "Slow jams to peak-time anthems. Sold out — join the guest list for any returned tickets.",
    ],
    tickets: tiers(15).map((t) => ({ ...t, status: "sold-out" as const, remaining: 0 })),
  },
  {
    slug: "lovers-rock-valentines",
    title: "Lovers' Night",
    subtitle: "Valentine's — Disco, Soul & R&B",
    category: "Holiday",
    genres: ["Disco", "R&B"],
    date: "2027-02-13",
    doors: "21:30",
    close: "04:00",
    image: images.toasting,
    imageAlt: "Friends toasting with champagne at a celebration",
    countdown: true,
    availability: "on-sale",
    lineup: [
      { name: "Juno Reyes", artistSlug: "juno-reyes", time: "00:00 – 02:30", room: "Main Room", headliner: true },
      { name: "Marlowe Vance", artistSlug: "marlowe-vance", time: "21:30 – 00:00", room: "Main Room" },
      { name: "Kassia Noor", artistSlug: "kassia-noor", time: "02:30 – 04:00", room: "Main Room" },
    ],
    description: [
      "Bring your person — or find one. Disco, soul and slow-burn R&B with complimentary fizz for pairs on VIP passes.",
    ],
    tickets: tiers(18),
  },
  // ——— Past events ———
  {
    slug: "hallowed-halloween",
    title: "Hallowed",
    subtitle: "Halloween Special",
    category: "Holiday",
    genres: ["Techno", "Hip-Hop"],
    date: "2026-10-31",
    doors: "22:00",
    close: "05:00",
    image: images.laserGreen,
    imageAlt: "Green laser beams radiating through darkness",
    availability: "sold-out",
    lineup: [
      { name: "SÖLVE", artistSlug: "solve", time: "00:00 – 05:00", room: "Main Room", headliner: true },
      { name: "Dex Ambrose", artistSlug: "dex-ambrose", time: "23:00 – 03:00", room: "Room Two" },
    ],
    description: ["Our Halloween takeover — costumes, lasers and a sold-out main room."],
    tickets: tiers(20).map((t) => ({ ...t, status: "sold-out" as const, remaining: 0 })),
  },
  {
    slug: "bonfire-bass",
    title: "Bonfire Bass",
    subtitle: "Drum & Bass and Disco Inferno",
    category: "Special Event",
    genres: ["Drum & Bass", "Disco"],
    date: "2026-11-07",
    doors: "22:00",
    close: "05:00",
    image: images.stageMulti,
    imageAlt: "Multi-coloured stage lights over a concert crowd",
    availability: "sold-out",
    lineup: [
      { name: "Veil Theory", artistSlug: "veil-theory", time: "01:00 – 03:00", room: "Main Room", headliner: true },
      { name: "Juno Reyes", artistSlug: "juno-reyes", time: "23:00 – 03:00", room: "Velvet Room" },
    ],
    description: ["Two rooms, two tempos, one very long night."],
    tickets: tiers(16).map((t) => ({ ...t, status: "sold-out" as const, remaining: 0 })),
  },
  {
    slug: "opening-night",
    title: "Opening Night",
    subtitle: "The doors open",
    category: "Special Event",
    genres: ["House", "Techno", "Afro House"],
    date: "2026-09-26",
    doors: "21:00",
    close: "05:00",
    image: images.raisedHands,
    imageAlt: "A crowd with hands raised under bright lights",
    availability: "sold-out",
    lineup: [
      { name: "SÖLVE", artistSlug: "solve", time: "00:00 – 05:00", room: "Main Room", headliner: true },
      { name: "Kassia Noor", artistSlug: "kassia-noor", time: "21:00 – 00:00", room: "Velvet Room" },
      { name: "Halden & Tamsin Oke", time: "22:00 – 04:00", room: "Terrace" },
    ],
    description: ["The night it all began."],
    tickets: tiers(20).map((t) => ({ ...t, status: "sold-out" as const, remaining: 0 })),
  },
];

export const getEvent = (slug: string) => events.find((e) => e.slug === slug);

/** Fixed reference date used for the first render, so server + client markup match. */
export const SAMPLE_TODAY = "2026-12-11";

export const isPast = (e: ClubEvent, today: string) => e.date < today;

export const lowestPrice = (e: ClubEvent) => {
  const open = e.tickets.filter((t) => t.status !== "sold-out");
  const pool = open.length ? open : e.tickets;
  return Math.min(...pool.map((t) => t.price));
};
