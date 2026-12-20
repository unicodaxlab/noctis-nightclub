"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus, ShieldCheck, Ticket } from "lucide-react";
import { useMemo, useState } from "react";
import { Modal } from "./Modal";
import { useToast } from "./Toast";
import { Button } from "./ui/Button";
import { DemoNotice } from "./ui/DemoNotice";
import type { ClubEvent, TicketTier } from "@/data/events";
import { appendStorage, STORAGE_KEYS } from "@/lib/storage";
import { cn, formatDate, formatGBP } from "@/lib/utils";

/** Booking fee shown transparently before checkout. SAMPLE rate — set to your provider's real fee. */
export const BOOKING_FEE_RATE = 0.1;

type Qty = Record<string, number>;

function Stepper({
  tier,
  value,
  onChange,
}: {
  tier: TicketTier;
  value: number;
  onChange: (n: number) => void;
}) {
  const soldOut = tier.status === "sold-out";
  const max = Math.min(tier.maxPerOrder ?? 8, tier.remaining ?? Infinity);
  return (
    <div className="flex items-center gap-1 rounded-full border border-line p-1" aria-label={`${tier.name} quantity`}>
      <button
        type="button"
        onClick={() => onChange(Math.max(0, value - 1))}
        disabled={soldOut || value === 0}
        className="grid size-10 place-items-center rounded-full transition hover:bg-white/10 disabled:opacity-30"
        aria-label={`Remove one ${tier.name} ticket`}
      >
        <Minus className="size-4" />
      </button>
      <output className="w-7 text-center font-display text-lg font-bold tabular-nums" aria-live="polite">
        {value}
      </output>
      <button
        type="button"
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={soldOut || value >= max}
        className="grid size-10 place-items-center rounded-full bg-violet transition hover:bg-[#7c4def] disabled:bg-white/10 disabled:opacity-40"
        aria-label={`Add one ${tier.name} ticket`}
      >
        <Plus className="size-4" />
      </button>
    </div>
  );
}

/** Deterministic faux barcode from a string. */
function Barcode({ seed, className }: { seed: string; className?: string }) {
  const bars = useMemo(() => {
    let h = 7;
    return Array.from({ length: 42 }, (_, i) => {
      h = (h * 31 + seed.charCodeAt(i % seed.length)) % 997;
      return 1 + (h % 3);
    });
  }, [seed]);
  return (
    <div className={cn("flex h-10 items-stretch gap-[2px]", className)} aria-hidden>
      {bars.map((w, i) => (
        <span key={i} className={i % 2 ? "bg-transparent" : "bg-white/85"} style={{ width: w }} />
      ))}
    </div>
  );
}

