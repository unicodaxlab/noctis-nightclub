"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, ArrowUpRight, Clock, MapPin, Navigation } from "lucide-react";
import Link from "next/link";
import { useRef } from "react";
import { AnimatedWordmark } from "../Logo";
import { Countdown } from "../Countdown";
import { EventCard } from "../EventCard";
import { Newsletter } from "../Newsletter";
import { InstagramIcon, TikTokIcon } from "../icons/Social";
import { ButtonLink } from "../ui/Button";
import { SampleBadge } from "../ui/DemoNotice";
import { Photo } from "../ui/Photo";
import { Reveal, SplitReveal } from "../ui/Reveal";
import { social } from "@/config/social";
import { venue } from "@/config/venue";
import { artists } from "@/data/artists";
import { events, isPast } from "@/data/events";
import { gallery, socialGrid } from "@/data/gallery";
import { images } from "@/data/images";
import { vipPackages } from "@/data/vip-packages";
import { useToday } from "@/lib/hooks";
import { dateParts, formatGBP } from "@/lib/utils";

const MARQUEE = ["Techno", "House", "Afro House", "Amapiano", "R&B", "UK Garage", "Drum & Bass", "Disco"];

function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", reduce ? "0%" : "22%"]);
  const scale = useTransform(scrollYProgress, [0, 1], [1.08, reduce ? 1.08 : 1.2]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const today = useToday();
  const next = events.filter((e) => !isPast(e, today) && e.availability !== "sold-out").sort((a, b) => a.date.localeCompare(b.date))[0];

  return (
    <section ref={ref} className="relative isolate flex min-h-[100svh] flex-col overflow-hidden" aria-label="Welcome">
      <motion.div className="absolute inset-0 -z-20" style={{ y, scale }}>
        <Photo src={images.heroCrowd} alt="A packed dancefloor facing a stage washed in light" priority tint="deep" />
      </motion.div>
      {/* Atmosphere: moving light beams + vignette */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-1/4 top-0 h-[120%] w-[70%] origin-top animate-beam bg-[conic-gradient(from_200deg_at_50%_0%,transparent_0deg,rgb(139_92_246/0.35)_18deg,transparent_40deg)] blur-2xl" />
        <div className="absolute -right-1/4 top-0 h-[120%] w-[70%] origin-top animate-beam bg-[conic-gradient(from_140deg_at_50%_0%,transparent_0deg,rgb(196_181_253/0.22)_14deg,transparent_34deg)] blur-2xl [animation-delay:-4s]" />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/70 via-ink/10 to-ink" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,rgb(5_4_9/0.85)_100%)]" />
      </div>

      <motion.div style={{ opacity: fade }} className="container-lux flex flex-1 flex-col justify-end pt-32 pb-10 sm:pb-14">
        <AnimatedWordmark className="mb-8 text-lilac sm:mb-10" />
        <h1 className="display-xl max-w-[12ch] text-balance">
          <SplitReveal text="WHERE THE NIGHT" delay={0.5} />
          <span className="block">
            <SplitReveal text="COMES" delay={0.75} />{" "}
            <motion.span
              className="inline-block font-serif font-normal italic tracking-[-0.02em] text-lilac"
              initial={{ opacity: 0, filter: "blur(14px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 1.4, delay: 1.1 }}
            >
              alive.
            </motion.span>
          </span>
        </h1>

        <div className="mt-8 grid gap-8 lg:mt-12 lg:grid-cols-12 lg:items-end">
          <Reveal delay={1.2} className="lg:col-span-5">
            <p className="max-w-md text-lg leading-relaxed text-fog">
              {venue.shortDescription} The best nightclub in {venue.city} for big rooms, bigger sound and tables worth
              dressing up for.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/vip#book" size="lg">
                Book a Table <ArrowRight className="size-5" aria-hidden />
              </ButtonLink>
              <ButtonLink href="/events" variant="outline" size="lg" className="backdrop-blur">
                Explore Events
              </ButtonLink>
            </div>
          </Reveal>

          {next && (
            <Reveal delay={1.4} className="lg:col-span-5 lg:col-start-8">
              <Link
                href={`/events/${next.slug}`}
                className="glass group flex flex-col gap-4 rounded-3xl p-5 transition hover:border-lilac/40"
              >
                <div className="flex items-center justify-between gap-4">
                  <p className="label text-lilac">Next up · {dateParts(next.date).weekday}</p>
                  <ArrowUpRight className="size-5 text-mist transition group-hover:rotate-45 group-hover:text-white" aria-hidden />
                </div>
                <div>
                  <p className="font-display text-3xl font-bold tracking-tight">{next.title}</p>
                  <p className="text-sm text-mist">{next.subtitle}</p>
                </div>
                <Countdown date={next.date} time={next.doors} compact />
              </Link>
            </Reveal>
          )}
        </div>
      </motion.div>

      <a
        href="#tonight"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-mist transition hover:text-white xl:flex"
        aria-label="Scroll to upcoming events"
      >
        <span className="relative h-10 w-6 rounded-full border border-white/30">
          <span className="absolute left-1/2 top-2 size-1.5 -translate-x-1/2 animate-scroll-dot rounded-full bg-lilac" />
        </span>
        Scroll
      </a>
    </section>
  );
}

function Marquee() {
  const row = [...MARQUEE, ...MARQUEE];
  return (
    <div className="relative overflow-hidden border-y border-line bg-plum/40 py-5" aria-hidden>
      <div className="flex w-max animate-marquee gap-10 motion-reduce:animate-none">
        {[...row, ...row].map((g, i) => (
          <span key={i} className="flex items-center gap-10 font-display text-2xl font-bold uppercase tracking-tight sm:text-4xl">
            <span className={i % 2 ? "text-outline" : ""}>{g}</span>
            <span className="size-2 rounded-full bg-violet" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Upcoming() {
  const today = useToday();
  const upcoming = events.filter((e) => !isPast(e, today)).sort((a, b) => a.date.localeCompare(b.date));
  const [feature, ...rest] = [
    ...upcoming.filter((e) => e.featured),
    ...upcoming.filter((e) => !e.featured),
  ];
  const list = rest.sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);

  return (
    <section id="tonight" className="container-lux py-24 sm:py-32">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Reveal><p className="label text-lilac">Upcoming events</p></Reveal>
          <h2 className="display-lg mt-4 max-w-3xl">
            <SplitReveal text="Club events this season" />
          </h2>
        </div>
        <Reveal className="flex items-center gap-4">
          <SampleBadge>Sample line-ups</SampleBadge>
          <Link href="/events" className="group inline-flex items-center gap-2 font-semibold text-lilac hover:text-white">
            Full programme <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
          </Link>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-12">
        {feature && (
          <Reveal className="lg:col-span-7">
            <EventCard event={feature} variant="feature" className="h-full" />
          </Reveal>
        )}
        <Reveal delay={0.15} className="lg:col-span-5">
          <div className="border-t border-line">
            {list.map((e) => (
              <EventCard key={e.slug} event={e} variant="row" />
            ))}
          </div>
          <ButtonLink href="/events" variant="outline" className="mt-8 w-full">
            See all events
          </ButtonLink>
        </Reveal>
      </div>
    </section>
  );
}

function FeaturedDJ() {
  const dj = artists[0];
  const today = useToday();
  const appearances = events.filter((e) => !isPast(e, today) && e.lineup.some((l) => l.artistSlug === dj.slug)).slice(0, 3);
  return (
    <section className="relative overflow-hidden bg-night py-24 sm:py-32" aria-labelledby="featured-dj">
      <div className="container-lux grid items-center gap-12 lg:grid-cols-12">
        <Reveal className="relative lg:col-span-6">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem]">
            <Photo src={dj.image} alt={`${dj.name} at the decks (stock photo)`} sizes="(min-width:1024px) 45vw, 100vw" tint="deep" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent" />
            <p className="absolute bottom-5 left-5 font-serif text-xl italic text-fog">Saturday resident since day one</p>
          </div>
          <div
            aria-hidden
            className="absolute -bottom-8 -right-4 hidden size-40 place-items-center rounded-full border border-lilac/30 bg-ink/70 backdrop-blur lg:grid"
          >
            <svg viewBox="0 0 100 100" className="absolute inset-0 animate-[spin_18s_linear_infinite] motion-reduce:animate-none">
              <defs><path id="circ" d="M50 50m-38 0a38 38 0 1 1 76 0a38 38 0 1 1-76 0" /></defs>
              <text fontSize="8.5" fill="#c4b5fd" letterSpacing="3"><textPath href="#circ">RESIDENT · MAIN ROOM · SATURDAYS ·</textPath></text>
            </svg>
            <span className="font-display text-2xl font-bold">SAT</span>
          </div>
        </Reveal>
        <div className="lg:col-span-6 lg:pl-8">
          <Reveal><p className="label text-lilac">Featured resident</p></Reveal>
          <h2 id="featured-dj" className="mt-4 font-display text-[clamp(4rem,12vw,9rem)] font-extrabold leading-[0.85] tracking-[-0.05em]">
            <SplitReveal text={dj.name} />
          </h2>
          <Reveal delay={0.1}>
            <p className="mt-6 font-serif text-2xl italic text-lilac">{dj.tagline}</p>
            <p className="mt-5 max-w-xl leading-relaxed text-mist">{dj.bio[0]}</p>
            <div className="mt-6 flex flex-wrap gap-2">
              {dj.genres.map((g) => (
                <span key={g} className="rounded-full border border-line px-3 py-1.5 text-sm">{g}</span>
              ))}
              <SampleBadge>Fictional demo profile</SampleBadge>
            </div>
            {appearances.length > 0 && (
              <ul className="mt-8 border-t border-line">
                {appearances.map((e) => (
                  <li key={e.slug}>
                    <Link href={`/events/${e.slug}`} className="group flex items-center justify-between gap-4 border-b border-line py-4">
                      <span className="tabular-nums text-mist">{dateParts(e.date).day} {dateParts(e.date).month}</span>
                      <span className="flex-1 font-semibold transition group-hover:text-lilac">{e.title}</span>
                      <ArrowUpRight className="size-4 text-mist transition group-hover:rotate-45 group-hover:text-lilac" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <ButtonLink href="/djs" variant="outline" className="mt-8">
              Meet all the DJs
            </ButtonLink>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const ROOMS = [
  { name: "Main Room", copy: "A wall of sound, a ceiling of light and a whole room moving as one.", image: images.stageLights, span: "lg:col-span-7 lg:row-span-2", tall: true },
  { name: "Velvet Room", copy: "Low lights, plush booths, house & R&B.", image: images.discoBallRed, span: "lg:col-span-5" },
  { name: "Mezzanine", copy: "Tables above the floor. The best view in the city.", image: images.champagneGlasses, span: "lg:col-span-5" },
];

function Experience() {
  return (
    <section className="container-lux py-24 sm:py-32" aria-labelledby="experience-title">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
        <h2 id="experience-title" className="display-lg lg:col-span-7">
          <SplitReveal text="Four rooms." />
          <span className="block font-serif font-normal italic text-lilac">
            <SplitReveal text="One heartbeat." delay={0.2} />
          </span>
        </h2>
        <Reveal className="lg:col-span-4 lg:col-start-9">
          <p className="leading-relaxed text-mist">
            Built inside a former textile warehouse, NOCTIS was designed around the dancefloor — tuned sound, kinetic
            lighting and corners to disappear into.
          </p>
          <Link href="/about" className="mt-4 inline-flex items-center gap-2 font-semibold text-lilac hover:text-white">
            Our story <ArrowRight className="size-4" aria-hidden />
          </Link>
        </Reveal>
      </div>

      <div className="mt-12 grid gap-4 lg:grid-cols-12 lg:grid-rows-2">
        {ROOMS.map((r, i) => (
          <Reveal key={r.name} delay={i * 0.1} className={r.span}>
            <div className={`group relative overflow-hidden rounded-[2rem] ${r.tall ? "aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[36rem]" : "aspect-[16/10]"}`}>
              <Photo src={r.image} alt={`${r.name} at NOCTIS (stock photo)`} sizes="(min-width:1024px) 50vw, 100vw" imgClassName="transition-transform duration-[1.6s] ease-lux group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="font-display text-sm font-bold text-lilac">0{i + 1}</p>
                <h3 className="mt-1 font-display text-3xl font-bold tracking-tight sm:text-4xl">{r.name}</h3>
                <p className="mt-2 max-w-sm text-fog">{r.copy}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function VipPreview() {
  return (
    <section className="relative isolate overflow-hidden" aria-labelledby="vip-title">
      <div className="absolute inset-0 -z-10">
        <Photo src={images.champagnePour} alt="Champagne poured over a tower of glasses" tint="deep" />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/20" />
      </div>
      <div className="container-lux grid gap-12 py-24 sm:py-36 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Reveal><p className="label text-lilac">VIP & table bookings</p></Reveal>
          <h2 id="vip-title" className="display-lg mt-4">
            <SplitReveal text="Your table is" />{" "}
            <span className="font-serif font-normal italic text-lilac"><SplitReveal text="waiting." delay={0.2} /></span>
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-fog">
              Bottle service, a dedicated host, fast-track entry and the best seats in the house. For birthdays,
              celebrations and corporate nights in {venue.city}.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/vip#book" size="lg">Enquire now</ButtonLink>
              <ButtonLink href="/vip" variant="outline" size="lg">View packages</ButtonLink>
            </div>
          </Reveal>
        </div>
        <Reveal delay={0.3} className="lg:col-span-5 lg:col-start-8">
          <ul className="glass divide-y divide-line rounded-[2rem]">
            {vipPackages.map((p) => (
              <li key={p.id}>
                <Link href="/vip#packages" className="group flex items-center justify-between gap-4 p-5 sm:p-6">
                  <div>
                    <p className="font-serif text-sm italic text-lilac">{p.tier}</p>
                    <p className="font-display text-xl font-bold">{p.name}</p>
                    <p className="text-sm text-mist">{p.capacity}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[11px] uppercase tracking-widest text-mist">Min. spend</p>
                    <p className="font-display text-2xl font-bold tabular-nums">{formatGBP(p.minSpend)}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-center text-xs text-mist">Sample minimum spends — confirm with the venue.</p>
        </Reveal>
      </div>
    </section>
  );
}

function GalleryStrip() {
  const strip = gallery.slice(0, 8);
  return (
    <section className="py-24 sm:py-32" aria-labelledby="gallery-title">
      <div className="container-lux flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <h2 id="gallery-title" className="display-lg">
          <SplitReveal text="Last weekend," />
          <span className="block font-serif font-normal italic text-lilac"><SplitReveal text="in pictures." delay={0.15} /></span>
        </h2>
        <ButtonLink href="/gallery" variant="outline">Open the gallery</ButtonLink>
      </div>
      <div className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[max(1.25rem,calc((100vw-88rem)/2+3rem))] pb-4">
        {strip.map((g, i) => (
          <Link
            key={g.id}
            href="/gallery"
            className={`group relative shrink-0 snap-start overflow-hidden rounded-[1.5rem] ${i % 3 === 0 ? "w-[78vw] sm:w-[28rem]" : "w-[62vw] sm:w-[20rem]"} aspect-[3/4]`}
          >
            <Photo src={g.src} alt={g.alt} sizes="(min-width:640px) 28rem, 78vw" imgClassName="transition-transform duration-[1.4s] ease-lux group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent" />
            <p className="absolute bottom-4 left-4 font-serif text-lg italic">{g.caption}</p>
          </Link>
        ))}
      </div>
    </section>
  );
}

function SocialSection() {
  return (
    <section className="container-lux pb-24 sm:pb-32" aria-labelledby="social-title">
      <div className="overflow-hidden rounded-[2.25rem] border border-line bg-gradient-to-br from-plum via-dusk to-ink">
        <div className="grid gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:p-14">
          <div className="lg:col-span-5">
            <p className="label text-lilac">Follow the night</p>
            <h2 id="social-title" className="display-md mt-4">See it before you hear it.</h2>
            <p className="mt-4 max-w-md leading-relaxed text-mist">
              Line-up drops, presale codes and the 4am moments — first on Instagram and TikTok.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <ButtonLink href={social.instagram.url} external variant="light">
                <InstagramIcon className="size-5" /> {social.instagram.handle}
              </ButtonLink>
              <ButtonLink href={social.tiktok.url} external variant="outline">
                <TikTokIcon className="size-5" /> {social.tiktok.handle}
              </ButtonLink>
            </div>
            <p className="mt-6 text-xs text-mist">Static, editable gallery — not a live feed.</p>
          </div>
          <div className="grid grid-cols-3 gap-2 sm:gap-3 lg:col-span-7">
            {socialGrid.map((s, i) => (
              <a
                key={s.src}
                href={social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-xl sm:rounded-2xl"
                aria-label={`View on Instagram: ${s.alt}`}
              >
                <Photo src={s.src} alt={s.alt} sizes="(min-width:1024px) 18vw, 32vw" imgClassName="transition-transform duration-700 group-hover:scale-110" />
                <span className="absolute inset-0 grid place-items-center bg-violet/60 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  {i % 2 ? <TikTokIcon className="size-7" /> : <InstagramIcon className="size-7" />}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function VisitSection() {
  return (
    <section className="border-t border-line bg-night" aria-labelledby="visit-title">
      <div className="container-lux grid gap-14 py-24 sm:py-32 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="label text-lilac">Newsletter</p>
          <h2 className="display-md mt-4 max-w-lg">Get on the list before the list exists.</h2>
          <p className="mt-4 max-w-md leading-relaxed text-mist">
            Presale access, secret line-ups and birthday perks. One email a week, tops.
          </p>
          <Newsletter className="mt-8 max-w-lg" />
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <h2 id="visit-title" className="label text-lilac">Find us</h2>
          <address className="mt-4 font-display text-3xl font-bold not-italic leading-tight tracking-tight">
            {venue.address.line1}
            <br />
            {venue.address.line2}, {venue.address.city}
            <br />
            <span className="text-mist">{venue.address.postcode}</span>
          </address>
          <ul className="mt-8 divide-y divide-line border-y border-line text-sm">
            {venue.openingHours.map((d) => (
              <li key={d.day} className="flex justify-between gap-4 py-2.5">
                <span className="text-mist">{d.day}</span>
                <span className={d.hours === "Closed" ? "text-mist/60" : "tabular-nums"}>{d.hours}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={venue.directionsUrl} external>
              <Navigation className="size-4" aria-hidden /> Directions
            </ButtonLink>
            <ButtonLink href="/contact" variant="outline">
              <MapPin className="size-4" aria-hidden /> Transport & parking
            </ButtonLink>
          </div>
          <p className="mt-6 flex items-center gap-2 text-xs text-mist">
            <Clock className="size-3.5" aria-hidden /> Sample address and hours — edit in config/venue.ts
          </p>
        </div>
      </div>
    </section>
  );
}

export function HomeView() {
  return (
    <>
      <Hero />
      <Marquee />
      <Upcoming />
      <FeaturedDJ />
      <Experience />
      <VipPreview />
      <GalleryStrip />
      <SocialSection />
      <VisitSection />
    </>
  );
}

