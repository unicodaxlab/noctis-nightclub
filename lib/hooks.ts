"use client";

import { useEffect, useState } from "react";
import { SAMPLE_TODAY } from "@/data/events";
import { todayISO } from "./utils";

/**
 * Today's date as YYYY-MM-DD. The first render uses a fixed sample date so
 * server and client markup match; it updates to the real date after mount.
 */
export function useToday() {
  const [today, setToday] = useState(SAMPLE_TODAY);
  useEffect(() => setToday(todayISO()), []);
  return today;
}

export function useMounted() {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return mounted;
}

/** Lock page scroll while a modal / menu is open. */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [locked]);
}
