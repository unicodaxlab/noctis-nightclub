"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpDown, Search, SearchX, SlidersHorizontal, X } from "lucide-react";
import { useMemo, useState } from "react";
import { EventCard } from "../EventCard";
import { Button } from "../ui/Button";
import { SampleBadge } from "../ui/DemoNotice";
import { Reveal, SplitReveal } from "../ui/Reveal";
import { venue } from "@/config/venue";
import { GENRES, type Genre } from "@/data/artists";
import { EVENT_CATEGORIES, events, isPast, lowestPrice, type EventCategory } from "@/data/events";
import { useToday } from "@/lib/hooks";
import { cn, parseLocalDate } from "@/lib/utils";

type DateFilter = "all" | "weekend" | "month" | "next-month";
type Sort = "date" | "price-asc" | "price-desc";

/** Friday–Sunday of the current weekend (or the coming one, Mon–Thu). */
function weekendRange(today: string) {
  const d = parseLocalDate(today);
  const day = d.getDay(); // 0 = Sunday
  const offset = day === 0 ? -2 : day === 6 ? -1 : 5 - day;
  const fri = new Date(d);
  fri.setDate(d.getDate() + offset);
  const sun = new Date(fri);
  sun.setDate(fri.getDate() + 2);
  return [fri, sun] as const;
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "h-10 shrink-0 whitespace-nowrap rounded-full border px-4 text-sm font-medium transition",
        active ? "border-violet bg-violet text-white" : "border-line text-fog hover:border-lilac/50 hover:text-white",
      )}
    >
      {children}
    </button>
  );
}

