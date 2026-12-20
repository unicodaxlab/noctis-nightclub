import { venue } from "@/config/venue";

/** FAQ content. SAMPLE policies — review with the venue's licence conditions before launch. */

export const FAQ_CATEGORIES = [
  "General information",
  "Age restrictions",
  "Dress code",
  "Entry requirements",
  "Tickets",
  "Refunds and cancellations",
  "VIP bookings",
  "Table reservations",
  "Opening hours",
  "Lost property",
  "Accessibility",
  "Payment methods",
  "Responsible drinking",
] as const;

export type FaqCategory = (typeof FAQ_CATEGORIES)[number];
export type Faq = { q: string; a: string; category: FaqCategory };

export const faqs: Faq[] = [
  { category: "General information", q: `Where is ${venue.name}?`, a: `We're at ${venue.address.line1}, ${venue.address.line2}, ${venue.address.city} ${venue.address.postcode}. See the Contact page for directions, transport and a map.` },
  { category: "General information", q: "How many rooms are there?", a: "Four spaces: the Main Room, the Velvet Room, the Mezzanine lounge and The Vault private room. Not every room is open every night — check the event page for the rooms in use." },
  { category: "General information", q: "Is there a cloakroom?", a: "Yes. The cloakroom costs £3 per item, card only. Large bags and suitcases cannot be accepted." },

  { category: "Age restrictions", q: "What is the minimum age?", a: `Strictly ${venue.policies.minimumAge}+ for every event, with no exceptions. Under Challenge 25, anyone who looks under 25 will be asked for valid photo ID.` },
  { category: "Age restrictions", q: "Can I bring someone under 18 to a private event?", a: "No. All private and corporate hires follow the same 18+ policy." },

  { category: "Dress code", q: "Is there a dress code?", a: `${venue.policies.dressCode} Door staff have final discretion.` },
  { category: "Dress code", q: "Can I wear trainers?", a: "Clean, fashion trainers are welcome. Running shoes, sliders and work boots are not." },

  { category: "Entry requirements", q: "What ID do you accept?", a: `We accept original, in-date: ${venue.policies.acceptedId.join(", ")}. Photocopies, photos of ID and expired documents are refused.` },
  { category: "Entry requirements", q: "Will I be searched?", a: "Yes. Everyone is searched on entry, and ID may be scanned. Refusing a search means refused entry." },
  { category: "Entry requirements", q: "What time is last entry?", a: `${venue.policies.lastEntry}. Ticket holders should arrive in good time; a ticket does not guarantee entry after last entry.` },

  { category: "Tickets", q: "Where do I buy tickets?", a: "Only through this website or our official ticketing partner. Tickets bought from unofficial resellers may be refused." },
  { category: "Tickets", q: "Will I receive a physical ticket?", a: "No. You'll receive a mobile ticket by email. Please have it ready, with your screen brightness up, at the door." },
  { category: "Tickets", q: "Can I transfer my ticket?", a: "Name changes are free up to 24 hours before doors open, through your ticket confirmation email." },

  { category: "Refunds and cancellations", q: "Can I get a refund?", a: "Tickets are non-refundable unless the event is cancelled, rescheduled or materially changed. Your statutory rights are not affected." },
  { category: "Refunds and cancellations", q: "What if an event is cancelled?", a: "You'll be refunded the face value plus booking fee automatically, to your original payment method, within 14 days." },

  { category: "VIP bookings", q: "How do I book VIP?", a: "Send an enquiry from the VIP page. Our hosts will confirm availability and send a secure deposit link. A booking is only confirmed once the deposit is paid." },
  { category: "VIP bookings", q: "What is a minimum spend?", a: "The amount your group commits to spend on drinks at the table. It is not an entry fee, and any unspent balance is non-refundable." },

  { category: "Table reservations", q: "How long is my table held?", a: "Tables are held until midnight unless agreed otherwise with your host. Please arrive together." },
  { category: "Table reservations", q: "Can I cancel a table booking?", a: "Deposits are refundable with 72 hours' notice. Later cancellations forfeit the deposit." },

  { category: "Opening hours", q: "When are you open?", a: venue.openingHours.map((d) => `${d.day}: ${d.hours}`).join(" · ") },
  { category: "Opening hours", q: "Do you open on bank holidays?", a: "Usually, on the Sunday before a bank holiday Monday. Check the Events page for the listings." },

  { category: "Lost property", q: "I've lost something — what do I do?", a: `Email ${venue.contact.email} with a description and the date of your visit. We hold items for 28 days. Bank cards are destroyed after 48 hours for security.` },

  { category: "Accessibility", q: "Is the venue wheelchair accessible?", a: "The Main Room, Velvet Room and accessible toilets are step-free. The Mezzanine is reached by stairs only. Contact us before your visit and we'll arrange step-free entry." },
  { category: "Accessibility", q: "Do you offer carer tickets?", a: "Yes. A free companion ticket is available for anyone who needs a carer. Email us with your booking reference." },
  { category: "Accessibility", q: "Are there strobe lights?", a: "Many of our events use strobe lighting and haze. Event pages flag strobe-heavy nights wherever possible." },

  { category: "Payment methods", q: "Is the venue cashless?", a: "Yes. We accept contactless card payments, Apple Pay and Google Pay at all bars." },
  { category: "Payment methods", q: "Can I split a table bill?", a: "Yes. Your host can split the minimum spend across several cards on the night." },

  { category: "Responsible drinking", q: "What is your approach to drinking safely?", a: "We serve responsibly and refuse service to anyone who has had too much. Free tap water is available at every bar. Our welfare team is on the floor all night." },
  { category: "Responsible drinking", q: "What is Ask for Angela?", a: "If you feel unsafe, ask any member of staff for 'Angela' and we will discreetly help, whether that's a taxi, a call or a safe space." },
  { category: "Responsible drinking", q: "Do you have a drugs policy?", a: "Zero tolerance. Anyone found with illegal substances will be refused entry or removed, and the police may be informed." },
];
