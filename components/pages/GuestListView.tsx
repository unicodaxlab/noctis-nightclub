"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { Check, CircleCheck, Crown, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { LogoMark } from "../Logo";
import { useToast } from "../Toast";
import { Button } from "../ui/Button";
import { DemoNotice } from "../ui/DemoNotice";
import { Checkbox, Field, Input, Select } from "../ui/Field";
import { Photo } from "../ui/Photo";
import { venue } from "@/config/venue";
import { events, isPast } from "@/data/events";
import { images } from "@/data/images";
import { useToday } from "@/lib/hooks";
import { appendStorage, STORAGE_KEYS } from "@/lib/storage";
import { dateParts } from "@/lib/utils";
import { guestListSchema, type GuestListValues } from "@/lib/validation";

const PERKS = ["Free or reduced entry before midnight", "Priority access to presales", "Birthday perks for you and your group", "Returned tickets for sold-out nights"];

/** The live "membership card" preview — updates as the visitor types. */
function MemberCard({ name, eventTitle, guests, reference }: { name: string; eventTitle?: string; guests?: string; reference?: string }) {
  return (
    <motion.div
      initial={{ rotateX: 20, opacity: 0, y: 30 }}
      animate={{ rotateX: 0, opacity: 1, y: 0 }}
      transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] as const }}
      style={{ transformPerspective: 1200 }}
      className="relative aspect-[1.586/1] w-full max-w-md overflow-hidden rounded-[1.75rem] border border-lilac/30 shadow-[0_40px_100px_-30px_rgb(139_92_246/0.8)]"
    >
      <Photo src={images.sequins} alt="" tint="deep" />
      <div className="absolute inset-0 bg-gradient-to-br from-midnight/80 via-ink/70 to-ink/90" />
      <div aria-hidden className="absolute -inset-x-10 top-0 h-full -skew-x-12 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      <div className="relative flex h-full flex-col justify-between p-6 sm:p-7">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2">
            <LogoMark className="size-7" />
            <span className="font-display text-sm font-extrabold tracking-[0.3em]">NOCTIS</span>
          </div>
          <span className="rounded-full border border-lilac/40 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-lilac">
            {reference ? "Demo pass" : "Guest list"}
          </span>
        </div>
        <div>
          <p className="text-[10px] uppercase tracking-[0.25em] text-mist">Member</p>
          <p className="mt-1 truncate font-display text-2xl font-bold tracking-tight sm:text-3xl">{name || "Your name here"}</p>
          <div className="mt-3 flex items-end justify-between gap-3 text-xs">
            <p className="truncate text-fog">{eventTitle ?? "Choose an event"}{guests ? ` · +${Number(guests) - 1}` : ""}</p>
            <p className="font-mono text-lilac">{reference ?? "NOC-••••••"}</p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function GuestListView() {
  const toast = useToast();
  const today = useToday();
  const [done, setDone] = useState<{ name: string; ref: string; event?: string; guests: string } | null>(null);
  const options = events.filter((e) => !isPast(e, today)).sort((a, b) => a.date.localeCompare(b.date));

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<GuestListValues>({
    resolver: zodResolver(guestListSchema),
    defaultValues: { marketing: false, guests: "1", event: "" },
  });

  useEffect(() => {
    const ev = new URLSearchParams(window.location.search).get("event");
    if (ev && events.some((e) => e.slug === ev)) setValue("event", ev);
  }, [setValue]);

  const first = watch("firstName") ?? "";
  const last = watch("lastName") ?? "";
  const evSlug = watch("event");
  const guests = watch("guests");
  const chosen = events.find((e) => e.slug === evSlug);

  const onSubmit = async (v: GuestListValues) => {
    await new Promise((r) => setTimeout(r, 900));
    const entry = appendStorage(STORAGE_KEYS.guestList, v);
    setDone({ name: `${v.firstName} ${v.lastName}`, ref: entry.reference, event: events.find((e) => e.slug === v.event)?.title, guests: v.guests });
    toast({ kind: "success", title: "Demo pass created", description: "Saved in this browser only." });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const onInvalid = () => toast({ kind: "error", title: "Please check the form", description: "Some fields need your attention." });

  return (
    <section className="relative overflow-hidden pt-28 pb-24 sm:pt-36">
      <div aria-hidden className="pointer-events-none absolute -left-40 top-20 size-[40rem] rounded-full bg-midnight/80 blur-[160px]" />
      <div className="container-lux relative grid gap-14 lg:grid-cols-12">
        {/* Left: exclusive pitch + card */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <p className="label inline-flex items-center gap-2 text-lilac"><Crown className="size-4" aria-hidden /> Exclusive access</p>
            <h1 className="mt-6 font-display text-[clamp(3rem,7vw,5.5rem)] font-extrabold leading-[0.9] tracking-[-0.045em]">
              Your name.<br />
              <span className="font-serif font-normal italic tracking-[-0.02em] text-lilac">On the list.</span>
            </h1>
            <p className="mt-6 max-w-md text-lg text-fog">
              Join the {venue.name} guest list for the nights you don&apos;t want to queue for.
            </p>
            <ul className="mt-8 space-y-3">
              {PERKS.map((p) => (
                <li key={p} className="flex items-center gap-3 text-fog">
                  <span className="grid size-6 place-items-center rounded-full bg-violet/20"><Check className="size-3.5 text-lilac" aria-hidden /></span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-10">
              <MemberCard name={done ? done.name : `${first} ${last}`.trim()} eventTitle={done?.event ?? chosen?.title} guests={done?.guests ?? guests} reference={done?.ref} />
            </div>
          </div>
        </div>

        {/* Right: form */}
        <div className="lg:col-span-6 lg:col-start-7">
          <AnimatePresence mode="wait">
            {done ? (
              <motion.div key="done" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-[2rem] border border-lilac/25 bg-night p-8 sm:p-10">
                <CircleCheck className="size-12 text-lilac" aria-hidden />
                <h2 className="mt-6 font-display text-4xl font-bold tracking-tight">You&apos;re on the (demo) list.</h2>
                <p className="mt-4 text-fog">
                  Thanks {done.name.split(" ")[0]}. Your demo pass <span className="font-mono text-lilac">{done.ref}</span> is saved in this browser.
                </p>
                <DemoNotice className="mt-6">
                  Submitting this form does <strong className="text-white">not</strong> register you with the actual venue. No details have been sent anywhere. Connect a CRM or guest-list provider before launch.
                </DemoNotice>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button onClick={() => { reset(); setDone(null); }} variant="outline">Register someone else</Button>
                  <Link href="/events" className="inline-flex h-12 items-center px-2 font-semibold text-lilac hover:text-white">Browse events →</Link>
                </div>
              </motion.div>
            ) : (
              <motion.form key="form" noValidate onSubmit={handleSubmit(onSubmit, onInvalid)} className="rounded-[2rem] border border-line bg-night/80 p-6 backdrop-blur sm:p-10" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <h2 className="font-display text-3xl font-bold tracking-tight">Guest list registration</h2>
                <p className="mt-2 text-sm text-mist">All fields required unless marked optional. {venue.policies.minimumAge}+ only.</p>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">
                  <Field id="gl-first" label="First name" error={errors.firstName?.message}>
                    <Input id="gl-first" autoComplete="given-name" invalid={!!errors.firstName} {...register("firstName")} />
                  </Field>
                  <Field id="gl-last" label="Last name" error={errors.lastName?.message}>
                    <Input id="gl-last" autoComplete="family-name" invalid={!!errors.lastName} {...register("lastName")} />
                  </Field>
                  <Field id="gl-email" label="Email" error={errors.email?.message} className="sm:col-span-2">
                    <Input id="gl-email" type="email" inputMode="email" autoComplete="email" invalid={!!errors.email} {...register("email")} />
                  </Field>
                  <Field id="gl-dob" label="Date of birth" error={errors.dob?.message} hint="Used to confirm you're 18+.">
                    <Input id="gl-dob" type="date" autoComplete="bday" invalid={!!errors.dob} {...register("dob")} />
                  </Field>
                  <Field id="gl-phone" label="UK mobile" error={errors.phone?.message}>
                    <Input id="gl-phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="07700 900123" invalid={!!errors.phone} {...register("phone")} />
                  </Field>
                  <Field id="gl-guests" label="Number of guests (incl. you)" error={errors.guests?.message}>
                    <Select id="gl-guests" invalid={!!errors.guests} {...register("guests")}>
                      {Array.from({ length: 6 }, (_, i) => String(i + 1)).map((n) => <option key={n} value={n}>{n}</option>)}
                    </Select>
                  </Field>
                  <Field id="gl-event" label="Preferred event" error={errors.event?.message}>
                    <Select id="gl-event" invalid={!!errors.event} {...register("event")}>
                      <option value="">Choose an event</option>
                      {options.map((e) => (
                        <option key={e.slug} value={e.slug}>{dateParts(e.date).day} {dateParts(e.date).month} — {e.title}</option>
                      ))}
                    </Select>
                  </Field>
                </div>

                <div className="mt-8 space-y-4 border-t border-line pt-6">
                  <Checkbox id="gl-marketing" label="Optional: send me news, presales and offers by email and SMS. I can unsubscribe at any time." {...register("marketing")} />
                  <Checkbox
                    id="gl-privacy"
                    error={errors.privacy?.message}
                    label={<>I have read the <Link href="/privacy" className="text-lilac underline underline-offset-4">privacy notice</Link> and understand how my details will be used.</>}
                    {...register("privacy")}
                  />
                </div>

                <div className="mt-6 rounded-2xl bg-white/[0.03] p-4 text-xs leading-relaxed text-mist">
                  <strong className="text-fog">Privacy notice:</strong> {venue.legalName} would use these details only to manage
                  the guest list and, if you opt in, to send marketing. Your date of birth confirms age eligibility. You can ask
                  us to delete your data at any time.
                </div>

                <Button type="submit" size="lg" className="mt-6 w-full" disabled={isSubmitting}>
                  {isSubmitting && <LoaderCircle className="size-5 animate-spin" aria-hidden />}
                  {isSubmitting ? "Adding you…" : "Join the guest list"}
                </Button>
                <DemoNotice className="mt-4">
                  Frontend demonstration — submitting saves to this browser&apos;s local storage only and does not register you with the venue.
                </DemoNotice>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
