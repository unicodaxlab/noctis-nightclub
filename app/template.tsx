"use client";

import { motion } from "framer-motion";

/** Smooth fade between routes (re-mounts on every navigation). */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] as const }}>
      {children}
    </motion.div>
  );
}
