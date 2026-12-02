"use client";

import { Car, Cpu, Gauge, Loader2 } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

export function PredictionLoading() {
  const reducedMotion = useReducedMotion();

  return (
    <div
      className="surface relative overflow-hidden rounded-3xl px-6 py-14 text-center sm:px-10"
      role="status"
      aria-live="polite"
    >
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-emerald/15 blur-[90px]" />

      <div className="relative mx-auto flex max-w-md flex-col items-center">
        <div className="relative mb-7 grid h-24 w-24 place-items-center rounded-full border border-champagne/25 bg-midnight/70">
          {!reducedMotion ? (
            <>
              <motion.span
                className="absolute inset-0 rounded-full border border-champagne/30"
                animate={{ scale: [1, 1.18, 1], opacity: [0.6, 0, 0.6] }}
                transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
              />
              <motion.span
                className="absolute inset-3 rounded-full border border-emerald/30"
                animate={{ scale: [1, 1.12, 1], opacity: [0.5, 0, 0.5] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.4,
                }}
              />
            </>
          ) : null}
          <Car className="h-9 w-9 text-champagne" />
          {!reducedMotion ? (
            <span className="animate-scan absolute inset-x-4 top-1/2 h-px bg-gradient-to-r from-transparent via-champagne to-transparent" />
          ) : null}
        </div>

        <p className="eyebrow justify-center before:hidden">Working</p>
        <h2 className="mt-3 font-display text-2xl font-semibold text-ivory sm:text-3xl">
          Reading your vehicle
        </h2>
        <p className="mt-3 text-sm leading-7 text-ivory/50">
          The CatBoost model is processing your specifications, condition and
          equipment profile. This usually takes a few seconds.
        </p>

        <div className="mt-8 w-full space-y-2.5 text-left">
          {[
            { icon: Cpu, label: "Building the 66-feature profile" },
            { icon: Gauge, label: "Comparing against market patterns" },
            { icon: Car, label: "Converting log-price to PKR" },
          ].map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={reducedMotion ? false : { opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.18 * index + 0.15 }}
                className="flex items-center gap-3 rounded-xl border border-ivory/[0.07] bg-midnight/45 px-3.5 py-2.5"
              >
                <Icon className="h-3.5 w-3.5 text-emerald" />
                <span className="flex-1 text-[0.76rem] text-ivory/60">
                  {item.label}
                </span>
                <Loader2 className="h-3.5 w-3.5 animate-spin text-champagne/60" />
              </motion.div>
            );
          })}
        </div>

        <div className="mt-7 h-1 w-full overflow-hidden rounded-full bg-ivory/[0.06]">
          <div className="animate-shimmer h-full w-full rounded-full bg-gradient-to-r from-transparent via-champagne/70 to-transparent" />
        </div>
        <p className="mt-4 text-[0.66rem] uppercase tracking-[0.2em] text-mist">
          Please keep this page open
        </p>
      </div>
    </div>
  );
}
