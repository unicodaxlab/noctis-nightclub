import { Info } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Clear, honest label for frontend-only demonstrations. */
export function DemoNotice({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      role="note"
      className={cn(
        "flex items-start gap-3 rounded-2xl border border-lilac/20 bg-lilac/[0.06] px-4 py-3 text-sm leading-relaxed text-fog",
        className,
      )}
    >
      <Info className="mt-0.5 size-4 shrink-0 text-lilac" aria-hidden />
      <div>{children}</div>
    </div>
  );
}

export function SampleBadge({ children = "Sample data", className }: { children?: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-medium text-mist",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-lilac" aria-hidden />
      {children}
    </span>
  );
}
