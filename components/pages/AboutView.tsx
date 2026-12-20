"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { AudioLines, Lightbulb, Sofa, HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";
import { useRef } from "react";
import { ButtonLink } from "../ui/Button";
import { Photo } from "../ui/Photo";
import { Reveal, SplitReveal } from "../ui/Reveal";
import { venue } from "@/config/venue";
import { images } from "@/data/images";

const CHAPTERS = [
  {
    n: "I",
    title: "Our story",
    body: [
      "NOCTIS began with a simple frustration: the city had big clubs and great clubs, but rarely both under one roof. So a few promoters, a sound engineer and a lighting designer took on a derelict textile warehouse and spent two years tuning it for one thing — the dancefloor.",
      "The name is Latin for “of the night”. The colour is midnight purple: the shade the sky turns just before the city gives up and goes home.",
    ],
    image: images.hallwayLights,
    alt: "A corridor glowing with lights at night",
  },
  {
    n: "II",
    title: "Our atmosphere",
    body: [
      "No VIP rope that splits the room in two. No phones-up crowd staring at screens. We design for the moment someone you've never met becomes your best friend for three songs.",
      "Our door team, welfare team and hosts are trained to keep it that way — safe, friendly and a little bit wild.",
    ],
    image: images.dancingHands,
    alt: "A crowd dancing with their hands in the air",
  },
  {
    n: "III",
    title: "Music culture",
    body: [
      "Residents first. Every week is anchored by DJs who know this room inside out, with guests chosen because they fit the floor — not because of their follower count.",
      "Techno, house, Afro house, amapiano, R&B, garage and drum & bass: we programme across scenes, but never water them down.",
    ],
    image: images.djVinylDuo,
    alt: "Two DJs playing records together",
  },
];

const VALUES = [
  { Icon: HeartHandshake, t: "Everyone belongs", d: "A zero-tolerance approach to harassment and discrimination. Ask for Angela at any bar." },
  { Icon: ShieldCheck, t: "Safety, quietly", d: "Welfare team on every night, free water, and trained staff who look out for you." },
  { Icon: Sparkles, t: "Craft over hype", d: "Sound, light and hospitality treated as an art — sweated over, never phoned in." },
];

export function AboutView() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["8%", reduce ? "8%" : "-30%"]);

  return (
    <>
      {/* Manifesto hero */}
      <section className="container-lux pt-36 pb-16 sm:pt-44">
        <p className="label text-lilac">About {venue.name}</p>
        <h1 className="mt-8 max-w-6xl font-display text-[clamp(2.4rem,6.4vw,6rem)] font-bold leading-[1] tracking-[-0.04em]">
          <SplitReveal text="We don't do nights out." />
          <span className="block text-mist">
            <SplitReveal text="We do the night" delay={0.3} />{" "}
            <span className="font-serif font-normal italic text-lilac"><SplitReveal text="you talk about." delay={0.55} /></span>
          </span>
        </h1>
      </section>

      <Reveal className="container-lux">
        <div className="relative aspect-[16/9] overflow-hidden rounded-[2rem] sm:aspect-[21/9]">
          <Photo src={images.stageLights} alt="Stage lights sweeping over a crowd" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent" />
        </div>
      </Reveal>

      {/* Chapters */}
      <div className="container-lux space-y-28 py-28 sm:space-y-40 sm:py-40">
        {CHAPTERS.map((c, i) => (
          <section key={c.n} className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16" aria-labelledby={`ch-${c.n}`}>
            <Reveal className={`lg:col-span-6 ${i % 2 ? "lg:order-2" : ""}`}>
              <div className={`relative overflow-hidden rounded-[2rem] ${i === 1 ? "aspect-square" : "aspect-[4/5]"}`}>
                <Photo src={c.image} alt={c.alt} sizes="(min-width:1024px) 45vw, 100vw" />
              </div>
            </Reveal>
            <div className={`lg:col-span-5 ${i % 2 ? "lg:order-1 lg:col-start-1" : "lg:col-start-8"}`}>
              <p className="font-serif text-6xl italic text-lilac/80">{c.n}</p>
              <h2 id={`ch-${c.n}`} className="display-md mt-4">{c.title}</h2>
              {c.body.map((p, j) => (
                <Reveal key={j} delay={0.1 + j * 0.1}>
                  <p className={j === 0 ? "mt-6 text-lg leading-relaxed text-fog" : "mt-4 leading-relaxed text-mist"}>{p}</p>
                </Reveal>
              ))}
            </div>
          </section>
        ))}
      </div>

      {/* Sound & light — horizontal type band */}
      <section ref={ref} className="overflow-hidden border-y border-line bg-night py-24 sm:py-32" aria-labelledby="sound-title">
        <motion.p
          aria-hidden
          style={{ x }}
          className="whitespace-nowrap font-display text-[clamp(5rem,16vw,14rem)] font-extrabold leading-none tracking-[-0.05em] text-outline"
        >
          SOUND · LIGHT · SPACE · SOUND · LIGHT
        </motion.p>
        <div className="container-lux mt-16 grid gap-6 md:grid-cols-3">
          <h2 id="sound-title" className="sr-only">Sound, lighting and interior design</h2>
          {[
            { Icon: AudioLines, t: "Sound", d: "A point-source system tuned to the room, with sub-bass you feel in your chest and clarity you hear at the bar. Ear plugs free at the cloakroom." },
            { Icon: Lightbulb, t: "Lighting", d: "Kinetic light rigs, lasers and haze programmed live for every set — darkness used as deliberately as light." },
            { Icon: Sofa, t: "Interior design", d: "Exposed brick, velvet, smoked mirror and brass. Dark enough to lose yourself; plush enough to stay." },
          ].map(({ Icon, t, d }, i) => (
            <Reveal key={t} delay={i * 0.1} className="rounded-[2rem] border border-line bg-ink p-8">
              <Icon className="size-7 text-lilac" aria-hidden />
              <h3 className="mt-6 font-display text-2xl font-bold">{t}</h3>
              <p className="mt-3 leading-relaxed text-mist">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Pull quote + values */}
      <section className="container-lux py-28 sm:py-36">
        <Reveal>
          <blockquote className="mx-auto max-w-4xl text-center font-serif text-[clamp(2rem,4.5vw,3.75rem)] italic leading-tight">
            “A great club is a room that makes strangers feel like they’re in on the same secret.”
            <footer className="mt-6 font-sans text-sm not-italic text-mist">— The NOCTIS founding team</footer>
          </blockquote>
        </Reveal>
        <h2 className="label mt-28 text-lilac">Our values</h2>
        <div className="mt-8 grid gap-px overflow-hidden rounded-[2rem] border border-line bg-line md:grid-cols-3">
          {VALUES.map(({ Icon, t, d }) => (
            <div key={t} className="bg-ink p-8 sm:p-10">
              <Icon className="size-6 text-lilac" aria-hidden />
              <p className="mt-6 font-display text-2xl font-bold">{t}</p>
              <p className="mt-3 leading-relaxed text-mist">{d}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0 -z-10">
          <Photo src={images.purpleNeon} alt="Purple neon light in the dark" tint="deep" />
          <div className="absolute inset-0 bg-ink/70" />
        </div>
        <div className="container-lux flex flex-col items-start gap-8 py-24 sm:py-32 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="display-lg max-w-3xl">Planning something? Let&apos;s talk.</h2>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact" size="lg">Contact us</ButtonLink>
            <ButtonLink href="/vip" variant="outline" size="lg">VIP & tables</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
