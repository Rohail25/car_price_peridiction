import Link from "next/link";

import { cn } from "@/lib/cn";

export function Logo({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link
      href="/"
      className={cn(
        "group inline-flex items-center gap-3 rounded-sm text-ivory transition-opacity hover:opacity-90",
        className,
      )}
    >
      <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-full border border-champagne/35 bg-midnight/80 shadow-[0_0_0_4px_rgba(216,185,130,0.04)]">
        <svg
          viewBox="0 0 40 40"
          className="h-6 w-6"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M8 27a14 14 0 1 1 24 0"
            stroke="#D8B982"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M20 25.5 27 16"
            stroke="#F5F1E8"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <circle cx="20" cy="25.5" r="2.1" fill="#D8B982" />
          <path
            d="M9.5 31h21"
            stroke="#4F8A78"
            strokeWidth="1.2"
            strokeLinecap="round"
            opacity="0.9"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[1.05rem] font-semibold tracking-[0.18em]">
          QEEMAT
        </span>
        {!compact ? (
          <span className="mt-1.5 text-[0.5rem] font-bold uppercase tracking-[0.28em] text-mist">
            Auto intelligence
          </span>
        ) : null}
      </span>
    </Link>
  );
}
