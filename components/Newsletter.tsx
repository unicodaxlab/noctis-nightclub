"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CircleCheck, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { useToast } from "./Toast";
import { Checkbox } from "./ui/Field";
import { appendStorage, STORAGE_KEYS } from "@/lib/storage";
import { newsletterSchema, type NewsletterValues } from "@/lib/validation";
import { cn } from "@/lib/utils";

export function Newsletter({ className, compact = false }: { className?: string; compact?: boolean }) {
  const toast = useToast();
  const [done, setDone] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<NewsletterValues>({ resolver: zodResolver(newsletterSchema) });

  const onSubmit = async (values: NewsletterValues) => {
    await new Promise((r) => setTimeout(r, 700)); // simulated network delay
    appendStorage(STORAGE_KEYS.newsletter, values);
    setDone(values.email);
    reset();
    toast({ kind: "success", title: "You're on the list", description: "Demo only — saved in this browser." });
  };

  const onInvalid = () => toast({ kind: "error", title: "Check the form", description: "A field needs attention." });

  const id = compact ? "nl-compact" : "nl";

  return (
    <div className={className}>
      <AnimatePresence mode="wait">
        {done ? (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3 rounded-2xl border border-lilac/25 bg-lilac/[0.06] p-5"
          >
            <CircleCheck className="mt-0.5 size-5 shrink-0 text-lilac" aria-hidden />
            <div>
              <p className="font-semibold">Welcome to the inner circle.</p>
              <p className="mt-1 text-sm text-mist">
                <span className="text-fog">{done}</span> has been saved in this browser only. This is a frontend
                demonstration — connect an email platform to send real newsletters.
              </p>
              <button onClick={() => setDone(null)} className="mt-3 text-sm text-lilac underline underline-offset-4">
                Add another email
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={handleSubmit(onSubmit, onInvalid)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <label htmlFor={`${id}-email`} className="sr-only">
              Email address
            </label>
            <div
              className={cn(
                "flex items-center gap-2 rounded-full border bg-white/[0.04] p-1.5 pl-5 transition focus-within:border-lilac",
                errors.email ? "border-rose/70" : "border-line",
              )}
            >
              <input
                id={`${id}-email`}
                type="email"
                autoComplete="email"
                inputMode="email"
                placeholder="you@email.com"
                aria-invalid={errors.email ? true : undefined}
                aria-describedby={errors.email ? `${id}-email-error` : undefined}
                className="min-w-0 flex-1 bg-transparent py-2.5 text-base placeholder:text-mist/60 focus:outline-none"
                {...register("email")}
              />
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-violet px-5 text-sm font-semibold transition hover:bg-[#7c4def] disabled:opacity-60"
              >
                {isSubmitting ? (
                  <LoaderCircle className="size-4 animate-spin" aria-hidden />
                ) : (
                  <ArrowRight className="size-4" aria-hidden />
                )}
                <span className={compact ? "sr-only" : ""}>{isSubmitting ? "Joining…" : "Join"}</span>
              </button>
            </div>
            {errors.email && (
              <p id={`${id}-email-error`} role="alert" className="mt-2 pl-5 text-sm text-rose">
                {errors.email.message}
              </p>
            )}
            <Checkbox
              id={`${id}-consent`}
              className="mt-4"
              error={errors.consent?.message}
              label={
                <>
                  Yes, email me events, presales and offers. Unsubscribe any time. See our{" "}
                  <Link href="/privacy" className="text-lilac underline underline-offset-4">
                    Privacy Policy
                  </Link>
                  .
                </>
              }
              {...register("consent")}
            />
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
