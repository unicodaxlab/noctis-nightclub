import { forwardRef, type ComponentProps, type ReactNode } from "react";
import { CircleAlert } from "lucide-react";
import { cn } from "@/lib/utils";

const control =
  "w-full rounded-xl border border-line bg-white/[0.03] px-4 py-3.5 text-base text-white placeholder:text-mist/60 transition-colors duration-300 hover:border-lilac/30 focus:border-lilac focus:bg-white/[0.05] focus:outline-none aria-[invalid=true]:border-rose/70";

type FieldProps = { id: string; label: string; error?: string; hint?: string; children: ReactNode; className?: string };

export function Field({ id, label, error, hint, children, className }: FieldProps) {
  return (
    <div className={cn("flex flex-col gap-2", className)}>
      <label htmlFor={id} className="text-sm font-medium text-fog">
        {label}
      </label>
      {children}
      {error ? (
        <p id={`${id}-error`} role="alert" className="flex items-center gap-1.5 text-sm text-rose">
          <CircleAlert className="size-4 shrink-0" aria-hidden /> {error}
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} className="text-xs text-mist">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export const Input = forwardRef<HTMLInputElement, ComponentProps<"input"> & { invalid?: boolean }>(
  function Input({ className, invalid, ...props }, ref) {
    return <input ref={ref} aria-invalid={invalid || undefined} className={cn(control, className)} {...props} />;
  },
);

export const Select = forwardRef<HTMLSelectElement, ComponentProps<"select"> & { invalid?: boolean }>(
  function Select({ className, invalid, children, ...props }, ref) {
    return (
      <div className="relative">
        <select
          ref={ref}
          aria-invalid={invalid || undefined}
          className={cn(control, "appearance-none pr-10", className)}
          {...props}
        >
          {children}
        </select>
        <svg
          aria-hidden
          viewBox="0 0 20 20"
          className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-lilac"
        >
          <path d="M5 7.5l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      </div>
    );
  },
);

export const Textarea = forwardRef<HTMLTextAreaElement, ComponentProps<"textarea"> & { invalid?: boolean }>(
  function Textarea({ className, invalid, ...props }, ref) {
    return (
      <textarea
        ref={ref}
        aria-invalid={invalid || undefined}
        className={cn(control, "min-h-32 resize-y", className)}
        {...props}
      />
    );
  },
);

export const Checkbox = forwardRef<
  HTMLInputElement,
  ComponentProps<"input"> & { label: ReactNode; error?: string }
>(function Checkbox({ label, error, id, className, ...props }, ref) {
  return (
    <div className={className}>
      <label htmlFor={id} className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-fog">
        <input
          ref={ref}
          id={id}
          type="checkbox"
          aria-invalid={error ? true : undefined}
          className="peer mt-0.5 size-5 shrink-0 cursor-pointer appearance-none rounded-md border border-lilac/40 bg-white/[0.03] transition checked:border-violet checked:bg-violet checked:bg-[url('data:image/svg+xml;utf8,<svg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2020%2020%22><path%20d=%22M5%2010.5l3.2%203L15%206.5%22%20fill=%22none%22%20stroke=%22white%22%20stroke-width=%222.2%22/></svg>')] focus-visible:outline-2 focus-visible:outline-lilac"
          {...props}
        />
        <span>{label}</span>
      </label>
      {error && (
        <p role="alert" className="mt-1.5 flex items-center gap-1.5 pl-8 text-sm text-rose">
          <CircleAlert className="size-4 shrink-0" aria-hidden /> {error}
        </p>
      )}
    </div>
  );
});
