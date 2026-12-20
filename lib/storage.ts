/**
 * Frontend-only persistence helpers. Everything stored here lives in the
 * visitor's own browser — nothing is sent to the venue. Swap these calls
 * for real API requests when a backend / CRM / ticketing provider is added.
 */

export const STORAGE_KEYS = {
  cookieConsent: "noctis.cookie-consent.v1",
  newsletter: "noctis.newsletter.v1",
  guestList: "noctis.guest-list.v1",
  vipEnquiries: "noctis.vip-enquiries.v1",
  contactEnquiries: "noctis.contact-enquiries.v1",
  ticketBaskets: "noctis.ticket-baskets.v1",
} as const;

export function readStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function writeStorage<T>(key: string, value: T) {
  if (typeof window === "undefined") return false;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

/** Append a record (with timestamp + reference) to a stored list. */
export function appendStorage<T extends object>(key: string, record: T) {
  const list = readStorage<Array<T & { savedAt: string; reference: string }>>(key, []);
  const entry = { ...record, savedAt: new Date().toISOString(), reference: makeReference() };
  list.push(entry);
  writeStorage(key, list);
  return entry;
}

export function makeReference(prefix = "DEMO") {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < 6; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return `${prefix}-${out}`;
}

export type CookieConsent = {
  necessary: true;
  analytics: boolean;
  marketing: boolean;
  decidedAt: string;
};
