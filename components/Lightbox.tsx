"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useRef } from "react";
import { useScrollLock } from "@/lib/hooks";

export type LightboxImage = { src: string; alt: string; caption?: string; category?: string };

type Props = {
  images: LightboxImage[];
  index: number | null;
  onClose: () => void;
  onChange: (index: number) => void;
};

export function Lightbox({ images, index, onClose, onChange }: Props) {
  const open = index !== null;
  useScrollLock(open);
  const touchX = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const go = useCallback(
    (dir: 1 | -1) => {
      if (index === null) return;
      onChange((index + dir + images.length) % images.length);
    },
    [index, images.length, onChange],
  );

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, go, onClose]);

  const current = index !== null ? images[index] : null;

  return (
    <AnimatePresence>
      {open && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Image viewer"
          className="fixed inset-0 z-[75] flex flex-col bg-ink/95 backdrop-blur-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          <div className="flex items-center justify-between px-4 py-4 sm:px-8">
            <p className="text-sm tabular-nums text-mist">
              <span className="text-white">{String((index ?? 0) + 1).padStart(2, "0")}</span> /{" "}
              {String(images.length).padStart(2, "0")}
            </p>
            <button
              ref={closeRef}
              onClick={onClose}
              className="grid size-11 place-items-center rounded-full border border-line transition hover:border-lilac hover:bg-lilac/10"
              aria-label="Close image viewer"
            >
              <X className="size-5" />
            </button>
          </div>

          <div className="relative flex-1">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.src}
                className="absolute inset-x-4 inset-y-2 sm:inset-x-24"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] as const }}
              >
                <Image src={current.src} alt={current.alt} fill sizes="100vw" className="object-contain" />
              </motion.div>
            </AnimatePresence>

            <button
              onClick={() => go(-1)}
              className="glass absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full transition hover:bg-violet sm:left-8"
              aria-label="Previous image"
            >
              <ChevronLeft className="size-5" />
            </button>
            <button
              onClick={() => go(1)}
              className="glass absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center rounded-full transition hover:bg-violet sm:right-8"
              aria-label="Next image"
            >
              <ChevronRight className="size-5" />
            </button>
          </div>

          <div className="px-4 py-5 text-center sm:px-8">
            {current.category && <p className="label text-lilac">{current.category}</p>}
            <p className="mt-1 font-serif text-xl italic text-fog">{current.caption ?? current.alt}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
