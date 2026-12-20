import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const gbp = new Intl.NumberFormat("en-GB", { style: "currency", currency: "GBP" });
const gbpRound = new Intl.NumberFormat("en-GB", {
  style: "currency",
  currency: "GBP",
  maximumFractionDigits: 0,
});

/** Format pence-free pound values as GBP. Whole numbers drop the decimals. */
export function formatGBP(value: number) {
  return Number.isInteger(value) ? gbpRound.format(value) : gbp.format(value);
}

/** Parse a YYYY-MM-DD string as a local date (avoids UTC off-by-one). */
export function parseLocalDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function eventStart(date: string, time: string) {
  const d = parseLocalDate(date);
  const [h, min] = time.split(":").map(Number);
  d.setHours(h, min, 0, 0);
  return d;
}

export function formatDate(iso: string, opts: Intl.DateTimeFormatOptions = {}) {
  return parseLocalDate(iso).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    ...opts,
  });
}

export function dateParts(iso: string) {
  const d = parseLocalDate(iso);
  return {
    day: d.toLocaleDateString("en-GB", { day: "2-digit" }),
    month: d.toLocaleDateString("en-GB", { month: "short" }).toUpperCase(),
    weekday: d.toLocaleDateString("en-GB", { weekday: "long" }),
    year: d.getFullYear(),
  };
}

/** Today as a local YYYY-MM-DD string. */
export function todayISO(now = new Date()) {
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function ageFromDOB(dob: string, now = new Date()) {
  const birth = parseLocalDate(dob);
  let age = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) age--;
  return age;
}

export function pad(n: number) {
  return String(n).padStart(2, "0");
}
