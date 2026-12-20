"use client";

import { AnimatePresence, motion } from "framer-motion";
import { CircleAlert, CircleCheck, Info, X } from "lucide-react";
import { createContext, useCallback, useContext, useMemo, useRef, useState, type ReactNode } from "react";

type ToastKind = "success" | "error" | "info";
type ToastItem = { id: number; title: string; description?: string; kind: ToastKind };

const ToastContext = createContext<{ toast: (t: Omit<ToastItem, "id">) => void } | null>(null);

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error("useToast must be used inside <ToastProvider>");
  return ctx.toast;
}

const icons = { success: CircleCheck, error: CircleAlert, info: Info };

export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([]);
  const id = useRef(0);

  const dismiss = useCallback((tid: number) => setItems((all) => all.filter((t) => t.id !== tid)), []);

  const toast = useCallback(
    (t: Omit<ToastItem, "id">) => {
      const tid = ++id.current;
      setItems((all) => [...all.slice(-2), { ...t, id: tid }]);
      window.setTimeout(() => dismiss(tid), 5000);
    },
    [dismiss],
  );

  const value = useMemo(() => ({ toast }), [toast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-4 bottom-4 z-[80] flex flex-col items-center gap-3 sm:inset-x-auto sm:right-6 sm:bottom-6 sm:items-end"
      >
        <AnimatePresence initial={false}>
          {items.map((t) => {
            const Icon = icons[t.kind];
            return (
              <motion.div
                key={t.id}
                layout
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 12, scale: 0.96 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as const }}
                role="status"
                className="glass pointer-events-auto flex w-full max-w-sm items-start gap-3 rounded-2xl p-4 shadow-2xl shadow-black/60"
              >
                <Icon
                  aria-hidden
                  className={
                    t.kind === "error"
                      ? "mt-0.5 size-5 shrink-0 text-rose"
                      : "mt-0.5 size-5 shrink-0 text-lilac"
                  }
                />
                <div className="min-w-0 flex-1">
                  <p className="font-semibold">{t.title}</p>
                  {t.description && <p className="mt-0.5 text-sm text-mist">{t.description}</p>}
                </div>
                <button
                  onClick={() => dismiss(t.id)}
                  className="-m-1 rounded-full p-1 text-mist transition hover:text-white"
                  aria-label="Dismiss notification"
                >
                  <X className="size-4" />
                </button>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
}
