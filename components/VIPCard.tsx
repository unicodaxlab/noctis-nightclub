"use client";

import { Check, Users } from "lucide-react";
import { Photo } from "./ui/Photo";
import type { VipPackage } from "@/data/vip-packages";
import { cn, formatGBP } from "@/lib/utils";

export function VIPCard({
  pkg,
  onSelect,
  selected,
  className,
}: {
  pkg: VipPackage;
  onSelect?: (id: string) => void;
  selected?: boolean;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "group relative flex flex-col overflow-hidden rounded-[1.75rem] border bg-night transition-all duration-700 ease-lux",
        selected
          ? "border-violet shadow-[0_0_0_1px_var(--color-violet),0_30px_80px_-30px_rgb(139_92_246/0.8)]"
          : "border-line hover:border-lilac/30",
        className,
      )}
    >
      <div className="relative aspect-[16/11] overflow-hidden">
        <Photo
          src={pkg.image}
          alt={pkg.imageAlt}
          sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw"
          imgClassName="transition-transform duration-[1.6s] ease-lux group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-night via-transparent" />
        <span className="absolute left-5 top-5 font-serif text-lg italic text-lilac">{pkg.tier}</span>
        {pkg.recommended && (
          <span className="absolute right-5 top-5 rounded-full bg-violet px-3 py-1 text-[11px] font-bold uppercase tracking-wider">
            Most booked
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-bold tracking-tight">{pkg.name}</h3>
        <div className="mt-3 flex items-baseline justify-between gap-3 border-b border-line pb-4">
          <p>
            <span className="text-xs uppercase tracking-widest text-mist">Min. spend</span>
            <span className="ml-2 font-display text-2xl font-bold">{formatGBP(pkg.minSpend)}</span>
          </p>
          <p className="flex items-center gap-1.5 whitespace-nowrap text-sm text-mist">
            <Users className="size-4" aria-hidden /> {pkg.capacity}
          </p>
        </div>
        <ul className="mt-4 flex-1 space-y-2.5 text-sm text-fog">
          {pkg.highlights.map((h) => (
            <li key={h} className="flex gap-2.5">
              <Check className="mt-0.5 size-4 shrink-0 text-lilac" aria-hidden /> {h}
            </li>
          ))}
        </ul>
        {onSelect && (
          <button
            onClick={() => onSelect(pkg.id)}
            aria-pressed={selected}
            className={cn(
              "mt-6 h-12 rounded-full text-sm font-semibold transition",
              selected ? "bg-violet text-white" : "border border-line hover:border-lilac hover:bg-lilac/10",
            )}
          >
            {selected ? "Selected — continue below" : "Enquire about this table"}
          </button>
        )}
      </div>
    </article>
  );
}
