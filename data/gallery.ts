import { images } from "./images";

export type GalleryCategory = "Events" | "Interiors" | "DJs" | "VIP" | "Crowd";
export const GALLERY_CATEGORIES: GalleryCategory[] = ["Events", "Crowd", "DJs", "VIP", "Interiors"];

export type GalleryItem = {
  id: string;
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  aspect: "portrait" | "landscape" | "square";
};

/** Stock photography from Unsplash — swap `src` for your own event photography. */
export const gallery: GalleryItem[] = [
  { id: "g1", src: images.heroCrowd, alt: "A packed crowd facing a lit stage", caption: "Opening Night, Main Room", category: "Events", aspect: "landscape" },
  { id: "g2", src: images.djSilhouette, alt: "Silhouette of a DJ at red-lit decks", caption: "SÖLVE — Saturday residency", category: "DJs", aspect: "portrait" },
  { id: "g3", src: images.champagnePour, alt: "Champagne poured over a tower of flutes", caption: "Mezzanine bottle parade", category: "VIP", aspect: "portrait" },
  { id: "g4", src: images.barBulbs, alt: "Warm bulbs hanging over a cocktail bar", caption: "The Long Bar", category: "Interiors", aspect: "landscape" },
  { id: "g5", src: images.raisedHands, alt: "A crowd raising their hands under stage lights", caption: "Peak time", category: "Crowd", aspect: "square" },
  { id: "g6", src: images.discoBallRed, alt: "A disco ball reflecting red spotlights", caption: "Velvet Fridays", category: "Events", aspect: "square" },
  { id: "g7", src: images.djWomanMixer, alt: "A DJ adjusting a mixer", caption: "Kassia Noor, vinyl session", category: "DJs", aspect: "portrait" },
  { id: "g8", src: images.chesterfield, alt: "A dark private room with a leather chesterfield", caption: "The Vault", category: "Interiors", aspect: "landscape" },
  { id: "g9", src: images.greenDance, alt: "People dancing under green lights", caption: "Eclipse", category: "Crowd", aspect: "portrait" },
  { id: "g10", src: images.champagneGlasses, alt: "Champagne poured into elegant glasses", caption: "Stage-Side table service", category: "VIP", aspect: "square" },
  { id: "g11", src: images.laserGreen, alt: "Green lasers radiating through haze", caption: "Hallowed — Halloween", category: "Events", aspect: "landscape" },
  { id: "g12", src: images.djVinylDuo, alt: "Two DJs playing records at a console", caption: "Okoro & Lyle", category: "DJs", aspect: "landscape" },
  { id: "g13", src: images.dimDanceCups, alt: "People dancing in a dim club holding drinks", caption: "Room Two, 2am", category: "Crowd", aspect: "landscape" },
  { id: "g14", src: images.barShelves, alt: "A dim bar lined with bottles", caption: "Back bar", category: "Interiors", aspect: "portrait" },
  { id: "g15", src: images.bubbles, alt: "Bubbles rising in golden champagne", caption: "Midnight", category: "VIP", aspect: "portrait" },
  { id: "g16", src: images.confetti, alt: "Gold confetti falling through red light", caption: "The Last Light (NYE)", category: "Events", aspect: "portrait" },
  { id: "g17", src: images.turntableRed, alt: "A turntable lit by a red light", caption: "Booth detail", category: "DJs", aspect: "square" },
  { id: "g18", src: images.dancingHands, alt: "A group dancing with hands in the air", caption: "Gold Standard", category: "Crowd", aspect: "landscape" },
  { id: "g19", src: images.bartenderCocktails, alt: "A bartender preparing cocktails in low light", caption: "Signature serves", category: "Interiors", aspect: "landscape" },
  { id: "g20", src: images.friendsDrinks, alt: "Two friends talking with drinks in hand", caption: "Velvet Room", category: "VIP", aspect: "landscape" },
  { id: "g21", src: images.smokyVenue, alt: "A smoky, dimly lit venue full of people", caption: "Midnight Mass", category: "Crowd", aspect: "portrait" },
  { id: "g22", src: images.mixerLit, alt: "An illuminated DJ mixer", caption: "Veil Theory, three decks", category: "DJs", aspect: "landscape" },
  { id: "g23", src: images.stagePurple, alt: "Purple and blue light over a stage", caption: "ULTRAVIOLET", category: "Events", aspect: "landscape" },
  { id: "g24", src: images.candleRoom, alt: "A candlelit room set with tables", caption: "Private dining before hours", category: "Interiors", aspect: "portrait" },
];

/** Static "social" grid — NOT a live Instagram feed. Edit freely. */
export const socialGrid = [
  { src: images.redLightPortrait, alt: "A guest lit by red light outside the club" },
  { src: images.discoBallRays, alt: "A disco ball throwing beams of light" },
  { src: images.leatherCouple, alt: "A couple in leather jackets at night" },
  { src: images.fourFlutes, alt: "Four champagne flutes" },
  { src: images.handsInAir, alt: "Hands in the air at the front of the stage" },
  { src: images.streetNight, alt: "Friends on the street at night" },
];
