import { images } from "./images";

/** SAMPLE VIP PACKAGES — minimum spends and inclusions are illustrative only. */

export type VipPackage = {
  id: string;
  name: string;
  tier: string;
  minSpend: number;
  capacity: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  recommended?: boolean;
};

export const vipPackages: VipPackage[] = [
  {
    id: "lounge-booth",
    name: "Lounge Booth",
    tier: "Tier I",
    minSpend: 500,
    capacity: "Up to 6 guests",
    image: images.barSeated,
    imageAlt: "A guest seated at a dark lounge bar",
    highlights: ["Private booth in the Velvet Room", "Fast-track entry for your group", "Dedicated host", "Bottle service"],
  },
  {
    id: "mezzanine",
    name: "Mezzanine Table",
    tier: "Tier II",
    minSpend: 1000,
    capacity: "Up to 10 guests",
    image: images.champagnePour,
    imageAlt: "Champagne poured into a row of flutes",
    recommended: true,
    highlights: [
      "Elevated view over the main room",
      "Private entrance & cloakroom",
      "Bottle parade with sparklers",
      "Dedicated host & security",
    ],
  },
  {
    id: "stage-side",
    name: "Stage-Side Table",
    tier: "Tier III",
    minSpend: 1800,
    capacity: "Up to 12 guests",
    image: images.djSilhouette,
    imageAlt: "Silhouette of a DJ behind red-lit decks",
    highlights: [
      "Table beside the DJ booth",
      "Meet-the-DJ moment (subject to availability)",
      "Premium spirits & champagne menu",
      "Personal host all night",
    ],
  },
  {
    id: "the-vault",
    name: "The Vault",
    tier: "Private Room",
    minSpend: 4000,
    capacity: "Up to 25 guests",
    image: images.chesterfield,
    imageAlt: "A dark, luxurious private room with a leather sofa",
    highlights: [
      "Exclusive private room with its own bar",
      "Own sound system & DJ option",
      "Bespoke menu & decoration",
      "Private entrance and host team",
    ],
  },
];

export const occasionPackages = [
  {
    id: "birthday",
    title: "Birthdays",
    copy: "Personalised bottle parade, birthday signage and a complimentary cake on arrival with any table package.",
    image: images.champagneSparkle,
    imageAlt: "A guest in a sparkling dress holding champagne",
  },
  {
    id: "private",
    title: "Private Celebrations",
    copy: "Engagements, graduations, launches — exclusive hire of The Vault or the whole Velvet Room.",
    image: images.toasting,
    imageAlt: "Friends toasting with champagne",
  },
  {
    id: "corporate",
    title: "Corporate Bookings",
    copy: "Christmas parties, client entertaining and after-parties with invoiced billing and tailored hospitality.",
    image: images.flutesBar,
    imageAlt: "Champagne flutes lined up along a bar",
  },
];

/** SAMPLE bottle menu — prices are placeholders for presentation only. */
export const bottleMenu = [
  { category: "Champagne", items: [
    { name: "House Champagne Brut", price: 120 },
    { name: "Prestige Rosé", price: 220 },
    { name: "Vintage Cuvée (1.5L)", price: 650 },
  ]},
  { category: "Spirits", items: [
    { name: "Premium Vodka (70cl)", price: 180 },
    { name: "Aged Rum (70cl)", price: 200 },
    { name: "Añejo Tequila (70cl)", price: 260 },
  ]},
  { category: "Signature", items: [
    { name: "Midnight Punch (serves 6)", price: 95 },
    { name: "Ultraviolet Sharing Martinis (×6)", price: 85 },
    { name: "Zero-proof Sharing Spritz (×6)", price: 45 },
  ]},
];

/** Floor plan used by the table selector (coordinates on a 100×70 grid). */
export type FloorTable = {
  id: string;
  zone: "Velvet Room" | "Mezzanine" | "Stage-Side" | "The Vault";
  packageId: string;
  x: number;
  y: number;
  seats: number;
  shape: "round" | "booth" | "room";
};

export const floorTables: FloorTable[] = [
  { id: "V1", zone: "Velvet Room", packageId: "lounge-booth", x: 8, y: 14, seats: 6, shape: "booth" },
  { id: "V2", zone: "Velvet Room", packageId: "lounge-booth", x: 8, y: 30, seats: 6, shape: "booth" },
  { id: "V3", zone: "Velvet Room", packageId: "lounge-booth", x: 8, y: 46, seats: 6, shape: "booth" },
  { id: "M1", zone: "Mezzanine", packageId: "mezzanine", x: 30, y: 10, seats: 10, shape: "round" },
  { id: "M2", zone: "Mezzanine", packageId: "mezzanine", x: 46, y: 10, seats: 10, shape: "round" },
  { id: "M3", zone: "Mezzanine", packageId: "mezzanine", x: 62, y: 10, seats: 10, shape: "round" },
  { id: "S1", zone: "Stage-Side", packageId: "stage-side", x: 32, y: 56, seats: 12, shape: "round" },
  { id: "S2", zone: "Stage-Side", packageId: "stage-side", x: 60, y: 56, seats: 12, shape: "round" },
  { id: "VAULT", zone: "The Vault", packageId: "the-vault", x: 86, y: 34, seats: 25, shape: "room" },
];
