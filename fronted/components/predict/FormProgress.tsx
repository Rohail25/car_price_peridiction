"use client";

import { Check } from "lucide-react";
import { motion } from "motion/react";

import { cn } from "@/lib/cn";
import { STEP_LABELS } from "@/lib/form";
import type { FormStep } from "@/types/car";

export function FormProgress({
  current,
  maxVisited,
  onStepClick,
}: {
  current: FormStep;
  maxVisited: FormStep;
  onStepClick: (step: FormStep) => void;
}) {
  return (
    <div className="surface-soft rounded-2xl p-4 sm:p-5">
      <div className="grid grid-cols-4 gap-1.5 sm:gap-3">
        {STEP_LABELS.map((item) => {
          const step = item.step as FormStep;
          const complete = step < current || (step < maxVisited && step !== current);
          const active = step === current;
          const clickable = step <= maxVisited && step !== current;

          return (
            <button
              key={item.step}
              type="button"
              disabled={!clickable}
              onClick={() => clickable && onStepClick(step)}
              aria-current={active ? "step" : undefined}
              className={cn(
                "group flex min-w-0 flex-col items-start gap-2 rounded-xl px-2 py-2 text-left transition-colors sm:flex-row sm:items-center sm:gap-3 sm:px-3",
                clickable ? "cursor-pointer hover:bg-ivory/[0.04]" : "cursor-default",
              )}
            >
              <span
                className={cn(
                  "grid h-8 w-8 shrink-0 place-items-center rounded-full border text-[0.7rem] font-bold transition-all duration-300",
                  active
                    ? "border-champagne bg-champagne text-midnight"
                    : complete
                      ? "border-emerald/40 bg-emerald/15 text-emerald"
                      : "border-ivory/12 bg-ivory/[0.02] text-ivory/40",
                )}
              >
                {complete && !active ? (
                  <Check className="h-3.5 w-3.5" />
                ) : (
                  String(item.step).padStart(2, "0")
                )}
              </span>
              <span className="min-w-0">
                <span
                  className={cn(
                    "block truncate text-[0.72rem] font-semibold transition-colors sm:text-[0.8rem]",
                    active
                      ? "text-ivory"
                      : complete
                        ? "text-ivory/75"
                        : "text-ivory/40",
                  )}
                >
                  {item.label}
                </span>
                <span className="hidden truncate text-[0.64rem] text-mist/70 sm:block">
                  {item.detail}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-3 h-1 overflow-hidden rounded-full bg-ivory/[0.06]">
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-emerald via-champagne to-champagne-soft"
          initial={false}
          animate={{ width: `${(current / 4) * 100}%` }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </div>
  );
}