export function TicketSelector({ event }: { event: ClubEvent }) {
  const toast = useToast();
  const [qty, setQty] = useState<Qty>({});
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [reference, setReference] = useState<string | null>(null);

  const lines = event.tickets
    .filter((t) => (qty[t.id] ?? 0) > 0)
    .map((t) => ({ tier: t, qty: qty[t.id], total: t.price * qty[t.id] }));
  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + l.total, 0);
  const fee = Math.round(subtotal * BOOKING_FEE_RATE * 100) / 100;
  const total = subtotal + fee;
  const allSoldOut = event.tickets.every((t) => t.status === "sold-out");

  const confirm = () => {
    const entry = appendStorage(STORAGE_KEYS.ticketBaskets, {
      event: event.slug,
      lines: lines.map((l) => ({ tier: l.tier.id, qty: l.qty })),
      total,
    });
    setReference(entry.reference);
    setConfirmOpen(false);
    toast({ kind: "success", title: "Demo reservation saved", description: "No payment taken. Saved in this browser only." });
  };

  const reset = () => {
    setQty({});
    setReference(null);
  };

  return (
    <div className="space-y-6">
      {/* Tier list */}
      <fieldset>
        <legend className="sr-only">Choose ticket types</legend>
        <ul className="space-y-3">
          {event.tickets.map((t) => {
            const soldOut = t.status === "sold-out";
            const selected = (qty[t.id] ?? 0) > 0;
            return (
              <li
                key={t.id}
                className={cn(
                  "flex flex-col gap-4 rounded-2xl border p-4 transition sm:flex-row sm:items-center sm:justify-between sm:p-5",
                  selected ? "border-violet bg-violet/[0.08]" : "border-line bg-white/[0.02]",
                  soldOut && "opacity-55",
                )}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-semibold">{t.name}</p>
                    {soldOut ? (
                      <span className="rounded-full bg-rose/15 px-2 py-0.5 text-[11px] font-bold uppercase text-rose">Sold out</span>
                    ) : t.status === "limited" ? (
                      <span className="rounded-full bg-rose/15 px-2 py-0.5 text-[11px] font-bold uppercase text-rose">
                        {t.remaining ? `Only ${t.remaining} left` : "Limited"}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-sm text-mist">{t.description}</p>
                </div>
                <div className="flex items-center justify-between gap-5 sm:justify-end">
                  <p className="font-display text-2xl font-bold tabular-nums">{formatGBP(t.price)}</p>
                  <Stepper
                    tier={t}
                    value={qty[t.id] ?? 0}
                    onChange={(n) => {
                      setReference(null);
                      setQty((q) => ({ ...q, [t.id]: n }));
                    }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </fieldset>

      {/* Ticket-stub order summary (structure adapted from 21st.dev "Ticket Card") */}
      <div id="order-summary" className="relative">
        <div className="relative overflow-hidden rounded-t-[1.75rem] border border-b-0 border-lilac/25 bg-gradient-to-br from-midnight via-plum to-dusk p-6">
          <div aria-hidden className="pointer-events-none absolute -right-20 -top-24 size-64 rounded-full bg-violet/30 blur-3xl" />
          <p className="label text-lilac">Order summary</p>
          <p className="mt-2 font-display text-3xl font-bold tracking-tight">{event.title}</p>
          <p className="mt-1 text-sm text-fog">
            {formatDate(event.date, { weekday: "long", year: undefined })} · Doors {event.doors}
          </p>

          <div className="mt-5 min-h-16 space-y-2 text-sm">
            {lines.length === 0 ? (
              <p className="text-mist">{allSoldOut ? "This event is sold out." : "Add tickets above to build your order."}</p>
            ) : (
              lines.map((l) => (
                <div key={l.tier.id} className="flex justify-between gap-3">
                  <span className="text-fog">
                    {l.qty} × {l.tier.name}
                  </span>
                  <span className="tabular-nums">{formatGBP(l.total)}</span>
                </div>
              ))
            )}
          </div>

          <dl className="mt-4 space-y-1.5 border-t border-white/10 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-mist">Subtotal</dt>
              <dd className="tabular-nums">{formatGBP(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-mist">Booking fee ({Math.round(BOOKING_FEE_RATE * 100)}%)</dt>
              <dd className="tabular-nums">{formatGBP(fee)}</dd>
            </div>
            <div className="flex items-baseline justify-between pt-2">
              <dt className="font-semibold">Total</dt>
              <dd className="font-display text-3xl font-bold tabular-nums">{formatGBP(total)}</dd>
            </div>
          </dl>
        </div>

        {/* Perforation */}
        <div className="relative h-0 border-x border-lilac/25">
          <span className="absolute -left-3 -top-3 size-6 rounded-full border border-lilac/25 bg-ink" aria-hidden />
          <span className="absolute -right-3 -top-3 size-6 rounded-full border border-lilac/25 bg-ink" aria-hidden />
          <span className="absolute inset-x-5 top-0 border-t-2 border-dashed border-lilac/30" aria-hidden />
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {reference ? (
            <motion.div
              key="torn"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-b-[1.75rem] border border-t-0 border-lilac/25 bg-dusk p-6"
            >
              <p className="flex items-center gap-2 font-semibold text-lilac">
                <ShieldCheck className="size-5" aria-hidden /> Demo reservation {reference}
              </p>
              <p className="mt-2 text-sm text-mist">
                Saved in this browser only. No tickets were issued and no payment was taken. Connect a ticketing
                provider to sell real tickets.
              </p>
              <button onClick={reset} className="mt-4 text-sm font-semibold text-lilac underline underline-offset-4">
                Start a new order
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="stub"
              exit={{ y: 60, rotate: -6, opacity: 0 }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
              className="rounded-b-[1.75rem] border border-t-0 border-lilac/25 bg-dusk p-6"
            >
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="label text-mist">Admit {count || "—"}</p>
                  <p className="mt-1 font-mono text-xs text-mist">NOC-{event.date.replaceAll("-", "").slice(2)}-DEMO</p>
                </div>
                <Barcode seed={event.slug} className="opacity-70" />
              </div>
              <Button
                className="mt-5 w-full"
                size="lg"
                disabled={count === 0}
                onClick={() => setConfirmOpen(true)}
              >
                <Ticket className="size-5" aria-hidden />
                {count === 0 ? "Select tickets" : `Reserve ${count} ticket${count > 1 ? "s" : ""}`}
              </Button>
              <p className="mt-3 text-center text-xs text-mist">Frontend demo — no payment is processed.</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Mobile sticky total bar */}
      <AnimatePresence>
        {count > 0 && !reference && (
          <motion.div
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
            className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-ink/90 p-3 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-xl items-center justify-between gap-3 px-2">
              <div>
                <p className="text-xs text-mist">{count} ticket{count > 1 ? "s" : ""} · incl. fees</p>
                <p className="font-display text-2xl font-bold tabular-nums">{formatGBP(total)}</p>
              </div>
              <Button onClick={() => setConfirmOpen(true)}>Reserve</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Modal open={confirmOpen} onClose={() => setConfirmOpen(false)} title="Confirm demo reservation">
        <DemoNotice>
          This is a <strong className="text-white">frontend demonstration</strong>. Confirming saves the order in your
          browser&apos;s local storage only. No tickets are issued, nothing is charged and the venue is not notified.
        </DemoNotice>
        <ul className="mt-5 space-y-2 text-sm">
          {lines.map((l) => (
            <li key={l.tier.id} className="flex justify-between">
              <span className="text-fog">
                {l.qty} × {l.tier.name}
              </span>
              <span className="tabular-nums">{formatGBP(l.total)}</span>
            </li>
          ))}
          <li className="flex justify-between text-mist">
            <span>Booking fee</span>
            <span className="tabular-nums">{formatGBP(fee)}</span>
          </li>
          <li className="flex justify-between border-t border-line pt-3 text-base font-semibold">
            <span>Total</span>
            <span className="tabular-nums">{formatGBP(total)}</span>
          </li>
        </ul>
        <p className="mt-4 text-xs leading-relaxed text-mist">
          By continuing you agree to the ticket terms. Entry is strictly 18+ with valid photo ID.
        </p>
        <div className="mt-6 grid gap-2 sm:grid-cols-2">
          <Button variant="outline" onClick={() => setConfirmOpen(false)}>
            Back
          </Button>
          <Button onClick={confirm}>Confirm (no payment)</Button>
        </div>
      </Modal>
    </div>
  );
}
