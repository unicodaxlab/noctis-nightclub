"use client";

import { ArrowUpRight, Clock } from "lucide-react";
import Link from "next/link";
import { Photo } from "./ui/Photo";
import { Countdown } from "./Countdown";
import { lowestPrice, type ClubEvent } from "@/data/events";
import { cn, dateParts, formatGBP } from "@/lib/utils";

export function AvailabilityBadge({ event, past }: { event: ClubEvent; past?: boolean }) {
  if (past)
    return <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-fog backdrop-blur">Past event</span>;
  if (event.availability === "sold-out")
    return <span className="rounded-full bg-rose px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-white">Sold out</span>;
  if (event.availability === "limited")
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full border border-rose/50 bg-ink/60 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-rose backdrop-blur">
        <span className="size-1.5 animate-pulse-soft rounded-full bg-rose" /> Limited
      </span>
    );
  return <span className="rounded-full border border-lilac/30 bg-ink/50 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-lilac backdrop-blur">On sale</span>;
}

type Props = { event: ClubEvent; past?: boolean; variant?: "default" | "feature" | "row"; className?: string; priority?: boolean };

export function EventCard({ event, past, variant = "default", className, priority }: Props) {
  const d = dateParts(event.date);
  const href = `/events/${event.slug}`;
  const cta = past ? "View recap" : event.availability === "sold-out" ? "Join waitlist" : "Get tickets";

  if (variant === "row") {
    return (
      <Link
        href={href}
        className={cn(
          "group grid grid-cols-[4.5rem_1fr_auto] items-center gap-4 border-b border-line py-5 transition hover:bg-white/[0.02] sm:grid-cols-[6rem_1fr_auto_auto] sm:gap-8 sm:py-7",
          className,
        )}
      >
        <div className="leading-none">
          <span className="block font-display text-4xl font-bold tabular-nums sm:text-5xl">{d.day}</span>
          <span className="mt-1 block text-xs font-semibold tracking-widest text-lilac">{d.month}</span>
        </div>
        <div className="min-w-0">
          <p className="truncate font-display text-xl font-bold tracking-tight transition group-hover:text-lilac sm:text-3xl">
            {event.title}
          </p>
          <p className="mt-1 truncate text-sm text-mist">{event.subtitle}</p>
        </div>
        <div className="hidden sm:block">
          <AvailabilityBadge event={event} past={past} />
        </div>
        <span className="grid size-11 place-items-center rounded-full border border-line transition group-hover:rotate-45 group-hover:border-violet group-hover:bg-violet">
          <ArrowUpRight className="size-4" aria-hidden />
        </span>
      </Link>
    );
  }

  const feature = variant === "feature";

  return (
    <article
      className={cn(
        "group relative isolate flex flex-col overflow-hidden rounded-[1.75rem] border border-line bg-night transition-all duration-700 ease-lux hover:-translate-y-1 hover:border-lilac/30 hover:shadow-[0_30px_80px_-30px_rgb(139_92_246/0.6)]",
        feature ? "min-h-[30rem] sm:min-h-[34rem]" : "",
        className,
      )}
    >
      <div className={cn("relative overflow-hidden", feature ? "absolute inset-0" : "aspect-[4/5] sm:aspect-[4/4.6]")}>
        <Photo
          src={event.image}
          alt={event.imageAlt}
          priority={priority}
          sizes={feature ? "(min-width:1024px) 60vw, 100vw" : "(min-width:1024px) 30vw, (min-width:640px) 50vw, 100vw"}
          imgClassName={cn("transition-transform duration-[1.6s] ease-lux group-hover:scale-105", past && "grayscale")}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
        <div className="absolute left-4 top-4 flex items-start gap-2">
          <div className="glass rounded-2xl px-3 py-2 text-center leading-none">
            <span className="block font-display text-2xl font-bold tabular-nums">{d.day}</span>
            <span className="mt-1 block text-[10px] font-semibold tracking-widest text-lilac">{d.month}</span>
          </div>
        </div>
        <div className="absolute right-4 top-4">
          <AvailabilityBadge event={event} past={past} />
        </div>
      </div>

      <div className={cn("relative flex flex-1 flex-col p-5 sm:p-6", feature && "mt-auto justify-end")}>
        <div className="flex flex-wrap gap-1.5">
          {event.genres.slice(0, 3).map((g) => (
            <span key={g} className="rounded-full border border-line bg-ink/40 px-2.5 py-1 text-[11px] font-medium text-fog">
              {g}
            </span>
          ))}
        </div>
        <h3
          className={cn(
            "mt-3 font-display font-bold tracking-tight",
            feature ? "text-4xl sm:text-6xl" : "text-2xl sm:text-[1.7rem]",
          )}
        >
          <Link href={href} className="after:absolute after:inset-0 after:z-10 focus-visible:outline-none">
            {event.title}
          </Link>
        </h3>
        <p className="mt-1.5 text-sm text-mist">{event.subtitle}</p>

        {feature && event.countdown && !past && (
          <Countdown date={event.date} time={event.doors} compact className="mt-5" />
        )}

        <div className="mt-5 flex items-end justify-between gap-3 border-t border-line pt-4">
          <div className="text-sm">
            <p className="flex items-center gap-1.5 text-mist">
              <Clock className="size-3.5" aria-hidden /> {d.weekday} · {event.doors}–{event.close}
            </p>
            {!past && (
              <p className="mt-1 font-semibold">
                {event.availability === "sold-out" ? "Sold out" : <>From {formatGBP(lowestPrice(event))}</>}
              </p>
            )}
          </div>
          <span className="relative z-20 inline-flex items-center gap-1.5 text-sm font-semibold text-lilac transition group-hover:text-white">
            {cta}
            <ArrowUpRight className="size-4 transition-transform duration-500 group-hover:rotate-45" aria-hidden />
          </span>
        </div>
      </div>
    </article>
  );
}
