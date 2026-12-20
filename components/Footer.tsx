"use client";

import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { openCookieSettings } from "./CookieConsent";
import { LogoMark } from "./Logo";
import { Newsletter } from "./Newsletter";
import { FacebookIcon, InstagramIcon, TikTokIcon } from "./icons/Social";
import { social } from "@/config/social";
import { venue } from "@/config/venue";

const columns = [
  {
    title: "Nights",
    links: [
      { href: "/events", label: "What's on" },
      { href: "/djs", label: "DJs & Artists" },
      { href: "/guest-list", label: "Guest List" },
      { href: "/gallery", label: "Gallery" },
    ],
  },
  {
    title: "Book",
    links: [
      { href: "/vip", label: "VIP & Tables" },
      { href: "/vip#occasions", label: "Birthdays" },
      { href: "/contact#enquire", label: "Private hire" },
      { href: "/faq", label: "FAQ" },
    ],
  },
  {
    title: "Venue",
    links: [
      { href: "/about", label: "Our story" },
      { href: "/contact", label: "Find us" },
      { href: "/accessibility", label: "Accessibility" },
      { href: "/faq#responsible-drinking", label: "Welfare & safety" },
    ],
  },
];

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden border-t border-line bg-night">
      <div aria-hidden className="pointer-events-none absolute -bottom-64 left-1/2 h-[30rem] w-[60rem] -translate-x-1/2 rounded-full bg-midnight/60 blur-[140px]" />

      <div className="container-lux relative grid gap-14 pt-20 pb-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <LogoMark className="size-12" />
          <p className="mt-6 max-w-sm font-display text-3xl font-bold leading-tight tracking-tight">
            Presales, line-ups and secret parties — first.
          </p>
          <Newsletter compact className="mt-6 max-w-md" />
        </div>

        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
          {columns.map((c) => (
            <div key={c.title}>
              <p className="label text-lilac">{c.title}</p>
              <ul className="mt-5 space-y-3">
                {c.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-fog transition hover:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="col-span-2 sm:col-span-3">
            <p className="label text-lilac">Open</p>
            <ul className="mt-4 grid grid-cols-1 gap-x-8 gap-y-1.5 text-sm sm:grid-cols-2">
              {venue.openingHours
                .filter((d) => !d.hours.startsWith("Closed"))
                .map((d) => (
                  <li key={d.day} className="flex justify-between gap-4 border-b border-line py-1.5">
                    <span className="text-mist">{d.day}</span>
                    <span className="whitespace-nowrap tabular-nums">{d.hours}</span>
                  </li>
                ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Giant outlined wordmark */}
      <div aria-hidden className="container-lux relative select-none overflow-hidden">
        <p className="text-outline font-display text-[22vw] font-extrabold leading-[0.8] tracking-[-0.04em] lg:text-[17rem]">
          NOCTIS
        </p>
      </div>

      <div className="container-lux relative border-t border-line py-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            {[
              { href: social.instagram.url, Icon: InstagramIcon, label: "Instagram" },
              { href: social.tiktok.url, Icon: TikTokIcon, label: "TikTok" },
              { href: social.facebook.url, Icon: FacebookIcon, label: "Facebook" },
            ].map(({ href, Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${venue.name} on ${label} (opens in a new tab)`}
                className="grid size-11 place-items-center rounded-full border border-line transition hover:border-lilac hover:bg-lilac/10"
              >
                <Icon className="size-4" />
              </a>
            ))}
            <span className="ml-2 rounded-full border border-rose/40 px-3 py-1.5 text-xs font-semibold text-rose">
              {venue.policies.minimumAge}+ · ID required
            </span>
          </div>

          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-mist">
            <li><Link href="/privacy" className="hover:text-white">Privacy</Link></li>
            <li><Link href="/terms" className="hover:text-white">Terms</Link></li>
            <li><Link href="/cookies" className="hover:text-white">Cookies</Link></li>
            <li><Link href="/accessibility" className="hover:text-white">Accessibility</Link></li>
            <li>
              <button onClick={openCookieSettings} className="hover:text-white">
                Cookie settings
              </button>
            </li>
          </ul>
        </div>

        <div className="mt-6 flex flex-col gap-2 text-xs leading-relaxed text-mist/80 sm:flex-row sm:justify-between">
          <p>
            © {year} {venue.legalName}. Please drink responsibly —{" "}
            <a
              href="https://www.drinkaware.co.uk"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-0.5 underline underline-offset-4 hover:text-white"
            >
              drinkaware.co.uk <ArrowUpRight className="size-3" aria-hidden />
            </a>
          </p>
          <p>Demonstration website. Events, artists and prices shown are sample data.</p>
        </div>
      </div>
    </footer>
  );
}
