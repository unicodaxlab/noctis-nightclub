"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * NOCTIS logo concept: an eclipsed moon (a crescent biting a full disc)
 * beside a wide, confident wordmark. Swap for the real logo by replacing
 * this component's SVG.
 */
export function LogoMark({ className, animated = false }: { className?: string; animated?: boolean }) {
  return (
    <svg viewBox="0 0 40 40" className={cn("size-8", className)} aria-hidden>
      <defs>
        <linearGradient id="noctis-ring" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#c4b5fd" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
        <mask id="noctis-crescent">
          <rect width="40" height="40" fill="white" />
          <circle cx="25" cy="15" r="12" fill="black" />
        </mask>
      </defs>
      <circle cx="20" cy="20" r="18.5" fill="none" stroke="url(#noctis-ring)" strokeWidth="1.2" opacity="0.6" />
      {animated ? (
        <motion.circle
          cx="20"
          cy="20"
          r="13"
          fill="url(#noctis-ring)"
          mask="url(#noctis-crescent)"
          initial={{ opacity: 0, rotate: -40 }}
          animate={{ opacity: 1, rotate: 0 }}
          transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] as const }}
          style={{ transformOrigin: "20px 20px" }}
        />
      ) : (
        <circle cx="20" cy="20" r="13" fill="url(#noctis-ring)" mask="url(#noctis-crescent)" />
      )}
      <circle cx="29" cy="11" r="1.4" fill="#fff" />
    </svg>
  );
}

export function Logo({ className, withMark = true }: { className?: string; withMark?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      {withMark && <LogoMark />}
      <span className="font-display text-xl font-extrabold tracking-[0.32em]">NOCTIS</span>
    </span>
  );
}

/** Large animated wordmark used in the home hero. */
export function AnimatedWordmark({ className }: { className?: string }) {
  const letters = "NOCTIS".split("");
  return (
    <span className={cn("inline-flex items-center gap-3", className)} aria-label="NOCTIS">
      <LogoMark animated className="size-9 sm:size-11" />
      <span aria-hidden className="flex font-display text-2xl font-extrabold tracking-[0.4em] sm:text-3xl">
        {letters.map((l, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 14, filter: "blur(8px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.9, delay: 0.3 + i * 0.08, ease: [0.22, 1, 0.36, 1] as const }}
          >
            {l}
          </motion.span>
        ))}
      </span>
    </span>
  );
}
