import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "outline" | "ghost" | "light";
type Size = "sm" | "md" | "lg";

const base =
  "group/btn relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-semibold tracking-wide transition-all duration-500 ease-lux select-none disabled:cursor-not-allowed disabled:opacity-50 active:scale-[0.98]";

const variants: Record<Variant, string> = {
  primary:
    "bg-violet text-white shadow-[0_0_0_1px_rgb(196_181_253/0.35),0_18px_50px_-12px_rgb(139_92_246/0.65)] hover:bg-[#7c4def] hover:shadow-[0_0_0_1px_rgb(196_181_253/0.6),0_22px_60px_-10px_rgb(139_92_246/0.85)]",
  outline: "border border-lilac/30 text-white hover:border-lilac hover:bg-lilac/10",
  ghost: "text-fog hover:text-white hover:bg-white/5",
  light: "bg-white text-ink hover:bg-lilac",
};

const sizes: Record<Size, string> = {
  sm: "h-10 px-4 text-sm",
  md: "h-12 px-6 text-sm",
  lg: "h-14 px-8 text-base",
};

/** Sheen that sweeps across the button on hover. */
function Sheen() {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-all duration-700 ease-lux group-hover/btn:left-full group-hover/btn:opacity-100"
    />
  );
}

type Common = { variant?: Variant; size?: Size; children: ReactNode; className?: string };

export function Button({
  variant = "primary",
  size = "md",
  className,
  children,
  ...props
}: Common & Omit<ComponentProps<"button">, "children">) {
  return (
    <button className={cn(base, variants[variant], sizes[size], className)} {...props}>
      {variant === "primary" && <Sheen />}
      {children}
    </button>
  );
}

export function ButtonLink({
  variant = "primary",
  size = "md",
  className,
  children,
  href,
  external,
  ...props
}: Common & { href: string; external?: boolean } & Omit<ComponentProps<"a">, "href" | "children">) {
  const cls = cn(base, variants[variant], sizes[size], className);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...props}>
        {variant === "primary" && <Sheen />}
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...props}>
      {variant === "primary" && <Sheen />}
      {children}
    </Link>
  );
}
