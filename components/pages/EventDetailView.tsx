"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock, IdCard, MapPin, Music2, Shirt, Ticket } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { Accordion } from "../Accordion";
import { Countdown } from "../Countdown";
import { AvailabilityBadge, EventCard } from "../EventCard";
import { ShareButtons } from "../ShareButtons";
import { TicketSelector } from "../TicketSelector";
import { ButtonLink } from "../ui/Button";
import { SampleBadge } from "../ui/DemoNotice";
import { Photo } from "../ui/Photo";
import { Reveal } from "../ui/Reveal";
import { venue } from "@/config/venue";
import { getArtist } from "@/data/artists";
import { events, isPast, type ClubEvent } from "@/data/events";
import { useToday } from "@/lib/hooks";
import { dateParts, formatDate } from "@/lib/utils";

const TERMS = [
  { id: "age", title: "Age & ID", content: `Strictly ${venue.policies.minimumAge}+. Valid photo ID required: ${venue.policies.acceptedId.join(", ")}. Challenge 25 applies.` },
  { id: "entry", title: "Entry & last entry", content: `Last entry is ${venue.policies.lastEntry.toLowerCase()}. Tickets do not guarantee entry after this time. Searches are a condition of entry and management reserves the right to refuse admission.` },
  { id: "refunds", title: "Refunds", content: "Tickets are non-refundable unless the event is cancelled, rescheduled or materially changed, in which case face value and fees are refunded. Your statutory rights are unaffected." },
  { id: "transfer", title: "Name changes & resale", content: "Free name changes up to 24 hours before doors. Resale above face value is not permitted and tickets bought from unofficial resellers may be refused." },
  { id: "fees", title: "Booking fees", content: "The booking fee is shown before you reserve and included in the total. There are no hidden charges at checkout." },
];

