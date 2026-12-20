"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Cookie } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Modal } from "./Modal";
import { Button } from "./ui/Button";
import { readStorage, STORAGE_KEYS, writeStorage, type CookieConsent as Consent } from "@/lib/storage";
import { cn } from "@/lib/utils";

const OPEN_EVENT = "noctis:open-cookie-settings";
const CHANGE_EVENT = "noctis:consent-changed";

/** Call from anywhere (e.g. the footer link) to reopen cookie preferences. */
export function openCookieSettings() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

function getConsent() {
  return readStorage<Consent | null>(STORAGE_KEYS.cookieConsent, null);
}

/** Read the visitor's current consent (null until they decide). */
export function useConsent() {
  const [consent, setConsent] = useState<Consent | null>(null);
  useEffect(() => {
    setConsent(getConsent());
    const update = () => setConsent(getConsent());
    window.addEventListener(CHANGE_EVENT, update);
    return () => window.removeEventListener(CHANGE_EVENT, update);
  }, []);
  return consent;
}

/**
 * Renders children ONLY when the given consent category is granted.
 * Put optional tracking scripts (via next/script) inside this gate, e.g.
 *   <ConsentGate category="analytics"><Script src="…" /></ConsentGate>
 */
export function ConsentGate({ category, children }: { category: "analytics" | "marketing"; children: ReactNode }) {
  const consent = useConsent();
  return consent?.[category] ? <>{children}</> : null;
}

function Toggle({
  checked,
  onChange,
  disabled,
  label,
}: {
  checked: boolean;
  onChange?: (v: boolean) => void;
  disabled?: boolean;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange?.(!checked)}
      className={cn(
        "relative h-7 w-12 shrink-0 rounded-full border transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-60",
        checked ? "border-violet bg-violet" : "border-line bg-white/5",
      )}
    >
      <span
        className={cn(
          "absolute top-0.5 left-0.5 size-[22px] rounded-full bg-white shadow transition-transform duration-300 ease-lux",
          checked && "translate-x-5",
        )}
      />
    </button>
  );
}

export function CookieConsent() {
  const [showBanner, setShowBanner] = useState(false);
  const [showPrefs, setShowPrefs] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);

  useEffect(() => {
    const existing = getConsent();
    if (existing) {
      setAnalytics(existing.analytics);
      setMarketing(existing.marketing);
    } else {
      const t = window.setTimeout(() => setShowBanner(true), 1200);
      return () => window.clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    const open = () => {
      const existing = getConsent();
      setAnalytics(existing?.analytics ?? false);
      setMarketing(existing?.marketing ?? false);
      setShowPrefs(true);
    };
    window.addEventListener(OPEN_EVENT, open);
    return () => window.removeEventListener(OPEN_EVENT, open);
  }, []);

  const save = useCallback((a: boolean, m: boolean) => {
    writeStorage<Consent>(STORAGE_KEYS.cookieConsent, {
      necessary: true,
      analytics: a,
      marketing: m,
      decidedAt: new Date().toISOString(),
    });
    window.dispatchEvent(new Event(CHANGE_EVENT));
    setAnalytics(a);
    setMarketing(m);
    setShowBanner(false);
    setShowPrefs(false);
  }, []);

  const rows = [
    {
      title: "Necessary",
      copy: "Remember your choices and keep forms and security features working. Always on.",
      checked: true,
      disabled: true,
    },
    {
      title: "Analytics",
      copy: "Help us understand which pages and events people visit, so we can improve the site.",
      checked: analytics,
      onChange: setAnalytics,
    },
    {
      title: "Marketing",
      copy: "Let us measure our ads on Instagram, TikTok and Facebook and show you relevant events.",
      checked: marketing,
      onChange: setMarketing,
    },
  ];

  return (
    <>
      <AnimatePresence>
        {showBanner && !showPrefs && (
          <motion.div
            role="region"
            aria-label="Cookie consent"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}
            className="fixed inset-x-3 bottom-3 z-[65] sm:inset-x-auto sm:bottom-6 sm:left-6 sm:max-w-md"
          >
            <div className="glass rounded-3xl p-5 shadow-2xl shadow-black/70 sm:p-6">
              <div className="flex items-start gap-3">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-violet/20 text-lilac">
                  <Cookie className="size-5" aria-hidden />
                </span>
                <div>
                  <p className="font-display text-lg font-bold">Your privacy, your call</p>
                  <p className="mt-1 text-sm leading-relaxed text-mist">
                    We use necessary cookies to run this site. With your permission we&apos;d also like to use analytics
                    and marketing cookies. Read our{" "}
                    <Link href="/cookies" className="text-lilac underline underline-offset-4">
                      Cookie Policy
                    </Link>
                    .
                  </p>
                </div>
              </div>
              <div className="mt-5 grid grid-cols-1 gap-2 min-[420px]:grid-cols-2">
                <Button variant="outline" size="sm" onClick={() => save(false, false)}>
                  Reject non-essential
                </Button>
                <Button size="sm" onClick={() => save(true, true)}>
                  Accept all
                </Button>
                <Button variant="ghost" size="sm" className="min-[420px]:col-span-2" onClick={() => setShowPrefs(true)}>
                  Manage preferences
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <Modal open={showPrefs} onClose={() => setShowPrefs(false)} title="Cookie preferences">
        <p className="text-sm leading-relaxed text-mist">
          Choose which cookies we may use. Optional scripts are never loaded until you allow them, and you can change
          this any time from the footer.
        </p>
        <ul className="mt-6 divide-y divide-line rounded-2xl border border-line">
          {rows.map((r) => (
            <li key={r.title} className="flex items-start justify-between gap-4 p-4">
              <div>
                <p className="font-semibold">{r.title}</p>
                <p className="mt-1 text-sm text-mist">{r.copy}</p>
              </div>
              <Toggle checked={r.checked} disabled={r.disabled} onChange={r.onChange} label={`${r.title} cookies`} />
            </li>
          ))}
        </ul>
        <div className="mt-6 grid gap-2 sm:grid-cols-3">
          <Button variant="outline" size="sm" onClick={() => save(false, false)}>
            Reject all
          </Button>
          <Button variant="outline" size="sm" onClick={() => save(true, true)}>
            Accept all
          </Button>
          <Button size="sm" onClick={() => save(analytics, marketing)}>
            Save preferences
          </Button>
        </div>
      </Modal>
    </>
  );
}
