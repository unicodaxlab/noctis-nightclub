"use client";

import { motion } from "framer-motion";
import { ArrowDown, Cake, Briefcase, PartyPopper, Wine } from "lucide-react";
import { useState } from "react";
import { BookingForm } from "../BookingForm";
import { VIPCard } from "../VIPCard";
import { ButtonLink } from "../ui/Button";
import { DemoNotice, SampleBadge } from "../ui/DemoNotice";
import { Photo } from "../ui/Photo";
import { Reveal, SplitReveal } from "../ui/Reveal";
import { venue } from "@/config/venue";
import { images } from "@/data/images";
import { bottleMenu, occasionPackages, vipPackages } from "@/data/vip-packages";
import { formatGBP } from "@/lib/utils";

const occasionIcons = { birthday: Cake, private: PartyPopper, corporate: Briefcase };

const STEPS = [
  { t: "Enquire", d: "Tell us the date, group size and the table you'd love." },
  { t: "Host confirms", d: "A VIP host checks availability and tailors your night." },
  { t: "Secure it", d: "Pay a deposit through a secure link to confirm the table." },
  { t: "Arrive", d: "Skip the queue. Your host walks you straight to the table." },
];

export function VipView() {
  const [pkg, setPkg] = useState<string | undefined>();

  const choose = (id: string) => {
    setPkg(id);
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      {/* Invitation-style hero */}
      <section className="relative isolate overflow-hidden pt-28 pb-10 sm:pt-32">
        <div className="absolute inset-0 -z-10">
          <Photo src={images.bubbles} alt="Golden champagne bubbles rising in a glass" priority tint="deep" />
          <div className="absolute inset-0 bg-ink/60" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgb(139_92_246/0.35),transparent_60%)]" />
        </div>
        <div className="container-lux">
          <div className="relative rounded-[2.5rem] border border-lilac/25 p-2">
            <div className="rounded-[2.1rem] border border-lilac/15 px-6 py-16 text-center sm:px-12 sm:py-24">
              <motion.p
                initial={{ opacity: 0, letterSpacing: "0.6em" }}
                animate={{ opacity: 1, letterSpacing: "0.3em" }}
                transition={{ duration: 1.4 }}
                className="label text-lilac"
              >
                {venue.name} · Private hospitality
              </motion.p>
              <h1 className="mx-auto mt-8 max-w-5xl font-serif text-[clamp(3.5rem,10vw,9rem)] italic leading-[0.9] tracking-[-0.02em]">
                <SplitReveal text="Reserved" delay={0.2} />
                <span className="block font-display font-extrabold not-italic tracking-[-0.05em]">
                  <SplitReveal text="FOR YOU." delay={0.45} />
                </span>
              </h1>
              <Reveal delay={0.7}>
                <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-fog">
                  VIP table bookings in {venue.city}: bottle service, private hosts, fast-track entry and the best views
                  of the floor. Birthdays, celebrations and corporate nights, done properly.
                </p>
                <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
                  <ButtonLink href="#book" size="lg">Start your enquiry</ButtonLink>
                  <ButtonLink href="#packages" variant="outline" size="lg">
                    Compare packages <ArrowDown className="size-4" aria-hidden />
                  </ButtonLink>
                </div>
              </Reveal>
            </div>
            {/* corner ornaments */}
            {["left-6 top-6", "right-6 top-6 rotate-90", "right-6 bottom-6 rotate-180", "left-6 bottom-6 -rotate-90"].map((c) => (
              <svg key={c} viewBox="0 0 24 24" className={`absolute hidden size-6 text-lilac/60 sm:block ${c}`} aria-hidden>
                <path d="M2 14V2h12" fill="none" stroke="currentColor" strokeWidth="1" />
                <circle cx="2" cy="2" r="1.4" fill="currentColor" />
              </svg>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section id="packages" className="container-lux py-24 sm:py-28" aria-labelledby="packages-title">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="label text-lilac">Table types</p>
            <h2 id="packages-title" className="display-lg mt-4">Choose your vantage point.</h2>
          </div>
          <SampleBadge>Sample minimum spends</SampleBadge>
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {vipPackages.map((p, i) => (
            <Reveal key={p.id} delay={i * 0.08}>
              <VIPCard pkg={p} onSelect={choose} selected={pkg === p.id} className="h-full" />
            </Reveal>
          ))}
        </div>
        <p className="mt-6 max-w-2xl text-sm text-mist">
          A minimum spend is the amount your group commits to spend on drinks at the table — it is not an entry fee.
        </p>
      </section>

      {/* Bottle service */}
      <section className="border-y border-line bg-night" aria-labelledby="bottles-title">
        <div className="container-lux grid gap-12 py-24 sm:py-28 lg:grid-cols-12">
          <Reveal className="relative lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
              <Photo src={images.champagneSparkle} alt="A guest in a sparkling dress holding champagne" sizes="(min-width:1024px) 40vw, 100vw" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent" />
              <p className="absolute bottom-6 left-6 right-6 font-serif text-2xl italic">
                Sparklers, a bottle parade and your name in lights.
              </p>
            </div>
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <p className="label text-lilac">Bottle service</p>
            <h2 id="bottles-title" className="display-md mt-4">The menu, presented properly.</h2>
            <div className="mt-10 space-y-10">
              {bottleMenu.map((cat, i) => (
                <Reveal key={cat.category} delay={i * 0.08}>
                  <h3 className="flex items-center gap-3 font-serif text-2xl italic text-lilac">
                    <Wine className="size-5" aria-hidden /> {cat.category}
                  </h3>
                  <ul className="mt-4">
                    {cat.items.map((it) => (
                      <li key={it.name} className="flex items-baseline gap-3 py-2">
                        <span className="font-medium">{it.name}</span>
                        <span aria-hidden className="mb-1 flex-1 border-b border-dotted border-lilac/25" />
                        <span className="font-display text-lg font-bold tabular-nums">{formatGBP(it.price)}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              ))}
            </div>
            <p className="mt-8 text-xs text-mist">Sample prices for presentation. Please drink responsibly — free water at every table.</p>
          </div>
        </div>
      </section>

      {/* Occasions */}
      <section id="occasions" className="container-lux py-24 sm:py-28" aria-labelledby="occasions-title">
        <p className="label text-lilac">Occasions</p>
        <h2 id="occasions-title" className="display-lg mt-4 max-w-3xl">Birthdays, private parties & corporate nights.</h2>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {occasionPackages.map((o, i) => {
            const Icon = occasionIcons[o.id as keyof typeof occasionIcons];
            return (
              <Reveal key={o.id} delay={i * 0.1}>
                <article className="group relative flex aspect-[4/5] flex-col justify-end overflow-hidden rounded-[2rem] p-7">
                  <Photo src={o.image} alt={o.imageAlt} sizes="(min-width:1024px) 33vw, 100vw" imgClassName="transition-transform duration-[1.6s] ease-lux group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
                  <div className="relative">
                    <span className="grid size-12 place-items-center rounded-full border border-lilac/30 bg-ink/50 backdrop-blur">
                      <Icon className="size-5 text-lilac" aria-hidden />
                    </span>
                    <h3 className="mt-5 font-display text-3xl font-bold tracking-tight">{o.title}</h3>
                    <p className="mt-2 text-fog">{o.copy}</p>
                    <a href="#book" className="mt-5 inline-flex font-semibold text-lilac hover:text-white">Enquire →</a>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* How it works */}
      <section className="container-lux pb-8" aria-label="How booking works">
        <ol className="grid gap-px overflow-hidden rounded-[2rem] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.t} className="bg-ink p-7">
              <span className="font-serif text-4xl italic text-lilac">{i + 1}</span>
              <p className="mt-4 font-display text-xl font-bold">{s.t}</p>
              <p className="mt-2 text-sm text-mist">{s.d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Booking enquiry */}
      <section id="book" className="container-lux scroll-mt-24 py-24 sm:py-28" aria-labelledby="book-title">
        <div className="mb-12 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="label text-lilac">VIP enquiry</p>
            <h2 id="book-title" className="display-lg mt-4">Plan your table.</h2>
          </div>
          <DemoNotice className="lg:col-span-5">
            This enquiry is a <strong className="text-white">frontend demonstration</strong>. It does not create a real
            reservation or contact the venue. For real bookings, connect this form to your booking system.
          </DemoNotice>
        </div>
        <BookingForm packageId={pkg} onPackageChange={setPkg} />
      </section>
    </>
  );
}