function Hero({ event, past }: { event: ClubEvent; past: boolean }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "28%"]);
  const d = dateParts(event.date);

  return (
    <section ref={ref} className="relative isolate flex min-h-[88svh] flex-col overflow-hidden">
      <motion.div className="absolute inset-0 -z-10 scale-110" style={{ y }}>
        <Photo src={event.image} alt={event.imageAlt} priority tint="deep" imgClassName={past ? "grayscale" : ""} />
      </motion.div>
      <div aria-hidden className="absolute inset-0 -z-10 bg-gradient-to-t from-ink via-ink/50 to-ink/40" />
      <div aria-hidden className="absolute inset-y-0 left-0 -z-10 w-2/3 bg-gradient-to-r from-ink/80 to-transparent" />

      {/* Giant date in the background */}
      <p
        aria-hidden
        className="text-outline pointer-events-none absolute -right-4 top-24 -z-10 select-none font-display text-[38vw] font-extrabold leading-none tracking-[-0.06em] opacity-60 lg:text-[26rem]"
      >
        {d.day}
      </p>

      <div className="container-lux flex flex-1 flex-col justify-end pt-32 pb-12">
        <Link href="/events" className="group mb-auto inline-flex w-fit items-center gap-2 text-sm text-fog hover:text-white">
          <ArrowLeft className="size-4 transition group-hover:-translate-x-1" aria-hidden /> All events
        </Link>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] as const }}
          className="mt-16 max-w-5xl"
        >
          <div className="flex flex-wrap items-center gap-2">
            <AvailabilityBadge event={event} past={past} />
            <span className="rounded-full border border-white/15 bg-ink/40 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider backdrop-blur">
              {event.category}
            </span>
            <SampleBadge className="bg-ink/40">Sample event</SampleBadge>
          </div>
          <p className="mt-6 font-serif text-2xl italic text-lilac sm:text-3xl">
            {d.weekday} {Number(d.day)} {dateParts(event.date).month.charAt(0) + dateParts(event.date).month.slice(1).toLowerCase()}
          </p>
          <h1 className="display-xl mt-2 text-balance">{event.title}</h1>
          <p className="mt-4 max-w-2xl text-xl text-fog">{event.subtitle}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="mt-10 flex flex-col gap-6 border-t border-white/15 pt-6 lg:flex-row lg:items-center lg:justify-between"
        >
          <dl className="grid grid-cols-2 gap-x-8 gap-y-4 text-sm sm:flex sm:flex-wrap">
            <div className="flex items-center gap-2"><CalendarDays className="size-4 text-lilac" aria-hidden /><dt className="sr-only">Date</dt><dd>{formatDate(event.date)}</dd></div>
            <div className="flex items-center gap-2"><Clock className="size-4 text-lilac" aria-hidden /><dt className="sr-only">Times</dt><dd>{event.doors} – {event.close}</dd></div>
            <div className="flex items-center gap-2"><Music2 className="size-4 text-lilac" aria-hidden /><dt className="sr-only">Genres</dt><dd>{event.genres.join(", ")}</dd></div>
            <div className="flex items-center gap-2"><IdCard className="size-4 text-lilac" aria-hidden /><dt className="sr-only">Age</dt><dd>{venue.policies.minimumAge}+ · ID</dd></div>
          </dl>
          <div className="flex flex-wrap items-center gap-4">
            {!past && event.countdown && <Countdown date={event.date} time={event.doors} compact />}
            {!past && event.availability !== "sold-out" && (
              <ButtonLink href="#tickets" size="lg">
                <Ticket className="size-5" aria-hidden /> Get tickets
              </ButtonLink>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export function EventDetailView({ event }: { event: ClubEvent }) {
  const today = useToday();
  const past = isPast(event, today);
  const similar = events
    .filter((e) => e.slug !== event.slug && !isPast(e, today))
    .map((e) => ({ e, score: e.genres.filter((g) => event.genres.includes(g)).length + (e.category === event.category ? 1 : 0) }))
    .sort((a, b) => b.score - a.score || a.e.date.localeCompare(b.e.date))
    .slice(0, 3)
    .map((x) => x.e);

  return (
    <>
      <Hero event={event} past={past} />

      <div className="container-lux grid gap-14 py-16 sm:py-24 lg:grid-cols-12 lg:gap-16">
        {/* Tickets: first on mobile, sticky sidebar on desktop */}
        <aside id="tickets" className="order-1 lg:order-2 lg:col-span-5">
          <div className="lg:sticky lg:top-28">
            <div className="mb-5 flex items-end justify-between gap-4">
              <h2 className="display-md">Tickets</h2>
              <span className="text-xs text-mist">Prices in GBP</span>
            </div>
            {past ? (
              <div className="rounded-[1.75rem] border border-line bg-night p-6">
                <p className="font-display text-2xl font-bold">This night has been and gone.</p>
                <p className="mt-2 text-mist">Relive it in the gallery, or catch the next one.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href="/gallery">View gallery</ButtonLink>
                  <ButtonLink href="/events" variant="outline">Upcoming events</ButtonLink>
                </div>
              </div>
            ) : event.availability === "sold-out" ? (
              <div className="rounded-[1.75rem] border border-rose/30 bg-rose/[0.05] p-6">
                <p className="font-display text-2xl font-bold">Sold out</p>
                <p className="mt-2 text-mist">Join the guest list to hear first about returned tickets and the next date.</p>
                <ButtonLink href={`/guest-list?event=${event.slug}`} className="mt-6">Join the guest list</ButtonLink>
              </div>
            ) : (
              <TicketSelector event={event} />
            )}
          </div>
        </aside>

        <div className="order-2 space-y-20 lg:order-1 lg:col-span-7">
          <Reveal as="section" aria-labelledby="about-night">
            <h2 id="about-night" className="label text-lilac">The night</h2>
            <div className="mt-5 space-y-5">
              {event.description.map((p, i) => (
                <p key={i} className={i === 0 ? "font-display text-2xl font-semibold leading-snug tracking-tight sm:text-3xl" : "text-lg leading-relaxed text-mist"}>
                  {p}
                </p>
              ))}
            </div>
            <ShareButtons title={`${event.title} at ${venue.name}`} text={event.subtitle} className="mt-8" />
          </Reveal>

          <Reveal as="section" aria-labelledby="lineup">
            <div className="flex items-end justify-between gap-4">
              <h2 id="lineup" className="label text-lilac">Line-up & set times</h2>
              <SampleBadge>Fictional artists</SampleBadge>
            </div>
            <ol className="mt-6 border-t border-line">
              {event.lineup.map((slot, i) => {
                const artist = slot.artistSlug ? getArtist(slot.artistSlug) : undefined;
                return (
                  <li key={i} className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 border-b border-line py-5 sm:grid-cols-[8.5rem_1fr_auto]">
                    <span className="order-2 whitespace-nowrap text-sm tabular-nums text-mist sm:order-1">{slot.time}</span>
                    <div className="order-1 min-w-0 sm:order-2">
                      <p className="flex items-center gap-2">
                        {slot.headliner && <span className="size-2 shrink-0 rounded-full bg-violet" aria-label="Headliner" />}
                        <span className={slot.headliner ? "font-display text-2xl font-bold tracking-tight sm:text-3xl" : "font-display text-xl font-semibold"}>
                          {slot.name}
                        </span>
                      </p>
                      {artist && <p className="mt-0.5 truncate text-sm text-mist">{artist.tagline}</p>}
                    </div>
                    <div className="order-3 col-span-2 flex items-center gap-3 sm:col-span-1">
                      <span className="rounded-full border border-line px-3 py-1 text-xs text-fog">{slot.room}</span>
                      {artist && (
                        <Link href={`/djs?artist=${artist.slug}`} className="inline-flex items-center gap-1 text-sm font-semibold text-lilac hover:text-white" aria-label={`About ${artist.name}`}>
                          Profile <ArrowUpRight className="size-3.5" aria-hidden />
                        </Link>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </Reveal>

          <Reveal as="section" aria-labelledby="venue-info" className="grid gap-4 sm:grid-cols-2">
            <h2 id="venue-info" className="label text-lilac sm:col-span-2">Before you go</h2>
            {[
              { Icon: MapPin, title: "Venue", body: `${venue.name}, ${venue.address.line1}, ${venue.address.line2}, ${venue.address.city} ${venue.address.postcode}`, link: { href: "/contact", label: "Directions & transport" } },
              { Icon: Shirt, title: "Dress code", body: event.dressCode ?? venue.policies.dressCode },
              { Icon: IdCard, title: "Entry", body: `${venue.policies.minimumAge}+ only. Bring valid photo ID. Last entry ${venue.policies.lastEntry.toLowerCase()}.` },
              { Icon: Music2, title: "Rooms & genres", body: `${Array.from(new Set(event.lineup.map((l) => l.room))).join(" · ")} — ${event.genres.join(", ")}` },
            ].map(({ Icon, title, body, link }) => (
              <div key={title} className="rounded-3xl border border-line bg-night p-6">
                <Icon className="size-5 text-lilac" aria-hidden />
                <p className="mt-4 font-semibold">{title}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-mist">{body}</p>
                {link && (
                  <Link href={link.href} className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-lilac hover:text-white">
                    {link.label} <ArrowUpRight className="size-3.5" aria-hidden />
                  </Link>
                )}
              </div>
            ))}
          </Reveal>

          <Reveal as="section" aria-labelledby="terms">
            <h2 id="terms" className="label text-lilac">Ticket terms & conditions</h2>
            <Accordion className="mt-4" items={TERMS} />
            <p className="mt-4 text-sm text-mist">
              Full terms in our <Link href="/terms" className="text-lilac underline underline-offset-4">Terms & Conditions</Link>.
            </p>
          </Reveal>
        </div>
      </div>

      {similar.length > 0 && (
        <section className="border-t border-line bg-night py-20 sm:py-28" aria-labelledby="similar">
          <div className="container-lux">
            <div className="flex items-end justify-between gap-4">
              <h2 id="similar" className="display-md">You might also like</h2>
              <Link href="/events" className="hidden font-semibold text-lilac hover:text-white sm:block">All events</Link>
            </div>
            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {similar.map((e, i) => (
                <Reveal key={e.slug} delay={i * 0.08}>
                  <EventCard event={e} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
