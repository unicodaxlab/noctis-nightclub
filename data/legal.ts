import { venue } from "@/config/venue";

/**
 * LEGAL PLACEHOLDERS — These templates are a starting point only. They must be
 * reviewed and completed by a qualified professional for the actual business
 * before launch. Text in [square brackets] must be replaced.
 */

export type LegalDoc = {
  slug: "privacy" | "terms" | "cookies" | "accessibility";
  title: string;
  intro: string;
  updated: string;
  sections: { heading: string; body: string[] }[];
};

const company = venue.legalName;

export const legalDocs: Record<LegalDoc["slug"], LegalDoc> = {
  privacy: {
    slug: "privacy",
    title: "Privacy Policy",
    intro: `How ${venue.name} collects and uses your personal data, written with UK GDPR and the Data Protection Act 2018 in mind.`,
    updated: "[Date of last review]",
    sections: [
      { heading: "Who we are", body: [`${company} ("we", "us") operates ${venue.name}, ${venue.address.line1}, ${venue.address.city}. We are the data controller. Company number: [Company Number]. ICO registration: [ICO Registration Number].`] },
      { heading: "What we collect", body: ["Contact details you give us (name, email, phone), date of birth for age verification, booking and enquiry details, marketing preferences, and technical data such as cookies — but only where you have consented."] },
      { heading: "Why we use it", body: ["To respond to enquiries and manage bookings (contract), to verify age and keep our venue safe (legal obligation and legitimate interests), and to send marketing only where you have opted in (consent)."] },
      { heading: "How long we keep it", body: ["[Set retention periods — e.g. enquiries 12 months, booking records 6 years for accounting, marketing until you unsubscribe.]"] },
      { heading: "Who we share it with", body: ["[List processors — e.g. ticketing provider, email platform, payment processor.] We never sell your data."] },
      { heading: "Your rights", body: ["You can ask to access, correct, delete or restrict your data, object to processing, or withdraw consent at any time. You can also complain to the Information Commissioner's Office (ico.org.uk)."] },
      { heading: "This demonstration website", body: ["In this frontend demonstration, forms save data only in your own browser's local storage. Nothing is sent to the venue. Clear your browser storage to remove it."] },
      { heading: "Contact", body: [`Data protection queries: ${venue.contact.email} (placeholder).`] },
    ],
  },
  terms: {
    slug: "terms",
    title: "Terms & Conditions",
    intro: "The conditions of entry, ticket purchase and table bookings at the venue.",
    updated: "[Date of last review]",
    sections: [
      { heading: "Entry", body: [`Entry is strictly ${venue.policies.minimumAge}+ with valid photo ID. Admission is at the discretion of management. Searches are a condition of entry.`] },
      { heading: "Tickets", body: ["Tickets are valid only for the stated event and date. Booking fees are shown before purchase. Tickets do not guarantee entry after last entry.", "Resale above face value is prohibited."] },
      { heading: "Refunds", body: ["Tickets are non-refundable except where an event is cancelled, rescheduled or materially changed. Statutory consumer rights are unaffected."] },
      { heading: "VIP & tables", body: ["Bookings are confirmed only on receipt of a deposit. Minimum spends apply to food and drink and are not entry fees. [Insert cancellation terms.]"] },
      { heading: "Conduct", body: ["Anti-social behaviour, violence, harassment or possession of illegal substances will result in removal without refund."] },
      { heading: "Photography", body: ["Photography and filming may take place at events for promotional use. Speak to a host if you'd prefer not to be photographed."] },
      { heading: "Liability", body: ["[Liability wording to be drafted by a legal professional.]"] },
    ],
  },
  cookies: {
    slug: "cookies",
    title: "Cookie Policy",
    intro: "What cookies this site uses and how you control them.",
    updated: "[Date of last review]",
    sections: [
      { heading: "What cookies are", body: ["Small files stored by your browser. Some are essential for the site to work; others help us measure and market — those only load with your consent."] },
      { heading: "Necessary", body: ["Remember your cookie choices and keep forms working. These cannot be switched off."] },
      { heading: "Analytics", body: ["[e.g. privacy-friendly analytics] — loaded only if you accept analytics cookies."] },
      { heading: "Marketing", body: ["[e.g. Meta Pixel, TikTok Pixel] — loaded only if you accept marketing cookies."] },
      { heading: "Changing your choice", body: ["Use the “Cookie settings” link in the footer at any time to update your preferences."] },
    ],
  },
  accessibility: {
    slug: "accessibility",
    title: "Accessibility Statement",
    intro: `${venue.name} wants everyone to enjoy the night — online and in the venue.`,
    updated: "[Date of last review]",
    sections: [
      { heading: "Our website", body: ["This site aims to meet WCAG 2.2 AA: keyboard navigation, visible focus, text alternatives for images, sufficient contrast, and animations that respect your reduced-motion setting.", "[Add the results of an independent accessibility audit before claiming conformance.]"] },
      { heading: "In the venue", body: ["Step-free access to the Main Room and Velvet Room, accessible toilets, free carer tickets, and a quiet welfare space. The Mezzanine is reached by stairs only."] },
      { heading: "Strobe and haze", body: ["Many events use strobe lighting and haze. We flag them on event pages wherever possible."] },
      { heading: "Feedback", body: [`If something doesn't work for you, contact ${venue.contact.email} or call ${venue.contact.phone} (placeholders). We aim to reply within 5 working days.`] },
    ],
  },
};
