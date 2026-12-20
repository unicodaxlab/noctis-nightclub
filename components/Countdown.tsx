"use client";

import { useEffect, useState } from "react";
import { cn, eventStart, pad } from "@/lib/utils";

function diff(target: Date) {
  const ms = Math.max(0, target.getTime() - Date.now());
  return {
    done: ms === 0,
    days: Math.floor(ms / 86_400_000),
    hours: Math.floor((ms / 3_600_000) % 24),
    minutes: Math.floor((ms / 60_000) % 60),
    seconds: Math.floor((ms / 1000) % 60),
  };
}

/** Live countdown to doors. Renders placeholders until mounted to avoid hydration mismatch. */
export function Countdown({
  date,
  time,
  className,
  compact = false,
}: {
  date: string;
  time: string;
  className?: string;
  compact?: boolean;
}) {
  const [t, setT] = useState<ReturnType<typeof diff> | null>(null);

  useEffect(() => {
    const target = eventStart(date, time);
    setT(diff(target));
    const id = window.setInterval(() => setT(diff(target)), 1000);
    return () => window.clearInterval(id);
  }, [date, time]);

  if (t?.done) {
    return (
      <p className={cn("inline-flex items-center gap-2 text-sm font-semibold text-lilac", className)}>
        <span className="size-2 animate-pulse-soft rounded-full bg-rose" /> Doors are open
      </p>
    );
  }

  const units: [string, number | undefined][] = [
    ["Days", t?.days],
    ["Hrs", t?.hours],
    ["Min", t?.minutes],
    ["Sec", t?.seconds],
  ];

  return (
    <div
      className={cn("flex items-stretch gap-1.5 sm:gap-2", className)}
      role="timer"
      aria-label={t ? `${t.days} days, ${t.hours} hours, ${t.minutes} minutes until doors` : "Countdown to doors"}
    >
      {units.map(([label, v]) => (
        <div
          key={label}
          className={cn(
            "flex flex-col items-center justify-center rounded-xl border border-line bg-ink/50 backdrop-blur",
            compact ? "min-w-12 px-2 py-1.5" : "min-w-16 px-3 py-2.5 sm:min-w-20",
          )}
        >
          <span
            className={cn(
              "font-display font-bold tabular-nums leading-none",
              compact ? "text-lg" : "text-2xl sm:text-3xl",
            )}
          >
            {v === undefined ? "--" : pad(v)}
          </span>
          <span className="mt-1 text-[10px] font-medium uppercase tracking-widest text-mist">{label}</span>
        </div>
      ))}
    </div>
  );
}
