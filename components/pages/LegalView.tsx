"use client";

import { TriangleAlert } from "lucide-react";
import Link from "next/link";
import { openCookieSettings } from "../CookieConsent";
import type { LegalDoc } from "@/data/legal";
import { cn } from "@/lib/utils";

const ALL = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms & Conditions" },
  { href: "/cookies", label: "Cookie Policy" },
  { href: "/accessibility", label: "Accessibility" },
];

const id = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");

export function LegalView({ doc }: { doc: LegalDoc }) {
  return (
    <div className="container-lux pt-32 pb-24 sm:pt-40">
      <nav aria-label="Legal pages" className="no-scrollbar flex gap-2 overflow-x-auto border-b border-line pb-4">
        {ALL.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            aria-current={l.href === `/${doc.slug}` ? "page" : undefined}
            className={cn(
              "h-10 shrink-0 whitespace-nowrap rounded-full border px-4 text-sm leading-10 transition",
              l.href === `/${doc.slug}` ? "border-violet bg-violet" : "border-line text-mist hover:text-white",
            )}
          >
            {l.label}
          </Link>
        ))}
      </nav>

      <div className="mt-14 grid gap-12 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <div className="lg:sticky lg:top-28">
            <p className="label text-lilac">On this page</p>
            <ol className="mt-4 space-y-2 text-sm">
              {doc.sections.map((s, i) => (
                <li key={s.heading}>
                  <a href={`#${id(s.heading)}`} className="text-mist transition hover:text-white">
                    <span className="mr-2 tabular-nums text-lilac/70">{String(i + 1).padStart(2, "0")}</span>
                    {s.heading}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </aside>

        <article className="max-w-3xl lg:col-span-8 lg:col-start-5">
          <h1 className="display-lg">{doc.title}</h1>
          <p className="mt-5 text-lg text-fog">{doc.intro}</p>
          <p className="mt-2 text-sm text-mist">Last updated: {doc.updated}</p>

          <div role="note" className="mt-8 flex gap-3 rounded-2xl border border-rose/30 bg-rose/[0.06] p-5 text-sm leading-relaxed text-fog">
            <TriangleAlert className="mt-0.5 size-5 shrink-0 text-rose" aria-hidden />
            <p>
              <strong className="text-white">Editable placeholder.</strong> This template is not legal advice and does not
              guarantee compliance. It must be reviewed and completed by a qualified professional for the actual business
              before launch. Replace everything in [square brackets].
            </p>
          </div>

          <div className="mt-12 space-y-12">
            {doc.sections.map((s, i) => (
              <section key={s.heading} id={id(s.heading)} className="scroll-mt-28">
                <h2 className="flex items-baseline gap-3 font-display text-2xl font-bold tracking-tight">
                  <span className="font-serif text-xl font-normal italic text-lilac">{i + 1}.</span> {s.heading}
                </h2>
                {s.body.map((p, j) => (
                  <p key={j} className="mt-4 leading-relaxed text-mist">{p}</p>
                ))}
              </section>
            ))}
          </div>

          {doc.slug === "cookies" && (
            <button onClick={openCookieSettings} className="mt-12 inline-flex h-12 items-center rounded-full bg-violet px-6 font-semibold transition hover:bg-[#7c4def]">
              Change cookie settings
            </button>
          )}
        </article>
      </div>
    </div>
  );
}
