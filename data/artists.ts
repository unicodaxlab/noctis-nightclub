import { images } from "./images";

/**
 * SAMPLE ARTISTS — every profile below is a FICTIONAL demonstration profile.
 * Replace with real residents and booked guests before launch.
 */

export type Genre =
  | "Techno"
  | "House"
  | "Afro House"
  | "Amapiano"
  | "R&B"
  | "Hip-Hop"
  | "UK Garage"
  | "Drum & Bass"
  | "Disco"
  | "Trance";

export const GENRES: Genre[] = [
  "Techno",
  "House",
  "Afro House",
  "Amapiano",
  "R&B",
  "Hip-Hop",
  "UK Garage",
  "Drum & Bass",
  "Disco",
  "Trance",
];

export type Artist = {
  slug: string;
  name: string;
  type: "resident" | "guest";
  genres: Genre[];
  image: string;
  origin: string;
  tagline: string;
  bio: string[];
  socials: { instagram?: string; soundcloud?: string; tiktok?: string };
  pastPerformances: string[];
};

export const artists: Artist[] = [
  {
    slug: "solve",
    name: "SÖLVE",
    type: "resident",
    genres: ["Techno", "Trance"],
    image: images.djSilhouette,
    origin: "Manchester",
    tagline: "Hypnotic, hardware-driven techno built for the 4am hour.",
    bio: [
      "SÖLVE has held the Saturday main-room residency since the doors first opened. Sets start slow and spiral — long blends, rolling percussion and the kind of patience that rewards anyone still on the floor at close.",
      "Every set is played live from drum machines and a modular rack, so no two nights sound the same.",
    ],
    socials: { instagram: "https://www.instagram.com/", soundcloud: "https://soundcloud.com/" },
    pastPerformances: ["Opening Night — Main Room", "ULTRAVIOLET (all-night-long)", "Hallowed — Halloween Special"],
  },
  {
    slug: "kassia-noor",
    name: "Kassia Noor",
    type: "resident",
    genres: ["House", "Disco"],
    image: images.turntableRed,
    origin: "Leeds",
    tagline: "Warm basslines, filtered disco and pure Friday-night joy.",
    bio: [
      "Kassia Noor plays the records that make strangers hug. A crate-digger at heart, she moves between Chicago house, Italo edits and fresh club cuts without ever losing the groove.",
      "Resident of the Velvet Room on Fridays and host of our monthly vinyl-only sessions.",
    ],
    socials: { instagram: "https://www.instagram.com/", soundcloud: "https://soundcloud.com/" },
    pastPerformances: ["Velvet Fridays", "Disco Inferno — Bonfire Weekend", "Opening Night — Velvet Room"],
  },
  {
    slug: "halden",
    name: "Halden",
    type: "resident",
    genres: ["Afro House", "Amapiano"],
    image: images.mixerLit,
    origin: "London",
    tagline: "Log drums, soulful vocals and slow-burn crescendos.",
    bio: [
      "Halden fuses Afro house and amapiano with deep, melodic house — music for moving, not watching. Expect percussion-led builds and singalong moments that land at exactly the right time.",
    ],
    socials: { instagram: "https://www.instagram.com/", tiktok: "https://www.tiktok.com/" },
    pastPerformances: ["Eclipse: Amapiano Edition", "Sunday Solstice", "Opening Night — Terrace"],
  },
  {
    slug: "marlowe-vance",
    name: "Marlowe Vance",
    type: "resident",
    genres: ["R&B", "Hip-Hop"],
    image: images.mixerOn,
    origin: "Birmingham",
    tagline: "Throwbacks, new-school R&B and peak-time hip-hop.",
    bio: [
      "Marlowe reads a room like nobody else. Nineties slow jams into tonight's biggest hip-hop record, with sharp cuts and a crowd that knows every word.",
    ],
    socials: { instagram: "https://www.instagram.com/", tiktok: "https://www.tiktok.com/" },
    pastPerformances: ["Velvet Room R&B", "Hallowed — Room Two", "Student Thursdays"],
  },
  {
    slug: "naia",
    name: "NAÏA",
    type: "guest",
    genres: ["Techno"],
    image: images.djTiltShift,
    origin: "Berlin",
    tagline: "Industrial textures, razor-sharp transitions.",
    bio: [
      "A fixture of warehouse dancefloors across Europe, NAÏA plays relentless, cinematic techno with a punk edge. Her first NOCTIS appearance sold out the main room.",
    ],
    socials: { instagram: "https://www.instagram.com/", soundcloud: "https://soundcloud.com/" },
    pastPerformances: ["ULTRAVIOLET — Guest Headliner"],
  },
  {
    slug: "okoro-lyle",
    name: "Okoro & Lyle",
    type: "guest",
    genres: ["UK Garage", "House"],
    image: images.djVinylDuo,
    origin: "Bristol",
    tagline: "Back-to-back two-step and bass-weight house.",
    bio: [
      "The Bristol duo trade records like a conversation — swung garage, speed-garage dubs and modern bass-house, all on vinyl.",
    ],
    socials: { instagram: "https://www.instagram.com/", soundcloud: "https://soundcloud.com/" },
    pastPerformances: ["Gold Standard: Garage Classics"],
  },
  {
    slug: "veil-theory",
    name: "Veil Theory",
    type: "guest",
    genres: ["Drum & Bass"],
    image: images.strobeTeal,
    origin: "Glasgow",
    tagline: "Liquid rollers to full-throttle jump-up.",
    bio: [
      "Veil Theory's sets run at 174 and never let up. Expect liquid intros, three-deck mixing and a closing hour that tests every speaker in the building.",
    ],
    socials: { instagram: "https://www.instagram.com/", soundcloud: "https://soundcloud.com/" },
    pastPerformances: ["Bonfire Bass"],
  },
  {
    slug: "juno-reyes",
    name: "Juno Reyes",
    type: "guest",
    genres: ["Disco", "House"],
    image: images.djPerformer,
    origin: "Lisbon",
    tagline: "Sun-soaked disco for the darkest months.",
    bio: [
      "Lisbon's favourite party-starter brings Balearic disco, Latin house and a mirrorball's worth of glamour.",
    ],
    socials: { instagram: "https://www.instagram.com/" },
    pastPerformances: ["Disco Inferno — Bonfire Weekend"],
  },
  {
    slug: "dex-ambrose",
    name: "Dex Ambrose",
    type: "guest",
    genres: ["Hip-Hop", "R&B"],
    image: images.djController,
    origin: "London",
    tagline: "Radio-ready selector with turntablist hands.",
    bio: [
      "Known for fast scratching and faster crowd control, Dex blends UK rap, US hip-hop and Afroswing into high-energy sets.",
    ],
    socials: { instagram: "https://www.instagram.com/", tiktok: "https://www.tiktok.com/" },
    pastPerformances: ["Hallowed — Room Two Headliner"],
  },
  {
    slug: "tamsin-oke",
    name: "Tamsin Oke",
    type: "guest",
    genres: ["Afro House", "House"],
    image: images.djInstrument,
    origin: "Manchester",
    tagline: "Live percussion layered over deep, spiritual house.",
    bio: [
      "Tamsin plays hybrid sets — DJing while adding live congas and vocals. A homegrown talent and a NOCTIS favourite.",
    ],
    socials: { instagram: "https://www.instagram.com/", soundcloud: "https://soundcloud.com/" },
    pastPerformances: ["Sunday Solstice", "Opening Night — Terrace"],
  },
];

export const getArtist = (slug: string) => artists.find((a) => a.slug === slug);
