"use client";

import { MessageCircle, Search, SearchX, X } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { Accordion } from "../Accordion";
import { ButtonLink } from "../ui/Button";
import { SplitReveal } from "../ui/Reveal";
import { venue } from "@/config/venue";
import { FAQ_CATEGORIES, faqs, type FaqCategory } from "@/data/faqs";
import { cn } from "@/lib/utils";

const slug = (c: string) => c.toLowerCase().replace(/[^a-z]+/g, "-");

function highlight(text: string, q: string) {
  if (!q) return text;
  const i = text.toLowerCase().indexOf(q.toLowerCase());
  if (i < 0) return text;
  return (
    <>
      {text.slice(0, i)}
      <mark className="rounded bg-violet/40 px-0.5 text-white">{text.slice(i, i + q.length)}</mark>
      {text.slice(i + q.length)}
    </>
  );
}

export function FaqView() {
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState<FaqCategory | "All">("All");

  useEffect(() => {
    const hash = window.location.hash.slice(1);
    const match = FAQ_CATEGORIES.find((c) => slug(c) === hash);
    if (match) setCat(match);
  }, []);

  const q = query.trim();
  const results = useMemo(
    () =>
      faqs.filter(
        (f) =>
          (cat === "All" || f.category === cat) &&
          (!q || `${f.q} ${f.a} ${f.category}`.toLowerCase().includes(q.toLowerCase())),
      ),
    [q, cat],
  );

  const grouped = FAQ_CATEGORIES.map((c) => ({ c, items: results.filter((f) => f.category === c) })).filter((g) => g.items.length);

  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-12 sm:pt-40">
        <p aria-hidden className="text-outline pointer-events-none absolute -right-6 top-16 select-none font-display text-[40vw] font-extrabold leading-none opacity-40 lg:text-[28rem]">?</p>
        <div className="container-lux relative">
          <p className="label text-lilac">Help centre</p>
          <h1 className="display-xl mt-6 max-w-4xl">
            <SplitReveal text="Good" />{" "}
            <span className="font-serif font-normal italic text-lilac"><SplitReveal text="questions." delay={0.15} /></span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-fog">Everything about entry, tickets, tables and staying safe at {venue.name}.</p>

          <div className="relative mt-10 max-w-2xl">
            <Search className="pointer-events-none absolute left-5 top-1/2 size-5 -translate-y-1/2 text-lilac" aria-hidden />
            <label htmlFor="faq-search" className="sr-only">Search FAQs</label>
            <input
              id="faq-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search: ID, dress code, refunds…"
              className="h-16 w-full rounded-full border border-line bg-white/[0.04] pl-14 pr-14 text-lg placeholder:text-mist/60 focus:border-lilac focus:outline-none"
            />
            {query && (
              <button onClick={() => setQuery("")} className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full p-2 text-mist hover:text-white" aria-label="Clear search">
                <X className="size-5" />
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="container-lux grid gap-10 pb-24 lg:grid-cols-12">
        <nav aria-label="FAQ categories" className="lg:col-span-3">
          <div className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 lg:sticky lg:top-28 lg:mx-0 lg:flex-col lg:gap-0.5 lg:px-0">
            {(["All", ...FAQ_CATEGORIES] as const).map((c) => {
              const n = c === "All" ? faqs.length : faqs.filter((f) => f.category === c).length;
              return (
                <button
                  key={c}
                  aria-pressed={cat === c}
                  onClick={() => setCat(c)}
                  className={cn(
                    "flex h-10 shrink-0 items-center justify-between gap-3 whitespace-nowrap rounded-full border px-4 text-sm transition lg:rounded-xl lg:border-transparent",
                    cat === c ? "border-violet bg-violet text-white lg:bg-violet/20 lg:text-lilac" : "border-line text-mist hover:text-white lg:hover:bg-white/5",
                  )}
                >
                  {c}
                  <span className="text-xs opacity-60">{n}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <div className="lg:col-span-8 lg:col-start-5">
          <p className="mb-6 text-sm text-mist" aria-live="polite">
            {results.length} answer{results.length === 1 ? "" : "s"}{q && <> for “<span className="text-white">{q}</span>”</>}
          </p>
          {grouped.length === 0 ? (
            <div className="flex flex-col items-center rounded-[2rem] border border-dashed border-line py-20 text-center">
              <SearchX className="size-10 text-lilac" aria-hidden />
              <p className="mt-4 font-display text-2xl font-bold">No answers found</p>
              <p className="mt-2 text-mist">Try a different word, or ask us directly.</p>
              <button onClick={() => { setQuery(""); setCat("All"); }} className="mt-5 font-semibold text-lilac">Clear search</button>
            </div>
          ) : (
            <div className="space-y-14">
              {grouped.map(({ c, items }) => (
                <div key={c} id={slug(c)} className="scroll-mt-32">
                  <h2 className="font-display text-2xl font-bold tracking-tight">{c}</h2>
                  <Accordion
                    className="mt-4"
                    items={items.map((f, i) => ({ id: `${slug(c)}-${i}`, title: highlight(f.q, q), content: highlight(f.a, q) }))}
                  />
                </div>
              ))}
            </div>
          )}

          <div className="mt-16 flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-line bg-gradient-to-r from-plum to-dusk p-8 sm:flex-row sm:items-center">
            <div className="flex items-start gap-4">
              <MessageCircle className="mt-1 size-6 shrink-0 text-lilac" aria-hidden />
              <div>
                <p className="font-display text-2xl font-bold">Still need help?</p>
                <p className="mt-1 text-mist">Our team replies within two working days.</p>
              </div>
            </div>
            <ButtonLink href="/contact#enquire">Contact support</ButtonLink>
          </div>
        </div>
      </section>
    </>
  );
}