export function EventsView() {
  const today = useToday();
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");
  const [query, setQuery] = useState("");
  const [genres, setGenres] = useState<Genre[]>([]);
  const [category, setCategory] = useState<EventCategory | "all">("all");
  const [dateFilter, setDateFilter] = useState<DateFilter>("all");
  const [sort, setSort] = useState<Sort>("date");
  const [showFilters, setShowFilters] = useState(false);

  const usedGenres = GENRES.filter((g) => events.some((e) => e.genres.includes(g)));
  const activeCount = genres.length + (category !== "all" ? 1 : 0) + (dateFilter !== "all" ? 1 : 0) + (query ? 1 : 0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    const [wkStart, wkEnd] = weekendRange(today);
    const now = parseLocalDate(today);
    let list = events.filter((e) => (tab === "past" ? isPast(e, today) : !isPast(e, today)));
    if (q)
      list = list.filter((e) =>
        [e.title, e.subtitle, e.category, ...e.genres, ...e.lineup.map((l) => l.name)].join(" ").toLowerCase().includes(q),
      );
    if (genres.length) list = list.filter((e) => e.genres.some((g) => genres.includes(g)));
    if (category !== "all") list = list.filter((e) => e.category === category);
    if (dateFilter !== "all")
      list = list.filter((e) => {
        const d = parseLocalDate(e.date);
        if (dateFilter === "weekend") return d >= wkStart && d <= wkEnd;
        if (dateFilter === "month") return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
        const nm = new Date(now.getFullYear(), now.getMonth() + 1, 1);
        return d.getMonth() === nm.getMonth() && d.getFullYear() === nm.getFullYear();
      });
    return [...list].sort((a, b) => {
      if (sort === "price-asc") return lowestPrice(a) - lowestPrice(b);
      if (sort === "price-desc") return lowestPrice(b) - lowestPrice(a);
      return tab === "past" ? b.date.localeCompare(a.date) : a.date.localeCompare(b.date);
    });
  }, [today, tab, query, genres, category, dateFilter, sort]);

  const clear = () => {
    setQuery("");
    setGenres([]);
    setCategory("all");
    setDateFilter("all");
  };

  const featured = tab === "upcoming" && activeCount === 0 && sort === "date" ? results.find((e) => e.featured) : undefined;
  const grid = featured ? results.filter((e) => e !== featured) : results;

  const months = Array.from(new Set(events.filter((e) => !isPast(e, today)).map((e) => parseLocalDate(e.date).toLocaleDateString("en-GB", { month: "long" }))));

  return (
    <>
      {/* Programme masthead */}
      <section className="relative overflow-hidden pt-36 pb-14 sm:pt-44">
        <div aria-hidden className="pointer-events-none absolute -top-40 right-0 h-[36rem] w-[36rem] rounded-full bg-midnight blur-[140px]" />
        <div className="container-lux relative">
          <div className="flex flex-wrap items-center gap-3">
            <p className="label text-lilac">The programme</p>
            <SampleBadge>Demonstration events</SampleBadge>
          </div>
          <h1 className="display-xl mt-6">
            <SplitReveal text="What's on" />
            <span className="block font-serif font-normal italic text-lilac">
              <SplitReveal text="after dark." delay={0.2} />
            </span>
          </h1>
          <Reveal delay={0.3} className="mt-10 grid gap-8 lg:grid-cols-12">
            <p className="max-w-lg text-lg leading-relaxed text-fog lg:col-span-6">
              Club events this weekend and beyond in {venue.city}. Filter by genre, date or vibe — then lock in tickets
              before they go.
            </p>
            <ul className="flex flex-wrap gap-x-8 gap-y-2 lg:col-span-5 lg:col-start-8 lg:justify-end" aria-label="Months in the programme">
              {months.map((m, i) => (
                <li key={m} className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  <span className="mr-1 align-top text-xs text-lilac">0{i + 1}</span>
                  {m}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Sticky discovery bar */}
      <div className="sticky top-[4.5rem] z-30 border-y border-line bg-ink/85 backdrop-blur-xl">
        <div className="container-lux flex flex-col gap-3 py-3 lg:flex-row lg:items-center">
          <div className="flex items-center gap-2">
            <div role="tablist" aria-label="Event timeframe" className="flex rounded-full border border-line p-1">
              {(["upcoming", "past"] as const).map((t) => (
                <button
                  key={t}
                  role="tab"
                  aria-selected={tab === t}
                  onClick={() => setTab(t)}
                  className={cn(
                    "relative h-9 rounded-full px-4 text-sm font-semibold capitalize transition",
                    tab === t ? "text-white" : "text-mist hover:text-white",
                  )}
                >
                  {tab === t && <motion.span layoutId="ev-tab" className="absolute inset-0 -z-10 rounded-full bg-violet" />}
                  {t}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowFilters((v) => !v)}
              aria-expanded={showFilters}
              aria-controls="event-filters"
              className="ml-auto inline-flex h-11 items-center gap-2 rounded-full border border-line px-4 text-sm font-medium transition hover:border-lilac lg:hidden"
            >
              <SlidersHorizontal className="size-4" aria-hidden /> Filters
              {activeCount > 0 && <span className="grid size-5 place-items-center rounded-full bg-violet text-[11px]">{activeCount}</span>}
            </button>
          </div>

          <div className="relative lg:w-72 lg:shrink-0">
            <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-mist" aria-hidden />
            <label htmlFor="event-search" className="sr-only">Search events</label>
            <input
              id="event-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search events, DJs, genres"
              className="h-11 w-full rounded-full border border-line bg-white/[0.03] pl-11 pr-10 text-base placeholder:text-mist/60 focus:border-lilac focus:outline-none sm:text-sm"
            />
            {query && (
              <button onClick={() => setQuery("")} className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-mist hover:text-white" aria-label="Clear search">
                <X className="size-4" />
              </button>
            )}
          </div>

          <div className="no-scrollbar hidden min-w-0 flex-1 gap-2 overflow-x-auto lg:flex" aria-label="Filter by date">
            {([["all", "Any date"], ["weekend", "This weekend"], ["month", "This month"], ["next-month", "Next month"]] as const).map(([v, l]) => (
              <Chip key={v} active={dateFilter === v} onClick={() => setDateFilter(v)}>{l}</Chip>
            ))}
          </div>

          <div className="relative hidden lg:block">
            <ArrowUpDown className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-mist" aria-hidden />
            <label htmlFor="event-sort" className="sr-only">Sort events</label>
            <select
              id="event-sort"
              value={sort}
              onChange={(e) => setSort(e.target.value as Sort)}
              className="h-11 appearance-none rounded-full border border-line bg-transparent pl-10 pr-5 text-sm focus:border-lilac focus:outline-none"
            >
              <option value="date">Sort: Date</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
            </select>
          </div>
        </div>
      </div>

      <div className="container-lux py-10">
        {/* Filter panel (always visible on desktop, toggle on mobile) */}
        <div id="event-filters" className={cn("space-y-5 border-b border-line pb-8", showFilters ? "block" : "hidden lg:block")}>
          <div className="lg:hidden">
            <p className="mb-3 text-sm font-semibold text-fog">Date</p>
            <div className="flex flex-wrap gap-2">
              {([["all", "Any date"], ["weekend", "This weekend"], ["month", "This month"], ["next-month", "Next month"]] as const).map(([v, l]) => (
                <Chip key={v} active={dateFilter === v} onClick={() => setDateFilter(v)}>{l}</Chip>
              ))}
            </div>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold text-fog">Music genre</p>
            <div className="flex flex-wrap gap-2">
              {usedGenres.map((g) => (
                <Chip key={g} active={genres.includes(g)} onClick={() => setGenres((all) => (all.includes(g) ? all.filter((x) => x !== g) : [...all, g]))}>
                  {g}
                </Chip>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-3 text-sm font-semibold text-fog">Category</p>
              <div className="flex flex-wrap gap-2">
                <Chip active={category === "all"} onClick={() => setCategory("all")}>All</Chip>
                {EVENT_CATEGORIES.map((c) => (
                  <Chip key={c} active={category === c} onClick={() => setCategory(c)}>{c}</Chip>
                ))}
              </div>
            </div>
            <div className="lg:hidden">
              <label htmlFor="event-sort-m" className="mb-3 block text-sm font-semibold text-fog">Sort</label>
              <select
                id="event-sort-m"
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="h-11 w-full rounded-full border border-line bg-transparent px-4 text-base focus:border-lilac focus:outline-none"
              >
                <option value="date">Date</option>
                <option value="price-asc">Price: low to high</option>
                <option value="price-desc">Price: high to low</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between py-6">
          <p className="text-sm text-mist" aria-live="polite">
            <span className="font-semibold text-white">{results.length}</span> {tab} event{results.length === 1 ? "" : "s"}
          </p>
          {activeCount > 0 && (
            <button onClick={clear} className="inline-flex items-center gap-1.5 text-sm font-semibold text-lilac hover:text-white">
              <X className="size-4" aria-hidden /> Clear filters
            </button>
          )}
        </div>

        <AnimatePresence mode="popLayout">
          {results.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center rounded-[2rem] border border-dashed border-line px-6 py-20 text-center"
            >
              <SearchX className="size-10 text-lilac" aria-hidden />
              <p className="mt-5 font-display text-3xl font-bold">Nothing on that frequency.</p>
              <p className="mt-2 max-w-md text-mist">No events match your search. Try another genre or date, or clear the filters.</p>
              <Button variant="outline" className="mt-6" onClick={clear}>Clear all filters</Button>
            </motion.div>
          ) : (
            <motion.div key="grid" layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {featured && (
                <motion.div layout className="sm:col-span-2 lg:col-span-3">
                  <EventCard event={featured} variant="feature" priority />
                </motion.div>
              )}
              {grid.map((e) => (
                <motion.div key={e.slug} layout initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}>
                  <EventCard event={e} past={tab === "past"} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
