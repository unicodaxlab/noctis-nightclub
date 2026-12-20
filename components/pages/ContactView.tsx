"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { Bus, Car, CircleCheck, LoaderCircle, Mail, MapPin, Navigation, Phone, TrainFront, TramFront, CarTaxiFront } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Accordion } from "../Accordion";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "../icons/Social";
import { useToast } from "../Toast";
import { Button, ButtonLink } from "../ui/Button";
import { DemoNotice, SampleBadge } from "../ui/DemoNotice";
import { Field, Input, Select, Textarea } from "../ui/Field";
import { SplitReveal } from "../ui/Reveal";
import { social } from "@/config/social";
import { venue } from "@/config/venue";
import { faqs } from "@/data/faqs";
import { appendStorage, STORAGE_KEYS } from "@/lib/storage";
import { cn, todayISO } from "@/lib/utils";
import { contactSchema, type ContactValues } from "@/lib/validation";

const transportIcons: Record<string, typeof Bus> = { Tram: TramFront, Train: TrainFront, "Night bus": Bus, Taxi: CarTaxiFront };

/** Designed map placeholder. Paste a Google Maps embed URL into config/venue.ts → mapEmbedUrl to replace it. */
function MapPanel() {
  if (venue.mapEmbedUrl) {
    return (
      <iframe
        src={venue.mapEmbedUrl}
        title={`Map showing ${venue.name}`}
        className="h-full w-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />
    );
  }
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#0b0814]" role="img" aria-label={`Stylised map of ${venue.address.line2}, ${venue.city}. Map embed not yet connected.`}>
      <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
        <defs>
          <pattern id="blocks" width="40" height="40" patternUnits="userSpaceOnUse" patternTransform="rotate(12)">
            <rect width="40" height="40" fill="none" />
            <rect x="4" y="4" width="32" height="32" rx="3" fill="#130d20" />
          </pattern>
          <radialGradient id="glow"><stop offset="0" stopColor="#8b5cf6" stopOpacity=".6" /><stop offset="1" stopColor="#8b5cf6" stopOpacity="0" /></radialGradient>
        </defs>
        <rect width="400" height="300" fill="url(#blocks)" />
        <path d="M-20 210 C 90 170, 170 230, 420 120" stroke="#2a1752" strokeWidth="18" fill="none" />
        <path d="M120 -20 L 230 320" stroke="#1c1033" strokeWidth="12" fill="none" />
        <path d="M-20 90 L 420 60" stroke="#1c1033" strokeWidth="9" fill="none" />
        <path d="M300 -20 L 260 320" stroke="#1c1033" strokeWidth="7" fill="none" />
        <circle cx="200" cy="150" r="70" fill="url(#glow)" />
      </svg>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
        <div className="relative flex flex-col items-center">
          <span className="absolute top-2 size-14 animate-ping rounded-full bg-violet/40 motion-reduce:animate-none" />
          <span className="relative grid size-14 place-items-center rounded-full bg-violet shadow-[0_0_40px_rgb(139_92_246/0.8)]">
            <MapPin className="size-6" aria-hidden />
          </span>
          <span className="mt-2 rounded-full bg-ink/80 px-3 py-1 text-xs font-semibold backdrop-blur">{venue.name}</span>
        </div>
      </div>
      <p className="absolute bottom-3 left-3 rounded-full bg-ink/80 px-3 py-1.5 text-[11px] text-mist backdrop-blur">
        Map placeholder — add an embed URL in config/venue.ts
      </p>
    </div>
  );
}

