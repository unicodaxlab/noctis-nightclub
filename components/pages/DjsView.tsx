"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Search, SearchX, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { ArtistCard } from "../ArtistCard";
import { Modal } from "../Modal";
import { InstagramIcon, SoundCloudIcon, TikTokIcon } from "../icons/Social";
import { Button } from "../ui/Button";
import { DemoNotice, SampleBadge } from "../ui/DemoNotice";
import { Photo } from "../ui/Photo";
import { SplitReveal } from "../ui/Reveal";
import { venue } from "@/config/venue";
import { artists, GENRES, type Artist, type Genre } from "@/data/artists";
import { events, isPast } from "@/data/events";
import { useToday } from "@/lib/hooks";
import { cn, dateParts } from "@/lib/utils";

function ArtistDetail({ artist, onClose }: { artist: Artist | null; onClose: () => void }) {
  const today = useToday();
  const upcoming = artist
    ? events.filter((e) => !isPast(e, today) && e.lineup.some((l) => l.artistSlug === artist.slug)).sort((a, b) => a.date.localeCompare(b.date))
    : [];
  return (
    <Modal open={!!artist} onClose={onClose} title={artist?.name ?? ""} size="lg">
      {artist && (
        <div className="grid gap-8 sm:grid-cols-5">
          <div className="sm:col-span-2">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <Photo src={artist.image} alt={`${artist.name} (stock photo)`} sizes="(min-width:640px) 18rem, 90vw" tint="deep" />
            </div>
            <div className="mt-4 flex gap-2">
              {artist.socials.instagram && (
                <a href={artist.socials.instagram} target="_blank" rel="noopener noreferrer" aria-label={`${artist.name} on Instagram`} className="grid size-11 place-items-center rounded-full border border-line hover:border-lilac">
                  <InstagramIcon className="size-4" />
                </a>
              )}
              {artist.socials.soundcloud && (
                <a href={artist.socials.soundcloud} target="_blank" rel="noopener noreferrer" aria-label={`${artist.name} on SoundCloud`} className="grid size-11 place-items-center rounded-full border border-line hover:border-lilac">
                  <SoundCloudIcon className="size-5" />
                </a>
              )}
              {artist.socials.tiktok && (
                <a href={artist.socials.tiktok} target="_blank" rel="noopener noreferrer" aria-label={`${artist.name} on TikTok`} className="grid size-11 place-items-center rounded-full border border-line hover:border-lilac">
                  <TikTokIcon className="size-4" />
                </a>
              )}
            </div>
          </div>
          <div className="sm:col-span-3">
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full bg-violet px-3 py-1 text-xs font-semibold">{artist.type === "resident" ? "Resident" : "Guest DJ"}</span>
              {artist.genres.map((g) => (
                <span key={g} className="rounded-full border border-line px-3 py-1 text-xs">{g}</span>
              ))}
            </div>
            <p className="mt-4 font-serif text-xl italic text-lilac">{artist.tagline}</p>
            {artist.bio.map((b, i) => (
              <p key={i} className="mt-3 leading-relaxed text-mist">{b}</p>
            ))}
            <p className="mt-3 text-sm text-mist">Based in {artist.origin}.</p>

            <h3 className="label mt-8 text-lilac">Upcoming appearances</h3>
            {upcoming.length ? (
              <ul className="mt-3 border-t border-line">
                {upcoming.map((e) => (
                  <li key={e.slug}>
                    <Link href={`/events/${e.slug}`} className="group flex items-center gap-4 border-b border-line py-3">
                      <span className="w-14 text-sm tabular-nums text-mist">{dateParts(e.date).day} {dateParts(e.date).month}</span>
                      <span className="flex-1 font-semibold group-hover:text-lilac">{e.title}</span>
                      <ArrowUpRight className="size-4 text-mist group-hover:text-lilac" aria-hidden />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="mt-3 text-sm text-mist">No dates announced yet — join the newsletter for first news.</p>
            )}

            <h3 className="label mt-8 text-lilac">Past performances</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {artist.pastPerformances.map((p) => (
                <li key={p} className="rounded-full border border-line px-3 py-1.5 text-sm text-fog">{p}</li>
              ))}
            </ul>
            <DemoNotice className="mt-8">Fictional demonstration profile. Photo is stock photography.</DemoNotice>
          </div>
        </div>
      )}
    </Modal>
  );
}

export function DjsView() {
  const [query, setQuery] = useState("");
  const [type, setType] = useState<"all" | "resident" | "guest">("all");
  const [genre, setGenre] = useState<Genre | "all">("all");
  const [open, setOpen] = useState<Artist | null>(null);
  const [hovered, setHovered] = useState<Artist>(artists[0]);

  // Deep link: /djs?artist=slug opens that profile
  useEffect(() => {
    const slug = new URLSearchParams(window.location.search).get("artist");
    const a = slug ? artists.find((x) => x.slug === slug) : undefined;
    if (a) setOpen(a);
  }, []);

  const usedGenres = GENRES.filter((g) => artists.some((a) => a.genres.includes(g)));
  const residents = artists.filter((a) => a.type === "resident");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return artists.filter(
      (a) =>
        (type === "all" || a.type === type) &&
        (genre === "all" || a.genres.includes(genre)) &&
        (!q || [a.name, a.origin, a.tagline, ...a.genres].join(" ").toLowerCase().includes(q)),
    );
  }, [query, type, genre]);

  const filtered = query !== "" || type !== "all" || genre !== "all";

  return (
    <>
      {/* Hero: residents roster with hover-reveal portrait */}
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40">
        <div className="container-lux">
          <div className="flex flex-wrap items-center gap-3">
            <p className="label text-lilac">DJs & artists</p>
            <SampleBadge>Fictional demo profiles</SampleBadge>
          </div>
          <h1 className="display-lg mt-6 max-w-4xl">
            <SplitReveal text="The people behind" />{" "}
            <span className="font-serif font-normal italic text-lilac"><SplitReveal text="the decks." delay={0.25} /></span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-fog">
            Residents who know every corner of the room, and guests we&apos;d cross the world for. DJs performing in{" "}
            {venue.city} this season.
          </p>

          <div className="mt-16 grid gap-10 lg:grid-cols-12">
            <ul className="lg:col-span-7" aria-label="Resident DJs">
              {residents.map((a, i) => (
                <li key={a.slug} className="border-b border-line first:border-t">
                  <button
                    onMouseEnter={() => setHovered(a)}
                    onFocus={() => setHovered(a)}
                    onClick={() => setOpen(a)}
                    className="group flex w-full items-center gap-5 py-6 text-left sm:py-8"
                  >
                    <span className="font-display text-sm font-bold text-lilac">R{i + 1}</span>
                    <span className="flex-1">
                      <span className="block font-display text-4xl font-bold tracking-tight transition-all duration-500 ease-lux group-hover:translate-x-2 group-hover:text-lilac sm:text-6xl">
                        {a.name}
                      </span>
                      <span className="mt-1 block text-sm text-mist">{a.genres.join(" · ")} — {a.origin}</span>
                    </span>
                    <ArrowUpRight className="size-6 text-mist transition group-hover:rotate-45 group-hover:text-white" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
            <div className="relative hidden lg:col-span-5 lg:block">
              <div className="sticky top-28 aspect-[3/4] overflow-hidden rounded-[2rem]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={hovered.slug}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
                  >
                    <Photo src={hovered.image} alt={`${hovered.name} (stock photo)`} sizes="40vw" tint="deep" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent" />
                    <p className="absolute bottom-6 left-6 right-6 font-serif text-2xl italic">{hovered.tagline}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Discovery */}
      <section className="border-t border-line bg-night py-20 sm:py-24" aria-labelledby="all-artists">
        <div className="container-lux">
          <h2 id="all-artists" className="display-md">All artists</h2>
          <div className="mt-8 flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative lg:w-80 lg:shrink-0">
              <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-mist" aria-hidden />
              <label htmlFor="artist-search" className="sr-only">Search artists</label>
              <input
                id="artist-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search artists or cities"
                className="h-12 w-full rounded-full border border-line bg-white/[0.03] pl-11 pr-4 text-base placeholder:text-mist/60 focus:border-lilac focus:outline-none"
              />
            </div>
            <div className="flex gap-2" role="group" aria-label="Artist type">
              {(["all", "resident", "guest"] as const).map((t) => (
                <button
                  key={t}
                  aria-pressed={type === t}
                  onClick={() => setType(t)}
                  className={cn("h-10 rounded-full border px-4 text-sm font-medium capitalize transition", type === t ? "border-violet bg-violet" : "border-line text-fog hover:border-lilac/50")}
                >
                  {t === "all" ? "All" : t === "resident" ? "Residents" : "Guests"}
                </button>
              ))}
            </div>
            <div className="no-scrollbar flex min-w-0 flex-1 gap-2 overflow-x-auto" role="group" aria-label="Filter by genre">
              <button aria-pressed={genre === "all"} onClick={() => setGenre("all")} className={cn("h-10 shrink-0 rounded-full border px-4 text-sm transition", genre === "all" ? "border-lilac text-white" : "border-line text-mist hover:text-white")}>
                Any genre
              </button>
              {usedGenres.map((g) => (
                <button key={g} aria-pressed={genre === g} onClick={() => setGenre(g)} className={cn("h-10 shrink-0 whitespace-nowrap rounded-full border px-4 text-sm transition", genre === g ? "border-lilac text-white" : "border-line text-mist hover:text-white")}>
                  {g}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <p className="text-sm text-mist" aria-live="polite"><span className="font-semibold text-white">{results.length}</span> artists</p>
            {filtered && (
              <button onClick={() => { setQuery(""); setType("all"); setGenre("all"); }} className="inline-flex items-center gap-1.5 text-sm font-semibold text-lilac">
                <X className="size-4" aria-hidden /> Clear filters
              </button>
            )}
          </div>

          {results.length === 0 ? (
            <div className="mt-8 flex flex-col items-center rounded-[2rem] border border-dashed border-line py-20 text-center">
              <SearchX className="size-10 text-lilac" aria-hidden />
              <p className="mt-4 font-display text-2xl font-bold">No artists found</p>
              <Button variant="outline" className="mt-6" onClick={() => { setQuery(""); setType("all"); setGenre("all"); }}>Clear filters</Button>
            </div>
          ) : (
            <motion.div layout className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence>
                {results.map((a, i) => (
                  <motion.div key={a.slug} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }} transition={{ duration: 0.5, delay: i * 0.03 }}>
                    <ArtistCard artist={a} onOpen={setOpen} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </div>
      </section>

      <ArtistDetail artist={open} onClose={() => setOpen(null)} />
    </>
  );
}
