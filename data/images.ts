/**
 * IMAGE LIBRARY
 * ---------------------------------------------------------------
 * All photography comes from Unsplash (free to use under the Unsplash
 * Licence). To replace an image, swap the ID below — or point `src`
 * at your own files in /public and remove the Unsplash helper.
 */

const unsplash = (id: string, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const images = {
  // Crowd & dancefloor
  heroCrowd: unsplash("photo-1514525253161-7a46d19cd819", 2400),
  partyRoom: unsplash("photo-1545128485-c400e7702796"),
  concertGroup: unsplash("photo-1574155376612-bfa4ed8aabfd"),
  dimClubCrowd: unsplash("photo-1764510377343-e5b12385791b"),
  smokyVenue: unsplash("photo-1764510377513-1e8c847fb7f8"),
  redNeonRoom: unsplash("photo-1763757575623-ffafe0867aa3"),
  greenDance: unsplash("photo-1578736641330-3155e606cd40"),
  dimDanceCups: unsplash("photo-1627020730793-2ccb5cd55e99"),
  raisedHands: unsplash("photo-1516450360452-9312f5e86fc7"),
  confetti: unsplash("photo-1647885672601-da4e2f8eaf94"),
  roomGroup: unsplash("photo-1566737236500-c8ac43014a67"),
  nightConcert: unsplash("photo-1630395822970-acd6a691d97e"),
  handsInAir: unsplash("photo-1687511844598-165c1fc387cc"),
  partyDancing: unsplash("photo-1713450605268-5f8ba67f5b55"),
  dancingHands: unsplash("photo-1766650577742-54ecb2ddc739"),

  // Light & atmosphere
  discoBallRed: unsplash("photo-1784151100440-08722e9c0e5c"),
  discoBallRays: unsplash("photo-1784151100421-df2f1e19ee48"),
  stagePurple: unsplash("photo-1593349480785-6ba0825f57f5"),
  strobeTeal: unsplash("photo-1563784462386-044fd95e9852"),
  stageMulti: unsplash("photo-1561907484-2cfeddf02318"),
  stageLights: unsplash("photo-1562773756-569afb641204"),
  laserGreen: unsplash("photo-1768256722157-b1a012c18918"),
  purpleNeon: unsplash("photo-1576564081868-0fb07ce0b63c"),
  purpleRoom: unsplash("photo-1565382038303-8c62e88d119a"),
  purpleLight: unsplash("photo-1711640588047-e9717f2a6a12"),
  sequins: unsplash("photo-1516563670759-299070f0dc54"),

  // DJs & decks
  djSilhouette: unsplash("photo-1470225620780-dba8ba36b745"),
  djHandRaised: unsplash("photo-1758944966810-9785cfbf4486"),
  djController: unsplash("photo-1541126274323-dbac58d14741"),
  djWomanMixer: unsplash("photo-1599423424751-54e0c1187a02"),
  djBlurLights: unsplash("photo-1763598375681-93a2c8b24579"),
  djTiltShift: unsplash("photo-1618409698966-6caa2b95733a"),
  djVinylDuo: unsplash("photo-1775594143947-496a175f3f97"),
  turntableRed: unsplash("photo-1651065699236-6a6885503943"),
  mixerOn: unsplash("photo-1571266028243-d220c6a7edbf"),
  mixerLit: unsplash("photo-1544785349-c4a5301826fd"),
  djPerformer: unsplash("photo-1641573481523-3e0447d7ba86"),
  djInstrument: unsplash("photo-1660211934853-e33d8a02201d"),

  // VIP & champagne
  champagnePour: unsplash("photo-1580657274234-7339717f4541"),
  champagneSparkle: unsplash("photo-1772615071673-d7805338c087"),
  flutesBar: unsplash("photo-1768508948990-f5866f800fad"),
  champagneGlasses: unsplash("photo-1776530899794-aaaa3b9dd1a1"),
  toasting: unsplash("photo-1770135005669-0094609c733e"),
  fourFlutes: unsplash("photo-1546567075-d7113bee3c4a"),
  bubbles: unsplash("photo-1786367242319-6c05d668aaca"),
  barSeated: unsplash("photo-1569924995012-c4c706bfcd51"),
  friendsDrinks: unsplash("photo-1485872299829-c673f5194813"),

  // Interiors & bar
  barBulbs: unsplash("photo-1572116469696-31de0f17cc34"),
  barShelves: unsplash("photo-1758247706694-7830caadea8d"),
  bartender: unsplash("photo-1777791375006-2384a0d27c23"),
  bartenderCocktails: unsplash("photo-1778008543177-2dcca3697693"),
  liquorPour: unsplash("photo-1566417713940-fe7c737a9ef2"),
  amberPour: unsplash("photo-1470337458703-46ad1756a187"),
  chesterfield: unsplash("photo-1756981168649-0e3c3c8a32f3"),
  candleRoom: unsplash("photo-1702814160779-4a88cfb330c7"),
  hallwayLights: unsplash("photo-1606913914063-88b87d1ad466"),

  // Nightlife fashion
  streetNight: unsplash("photo-1618842738491-7235639dfac0"),
  redLightPortrait: unsplash("photo-1774395611672-59c2d204c035"),
  leatherNight: unsplash("photo-1775900047277-99d99e77e86d"),
  leatherCouple: unsplash("photo-1786052909851-0a72fee5833d"),
} as const;

export type ImageKey = keyof typeof images;
