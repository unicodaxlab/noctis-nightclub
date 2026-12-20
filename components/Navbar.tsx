"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Logo } from "./Logo";
import { ButtonLink } from "./ui/Button";
import { InstagramIcon, TikTokIcon, FacebookIcon } from "./icons/Social";
import { social } from "@/config/social";
import { venue } from "@/config/venue";
import { useScrollLock } from "@/lib/hooks";
import { cn } from "@/lib/utils";

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/vip", label: "VIP" },
  { href: "/gallery", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/djs", label: "DJs" },
  { href: "/contact", label: "Contact" },
];

function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/");
}

export function Navbar() {
  const pathname = usePathname() ?? "/";
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  useScrollLock(open);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <a
        href="#main"
        className="sr-only z-[90] rounded-full bg-violet px-4 py-2 focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-lux",
          scrolled || open ? "py-3" : "py-5",
        )}
      >
        <div className="container-lux">
          <nav
            aria-label="Main"
            className={cn(
              "flex items-center justify-between gap-4 rounded-full px-3 py-2 pl-5 transition-all duration-500 ease-lux",
              scrolled && !open ? "glass shadow-2xl shadow-black/40" : "border border-transparent",
            )}
          >
            <Link href="/" aria-label={`${venue.name} — home`} className="shrink-0">
              <Logo />
            </Link>

            <ul className="hidden items-center gap-1 lg:flex">
              {NAV_LINKS.map((l) => {
                const active = isActive(pathname, l.href);
                return (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative rounded-full px-4 py-2 text-sm font-medium transition-colors",
                        active ? "text-white" : "text-mist hover:text-white",
                      )}
                    >
                      {active && (
                        <motion.span
                          layoutId="nav-active"
                          className="absolute inset-0 -z-10 rounded-full bg-white/[0.07] ring-1 ring-lilac/25"
                          transition={{ type: "spring", stiffness: 380, damping: 32 }}
                        />
                      )}
                      {l.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2">
              <ButtonLink href="/vip#book" size="sm" className="hidden sm:inline-flex">
                Book Now
              </ButtonLink>
              <button
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className="grid size-11 place-items-center rounded-full border border-line transition hover:border-lilac lg:hidden"
              >
                {open ? <X className="size-5" /> : <Menu className="size-5" />}
              </button>
            </div>
          </nav>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-ink lg:hidden"
            initial={{ clipPath: "circle(0% at 92% 4%)" }}
            animate={{ clipPath: "circle(150% at 92% 4%)" }}
            exit={{ clipPath: "circle(0% at 92% 4%)" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] as const }}
          >
            <div
              aria-hidden
              className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full bg-violet/25 blur-[120px]"
            />
            <nav aria-label="Mobile" className="container-lux relative flex flex-1 flex-col pt-28 pb-10">
              <ul className="flex flex-col">
                {[...NAV_LINKS, { href: "/faq", label: "FAQ" }, { href: "/guest-list", label: "Guest List" }].map(
                  (l, i) => {
                    const active = isActive(pathname, l.href);
                    return (
                      <motion.li
                        key={l.href}
                        initial={{ opacity: 0, x: -24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
                        className="border-b border-line"
                      >
                        <Link
                          href={l.href}
                          aria-current={active ? "page" : undefined}
                          className="group flex items-center justify-between py-3.5"
                        >
                          <span
                            className={cn(
                              "font-display text-3xl font-bold tracking-tight transition sm:text-4xl",
                              active ? "text-lilac" : "text-white group-hover:text-lilac",
                            )}
                          >
                            {l.label}
                          </span>
                          <ArrowUpRight
                            className="size-5 text-mist transition group-hover:rotate-45 group-hover:text-lilac"
                            aria-hidden
                          />
                        </Link>
                      </motion.li>
                    );
                  },
                )}
              </ul>

              <div className="mt-8 grid gap-3">
                <ButtonLink href="/vip#book" size="lg">
                  Book a Table
                </ButtonLink>
                <ButtonLink href="/events" variant="outline" size="lg">
                  Get Tickets
                </ButtonLink>
              </div>

              <div className="mt-auto flex items-center justify-between pt-10 text-sm text-mist">
                <span>{venue.policies.minimumAge}+ only · {venue.city}</span>
                <div className="flex gap-2">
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
                      aria-label={`${venue.name} on ${label}`}
                      className="grid size-11 place-items-center rounded-full border border-line transition hover:border-lilac hover:text-white"
                    >
                      <Icon className="size-4" />
                    </a>
                  ))}
                </div>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
