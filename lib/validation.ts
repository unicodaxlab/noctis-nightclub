import { z } from "zod";
import { ageFromDOB } from "./utils";

const ukPhone = z
  .string()
  .trim()
  .min(1, "Please enter a phone number")
  .regex(/^(\+44\s?|0)[\d\s]{9,13}$/, "Enter a valid UK phone number, e.g. 07700 900123");

const email = z.string().trim().min(1, "Please enter your email").email("Enter a valid email address");

const futureDate = z
  .string()
  .min(1, "Choose a date")
  .refine((v) => {
    const d = new Date(v + "T00:00:00");
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    return d >= today;
  }, "Choose a date from today onwards");

export const newsletterSchema = z.object({
  email,
  consent: z.literal(true, { errorMap: () => ({ message: "Please confirm you'd like to receive emails" }) }),
});
export type NewsletterValues = z.infer<typeof newsletterSchema>;

export const vipSchema = z.object({
  date: futureDate,
  guests: z.string().min(1, "How many guests?"),
  table: z.string().min(1, "Choose a preferred table"),
  occasion: z.string().min(1, "Choose an occasion"),
  packageId: z.string().optional(),
  firstName: z.string().trim().min(1, "First name is required").max(60),
  lastName: z.string().trim().min(1, "Last name is required").max(60),
  email,
  phone: ukPhone,
  notes: z.string().max(600, "Keep notes under 600 characters").optional(),
  over18: z.literal(true, { errorMap: () => ({ message: "All guests must be 18 or over" }) }),
});
export type VipValues = z.infer<typeof vipSchema>;

export const guestListSchema = z.object({
  firstName: z.string().trim().min(1, "First name is required").max(60),
  lastName: z.string().trim().min(1, "Last name is required").max(60),
  email,
  dob: z
    .string()
    .min(1, "Date of birth is required")
    .refine((v) => !Number.isNaN(new Date(v).getTime()), "Enter a valid date")
    .refine((v) => ageFromDOB(v) >= 18, "You must be 18 or over to join the guest list")
    .refine((v) => ageFromDOB(v) < 110, "Please check your date of birth"),
  phone: ukPhone,
  guests: z.string().min(1, "Select number of guests"),
  event: z.string().min(1, "Choose an event"),
  marketing: z.boolean(),
  privacy: z.literal(true, { errorMap: () => ({ message: "Please confirm you have read the privacy notice" }) }),
});
export type GuestListValues = z.infer<typeof guestListSchema>;

export const contactSchema = z.object({
  type: z.enum(["general", "private"]),
  name: z.string().trim().min(2, "Please enter your name"),
  email,
  phone: z.string().trim().optional(),
  subject: z.string().trim().min(2, "Add a subject"),
  eventDate: z.string().optional(),
  guests: z.string().optional(),
  message: z.string().trim().min(10, "Tell us a little more (10+ characters)").max(1500),
});
export type ContactValues = z.infer<typeof contactSchema>;