function EnquiryForm() {
  const toast = useToast();
  const [sent, setSent] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({ resolver: zodResolver(contactSchema), defaultValues: { type: "general" } });
  const type = watch("type");

  useEffect(() => {
    if (window.location.hash === "#private") setValue("type", "private");
  }, [setValue]);

  const onSubmit = async (v: ContactValues) => {
    await new Promise((r) => setTimeout(r, 800));
    const entry = appendStorage(STORAGE_KEYS.contactEnquiries, v);
    setSent(entry.reference);
    reset({ type: v.type });
    toast({ kind: "success", title: "Message saved (demo)", description: "Nothing has been sent to the venue." });
  };

  return (
    <div id="enquire" className="scroll-mt-28 rounded-[2rem] border border-line bg-night p-6 sm:p-10">
      <div role="tablist" aria-label="Enquiry type" className="grid grid-cols-2 rounded-full border border-line p-1">
        {([["general", "General enquiry"], ["private", "Private event"]] as const).map(([v, l]) => (
          <button
            key={v}
            role="tab"
            type="button"
            aria-selected={type === v}
            onClick={() => setValue("type", v)}
            className={cn("relative h-11 rounded-full text-sm font-semibold transition", type === v ? "text-white" : "text-mist hover:text-white")}
          >
            {type === v && <motion.span layoutId="contact-tab" className="absolute inset-0 -z-10 rounded-full bg-violet" />}
            {l}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="sent" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="py-10 text-center">
            <CircleCheck className="mx-auto size-12 text-lilac" aria-hidden />
            <p className="mt-5 font-display text-3xl font-bold">Message saved — demo</p>
            <p className="mx-auto mt-3 max-w-md text-mist">
              Reference <span className="font-mono text-lilac">{sent}</span>. This form is a frontend demonstration: your
              message is stored in this browser only and has <strong className="text-white">not</strong> been sent.
            </p>
            <Button variant="outline" className="mt-6" onClick={() => setSent(null)}>Send another</Button>
          </motion.div>
        ) : (
          <motion.form key="form" noValidate onSubmit={handleSubmit(onSubmit)} className="mt-8 grid gap-5 sm:grid-cols-2" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <input type="hidden" {...register("type")} />
            <Field id="c-name" label="Name" error={errors.name?.message}>
              <Input id="c-name" autoComplete="name" invalid={!!errors.name} {...register("name")} />
            </Field>
            <Field id="c-email" label="Email" error={errors.email?.message}>
              <Input id="c-email" type="email" autoComplete="email" inputMode="email" invalid={!!errors.email} {...register("email")} />
            </Field>
            <Field id="c-phone" label="Phone (optional)">
              <Input id="c-phone" type="tel" autoComplete="tel" inputMode="tel" {...register("phone")} />
            </Field>
            <Field id="c-subject" label="Subject" error={errors.subject?.message}>
              <Input id="c-subject" placeholder={type === "private" ? "e.g. 30th birthday — exclusive hire" : "e.g. Lost property"} invalid={!!errors.subject} {...register("subject")} />
            </Field>
            {type === "private" && (
              <>
                <Field id="c-date" label="Preferred date">
                  <Input id="c-date" type="date" min={todayISO()} {...register("eventDate")} />
                </Field>
                <Field id="c-guests" label="Expected guests">
                  <Select id="c-guests" {...register("guests")}>
                    <option value="">Select</option>
                    {["Up to 25", "25–60", "60–150", "150–400", "Full venue"].map((g) => <option key={g}>{g}</option>)}
                  </Select>
                </Field>
              </>
            )}
            <Field id="c-message" label="Message" error={errors.message?.message} className="sm:col-span-2">
              <Textarea id="c-message" invalid={!!errors.message} placeholder={type === "private" ? "Tell us about the occasion, timings and any ideas." : "How can we help?"} {...register("message")} />
            </Field>
            <div className="flex flex-col gap-4 sm:col-span-2">
              <Button type="submit" size="lg" disabled={isSubmitting}>
                {isSubmitting && <LoaderCircle className="size-5 animate-spin" aria-hidden />}
                {isSubmitting ? "Sending…" : "Send message"}
              </Button>
              <DemoNotice>Frontend demonstration — messages are saved in this browser only and are not delivered to the venue.</DemoNotice>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

export function ContactView() {
  const faqPreview = faqs.filter((f) => ["Entry requirements", "Dress code", "Accessibility", "Lost property"].includes(f.category)).slice(0, 5);

  return (
    <>
      <section className="container-lux pt-32 sm:pt-40">
        <div className="flex flex-wrap items-center gap-3">
          <p className="label text-lilac">Contact & location</p>
          <SampleBadge>Placeholder details</SampleBadge>
        </div>
        <h1 className="display-xl mt-6">
          <SplitReveal text="Find" />{" "}
          <span className="font-serif font-normal italic text-lilac"><SplitReveal text="the door." delay={0.15} /></span>
        </h1>
      </section>

      {/* Map + details */}
      <section className="container-lux mt-12 grid gap-5 lg:grid-cols-12" aria-label="Venue location">
        <div className="relative h-[22rem] overflow-hidden rounded-[2rem] border border-line sm:h-[30rem] lg:col-span-8 lg:h-auto lg:min-h-[32rem]">
          <MapPanel />
        </div>
        <div className="flex flex-col gap-5 lg:col-span-4">
          <div className="rounded-[2rem] border border-line bg-night p-7">
            <p className="label text-lilac">Address</p>
            <address className="mt-3 text-xl font-semibold not-italic leading-snug">
              {venue.name}<br />{venue.address.line1}<br />{venue.address.line2}<br />{venue.address.city} {venue.address.postcode}
            </address>
            <ButtonLink href={venue.directionsUrl} external className="mt-6 w-full">
              <Navigation className="size-4" aria-hidden /> Get directions
            </ButtonLink>
          </div>
          <div className="rounded-[2rem] border border-line bg-night p-7">
            <ul className="space-y-4">
              <li>
                <a href={`mailto:${venue.contact.email}`} className="group flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-violet/15 text-lilac"><Mail className="size-4" aria-hidden /></span>
                  <span><span className="block text-xs text-mist">Email</span><span className="font-semibold group-hover:text-lilac">{venue.contact.email}</span></span>
                </a>
              </li>
              <li>
                <a href={`tel:${venue.contact.phoneHref}`} className="group flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-full bg-violet/15 text-lilac"><Phone className="size-4" aria-hidden /></span>
                  <span><span className="block text-xs text-mist">Phone</span><span className="font-semibold tabular-nums group-hover:text-lilac">{venue.contact.phone}</span></span>
                </a>
              </li>
            </ul>
            <div className="mt-6 flex gap-2 border-t border-line pt-5">
              {[
                { href: social.instagram.url, Icon: InstagramIcon, l: "Instagram" },
                { href: social.tiktok.url, Icon: TikTokIcon, l: "TikTok" },
                { href: social.facebook.url, Icon: FacebookIcon, l: "Facebook" },
              ].map(({ href, Icon, l }) => (
                <a key={l} href={href} target="_blank" rel="noopener noreferrer" aria-label={`${venue.name} on ${l}`} className="grid size-11 place-items-center rounded-full border border-line transition hover:border-lilac hover:bg-lilac/10">
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Hours, transport, parking */}
      <section className="container-lux grid gap-5 py-5 lg:grid-cols-3" aria-label="Visiting information">
        <div className="rounded-[2rem] border border-line bg-night p-7">
          <h2 className="label text-lilac">Opening times</h2>
          <ul className="mt-4 divide-y divide-line text-sm">
            {venue.openingHours.map((d) => (
              <li key={d.day} className="flex justify-between gap-4 py-2.5">
                <span className="text-mist">{d.day}</span>
                <span className="text-right">
                  <span className={d.hours === "Closed" ? "text-mist/60" : "tabular-nums"}>{d.hours}</span>
                  {d.note && <span className="block text-xs text-lilac">{d.note}</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-[2rem] border border-line bg-night p-7">
          <h2 className="label text-lilac">Getting here</h2>
          <ul className="mt-4 space-y-4">
            {venue.transport.map((t) => {
              const Icon = transportIcons[t.mode] ?? Bus;
              return (
                <li key={t.mode} className="flex gap-3">
                  <Icon className="mt-0.5 size-5 shrink-0 text-lilac" aria-hidden />
                  <p className="text-sm"><span className="font-semibold">{t.mode}.</span> <span className="text-mist">{t.detail}</span></p>
                </li>
              );
            })}
          </ul>
        </div>
        <div className="rounded-[2rem] border border-line bg-night p-7">
          <h2 className="label text-lilac">Parking</h2>
          <Car className="mt-4 size-6 text-lilac" aria-hidden />
          <p className="mt-3 text-sm leading-relaxed text-mist">{venue.parking}</p>
          <p className="mt-6 rounded-2xl border border-rose/30 bg-rose/[0.05] p-4 text-sm text-fog">
            Strictly {venue.policies.minimumAge}+. Bring valid photo ID — {venue.policies.acceptedId.slice(0, 2).join(" or ")}.
          </p>
        </div>
      </section>

      {/* Forms + FAQ preview */}
      <section className="container-lux grid gap-12 py-20 sm:py-28 lg:grid-cols-12" aria-labelledby="write-title">
        <div className="lg:col-span-7">
          <h2 id="write-title" className="display-md">Write to us.</h2>
          <p className="mt-3 mb-8 text-mist">General questions, lost property, press or private hire — we reply within two working days.</p>
          <EnquiryForm />
        </div>
        <div className="lg:col-span-5">
          <h2 className="display-md">Quick answers</h2>
          <Accordion className="mt-8" items={faqPreview.map((f, i) => ({ id: `cf-${i}`, title: f.q, content: f.a, meta: f.category }))} />
          <Link href="/faq" className="mt-6 inline-flex font-semibold text-lilac hover:text-white">See all FAQs →</Link>
        </div>
      </section>
    </>
  );
}
