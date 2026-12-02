import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/cn";

type Variant = "primary" | "secondary" | "ghost" | "outline" | "danger";
type Size = "sm" | "md" | "lg";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-[-0.01em] transition-all duration-300 disabled:cursor-not-allowed disabled:opacity-55 focus-visible:outline-offset-4";

const variants: Record<Variant, string> = {
  primary:
    "bg-champagne text-midnight shadow-[0_14px_36px_-16px_rgba(216,185,130,0.85)] hover:bg-champagne-soft hover:shadow-[0_18px_44px_-16px_rgba(216,185,130,0.95)] active:translate-y-px",
  secondary:
    "bg-petrol text-ivory border border-ivory/10 hover:bg-petrol-2 hover:border-champagne/30 active:translate-y-px",
  ghost:
    "text-ivory/75 hover:text-ivory hover:bg-ivory/5 active:translate-y-px",
  outline:
    "border border-ivory/15 text-ivory hover:border-champagne/45 hover:bg-ivory/[0.04] active:translate-y-px",
  danger:
    "border border-red-400/25 bg-red-500/10 text-red-200 hover:bg-red-500/20",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-4 text-[0.8rem]",
  md: "h-11 px-5 text-[0.86rem]",
  lg: "h-[3.25rem] px-7 text-[0.92rem]",
};

export function buttonClass({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: Variant;
  size?: Size;
  className?: string;
} = {}): string {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: Variant;
  size?: Size;
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClass({ variant, size, className })}
      {...props}
    />
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  ariaLabel,
}: {
  href: string;
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  return (
    <Link
      href={href}
      aria-label={ariaLabel}
      className={buttonClass({ variant, size, className })}
    >
      {children}
    </Link>
  );
}
