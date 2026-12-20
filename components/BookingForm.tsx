"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { CalendarDays, CircleCheck, LoaderCircle, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useToast } from "./Toast";
import { Button } from "./ui/Button";
import { DemoNotice } from "./ui/DemoNotice";
import { Checkbox, Field, Input, Select, Textarea } from "./ui/Field";
import { floorTables, vipPackages, type FloorTable } from "@/data/vip-packages";
import { appendStorage, STORAGE_KEYS } from "@/lib/storage";
import { cn, formatDate, formatGBP, todayISO } from "@/lib/utils";
import { vipSchema, type VipValues } from "@/lib/validation";

const OCCASIONS = ["Night out", "Birthday", "Hen / Stag", "Anniversary", "Corporate", "Graduation", "Other"];

/** Interactive floor plan — click a table to make it your preference. */
export function FloorPlan({ value, onChange }: { value?: string; onChange: (id: string) => void }) {
  const zoneColour: Record<FloorTable["zone"], string> = {
    "Velvet Room": "#a78bfa",
    Mezzanine: "#c4b5fd",
    "Stage-Side": "#8b5cf6",
    "The Vault": "#ff2d75",
  };
  return (
    <div className="rounded-3xl border border-line bg-ink/60 p-3 sm:p-5">
      <svg viewBox="0 0 100 70" className="h-auto w-full" role="group" aria-label="Venue floor plan — choose a table">
        <defs>
          <pattern id="fp-grid" width="5" height="5" patternUnits="userSpaceOnUse">
            <path d="M5 0H0V5" fill="none" stroke="rgb(196 181 253 / .07)" strokeWidth=".2" />
          </pattern>
          <radialGradient id="fp-floor" cx="50%" cy="60%" r="50%">
            <stop offset="0" stopColor="#8b5cf6" stopOpacity=".35" />
            <stop offset="1" stopColor="#8b5cf6" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="100" height="70" fill="url(#fp-grid)" />
        {/* Zones */}
        <rect x="2" y="6" width="14" height="52" rx="2" fill="none" stroke="rgb(196 181 253/.25)" strokeWidth=".3" strokeDasharray="1 1" />
        <text x="9" y="4.5" textAnchor="middle" fontSize="2.2" fill="#a1a1aa">VELVET ROOM</text>
        <rect x="22" y="3" width="50" height="15" rx="2" fill="none" stroke="rgb(196 181 253/.25)" strokeWidth=".3" strokeDasharray="1 1" />
        <text x="47" y="21.5" textAnchor="middle" fontSize="2.2" fill="#a1a1aa">MEZZANINE (UPSTAIRS)</text>
        {/* Dancefloor + booth */}
        <ellipse cx="46" cy="40" rx="20" ry="11" fill="url(#fp-floor)" />
        <text x="46" y="41" textAnchor="middle" fontSize="2.6" fill="#c4b5fd" letterSpacing=".4">DANCEFLOOR</text>
        <rect x="38" y="62" width="16" height="6" rx="1.5" fill="#1c1033" stroke="#8b5cf6" strokeWidth=".4" />
        <text x="46" y="65.8" textAnchor="middle" fontSize="2.2" fill="#fff">DJ BOOTH</text>
        <rect x="76" y="22" width="20" height="26" rx="2" fill="none" stroke="rgb(255 45 117/.35)" strokeWidth=".3" strokeDasharray="1 1" />

        {floorTables.map((t) => {
          const active = value === t.id;
          const c = zoneColour[t.zone];
          return (
            <g
              key={t.id}
              role="button"
              tabIndex={0}
              aria-pressed={active}
              aria-label={`Table ${t.id}, ${t.zone}, up to ${t.seats} guests`}
              onClick={() => onChange(t.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onChange(t.id);
                }
              }}
              className="cursor-pointer outline-none [&:focus-visible>*:first-child]:stroke-white"
            >
              {t.shape === "room" ? (
                <rect x={t.x - 8} y={t.y - 10} width="16" height="20" rx="1.5" fill={active ? c : "#130d20"} stroke={c} strokeWidth={active ? 0.8 : 0.4} />
              ) : t.shape === "booth" ? (
                <rect x={t.x - 4.5} y={t.y - 5} width="9" height="10" rx="2" fill={active ? c : "#130d20"} stroke={c} strokeWidth={active ? 0.8 : 0.4} />
              ) : (
                <circle cx={t.x} cy={t.y} r="5" fill={active ? c : "#130d20"} stroke={c} strokeWidth={active ? 0.8 : 0.4} />
              )}
              <text
                x={t.x}
                y={t.y + 1}
                textAnchor="middle"
                fontSize={t.shape === "room" ? 2.4 : 2.8}
                fontWeight="700"
                fill={active ? "#050409" : "#fff"}
                className="pointer-events-none select-none"
              >
                {t.id}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 px-1 text-xs text-mist">
        {Object.entries(zoneColour).map(([z, c]) => (
          <span key={z} className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-full" style={{ background: c }} aria-hidden /> {z}
          </span>
        ))}
      </div>
    </div>
  );
}

export function BookingForm({ packageId, onPackageChange }: { packageId?: string; onPackageChange?: (id: string) => void }) {
  const toast = useToast();
  const [done, setDone] = useState<(VipValues & { reference: string }) | null>(null);
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<VipValues>({
    resolver: zodResolver(vipSchema),
    defaultValues: { guests: "", table: "", occasion: "", date: "", packageId: packageId ?? "" },
  });

  const table = watch("table");
  const date = watch("date");
  const guests = watch("guests");
  const occasion = watch("occasion");
  const chosenTable = floorTables.find((t) => t.id === table);
  const pkg = vipPackages.find((p) => p.id === (chosenTable?.packageId ?? packageId));

  // Package cards above preselect the matching zone's first table
  useEffect(() => {
    if (!packageId) return;
    setValue("packageId", packageId);
    const current = floorTables.find((t) => t.id === table);
    if (current?.packageId !== packageId) {
      const first = floorTables.find((t) => t.packageId === packageId);
      if (first) setValue("table", first.id, { shouldValidate: false });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [packageId]);

  const pickTable = (id: string) => {
    setValue("table", id, { shouldValidate: true });
    const t = floorTables.find((x) => x.id === id);
    if (t) {
      setValue("packageId", t.packageId);
      onPackageChange?.(t.packageId);
    }
  };

  const onSubmit = async (values: VipValues) => {
    await new Promise((r) => setTimeout(r, 900));
    const entry = appendStorage(STORAGE_KEYS.vipEnquiries, values);
    setDone({ ...values, reference: entry.reference });
    toast({ kind: "success", title: "Enquiry saved (demo)", description: "No reservation has been made." });
    document.getElementById("book")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onInvalid = () =>
    toast({ kind: "error", title: "A few details are missing", description: "Check the highlighted fields." });

  if (done) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-[2rem] border border-lilac/25 bg-gradient-to-br from-midnight to-dusk p-8 sm:p-12"
      >
        <CircleCheck className="size-12 text-lilac" aria-hidden />
        <h3 className="mt-6 font-display text-4xl font-bold tracking-tight">Enquiry received — demo</h3>
        <p className="mt-3 max-w-xl text-fog">
          Thanks {done.firstName}. Your enquiry <span className="font-mono text-lilac">{done.reference}</span> has been
          saved in this browser only. <strong className="text-white">No reservation has been created</strong> and the
          venue has not been contacted — this form needs connecting to a booking system or inbox before launch.
        </p>
        <dl className="mt-8 grid gap-4 border-t border-line pt-6 text-sm sm:grid-cols-4">
          <div><dt className="text-mist">Date</dt><dd className="mt-1 font-semibold">{formatDate(done.date)}</dd></div>
          <div><dt className="text-mist">Guests</dt><dd className="mt-1 font-semibold">{done.guests}</dd></div>
          <div><dt className="text-mist">Table</dt><dd className="mt-1 font-semibold">{done.table}</dd></div>
          <div><dt className="text-mist">Occasion</dt><dd className="mt-1 font-semibold">{done.occasion}</dd></div>
        </dl>
        <Button
          variant="outline"
          className="mt-8"
          onClick={() => {
            reset();
            setDone(null);
          }}
        >
          Make another enquiry
        </Button>
      </motion.div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit, onInvalid)} className="grid gap-10 lg:grid-cols-12">
      <div className="space-y-8 lg:col-span-7">
        <div>
          <p className="label text-lilac">Step 1 · Your night</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-3">
            <Field id="vip-date" label="Date" error={errors.date?.message}>
              <Input id="vip-date" type="date" min={todayISO()} invalid={!!errors.date} {...register("date")} />
            </Field>
            <Field id="vip-guests" label="Guests" error={errors.guests?.message}>
              <Select id="vip-guests" invalid={!!errors.guests} {...register("guests")}>
                <option value="">Select</option>
                {["2–4", "5–6", "7–10", "11–15", "16–25", "25+"].map((g) => (
                  <option key={g} value={g}>{g} guests</option>
                ))}
              </Select>
            </Field>
            <Field id="vip-occasion" label="Occasion" error={errors.occasion?.message}>
              <Select id="vip-occasion" invalid={!!errors.occasion} {...register("occasion")}>
                <option value="">Select</option>
                {OCCASIONS.map((o) => <option key={o} value={o}>{o}</option>)}
              </Select>
            </Field>
          </div>
        </div>

        <div>
          <div className="flex items-end justify-between gap-4">
            <p className="label text-lilac">Step 2 · Preferred table</p>
            <label htmlFor="vip-table" className="sr-only">Preferred table</label>
            <Select
              id="vip-table"
              className="h-11 w-36 py-2 text-sm"
              invalid={!!errors.table}
              value={table}
              onChange={(e) => pickTable(e.target.value)}
            >
              <option value="">Choose</option>
              {floorTables.map((t) => <option key={t.id} value={t.id}>{t.id} · {t.zone}</option>)}
            </Select>
          </div>
          <div className="mt-4">
            <FloorPlan value={table} onChange={pickTable} />
          </div>
          {errors.table && <p role="alert" className="mt-2 text-sm text-rose">{errors.table.message}</p>}
          <input type="hidden" {...register("table")} />
        </div>

        <div>
          <p className="label text-lilac">Step 3 · Your details</p>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            <Field id="vip-first" label="First name" error={errors.firstName?.message}>
              <Input id="vip-first" autoComplete="given-name" invalid={!!errors.firstName} {...register("firstName")} />
            </Field>
            <Field id="vip-last" label="Last name" error={errors.lastName?.message}>
              <Input id="vip-last" autoComplete="family-name" invalid={!!errors.lastName} {...register("lastName")} />
            </Field>
            <Field id="vip-email" label="Email" error={errors.email?.message}>
              <Input id="vip-email" type="email" autoComplete="email" inputMode="email" invalid={!!errors.email} {...register("email")} />
            </Field>
            <Field id="vip-phone" label="UK mobile" error={errors.phone?.message}>
              <Input id="vip-phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="07700 900123" invalid={!!errors.phone} {...register("phone")} />
            </Field>
            <Field id="vip-notes" label="Anything we should know? (optional)" error={errors.notes?.message} className="sm:col-span-2">
              <Textarea id="vip-notes" placeholder="Bottle preferences, surprises, accessibility needs…" invalid={!!errors.notes} {...register("notes")} />
            </Field>
          </div>
          <Checkbox
            id="vip-18"
            className="mt-5"
            error={errors.over18?.message}
            label="I confirm everyone in my group is 18 or over and will bring valid photo ID."
            {...register("over18")}
          />
        </div>
      </div>

      {/* Live booking summary */}
      <aside className="lg:col-span-5">
        <div className="sticky top-28 overflow-hidden rounded-[2rem] border border-lilac/20 bg-gradient-to-b from-plum to-dusk">
          <div className="border-b border-line p-6">
            <p className="label text-lilac">Booking summary</p>
            <p className="mt-3 font-display text-3xl font-bold tracking-tight">{pkg?.name ?? "Your table"}</p>
            <p className="mt-1 text-sm text-mist">{pkg ? `${pkg.tier} · ${pkg.capacity}` : "Choose a table on the floor plan"}</p>
          </div>
          <dl className="space-y-3 p-6 text-sm">
            {[
              { k: "Date", v: date ? formatDate(date) : "—", Icon: CalendarDays },
              { k: "Guests", v: guests || "—", Icon: Users },
              { k: "Table", v: chosenTable ? `${chosenTable.id} · ${chosenTable.zone}` : "—" },
              { k: "Occasion", v: occasion || "—" },
              { k: "Minimum spend", v: pkg ? formatGBP(pkg.minSpend) : "—" },
            ].map((r) => (
              <div key={r.k} className="flex justify-between gap-4 border-b border-line pb-3 last:border-0">
                <dt className="text-mist">{r.k}</dt>
                <dd className="text-right font-semibold">{r.v}</dd>
              </div>
            ))}
          </dl>
          <div className="space-y-4 p-6 pt-0">
            <Button type="submit" size="lg" className="w-full" disabled={isSubmitting}>
              {isSubmitting && <LoaderCircle className="size-5 animate-spin" aria-hidden />}
              {isSubmitting ? "Sending…" : "Send VIP enquiry"}
            </Button>
            <DemoNotice>
              Frontend demonstration: sending saves the enquiry in this browser only and does{" "}
              <strong className="text-white">not</strong> create a real reservation. Minimum spends shown are samples.
            </DemoNotice>
          </div>
        </div>
      </aside>
    </form>
  );
}
