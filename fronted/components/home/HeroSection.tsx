"use client";

import { motion, useReducedMotion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import Image from "next/image";

import { ButtonLink } from "@/components/ui/Button";

const stats = [
  { value: "66", label: "model features" },
  { value: "44", label: "equipment signals" },
  { value: "10", label: "categorical attributes" },
];

export function HeroSection() {
  const reducedMotion = useReducedMotion();

  const fadeUp = (delay: number) =>
    reducedMotion
      ? {}
      : {
          initial: { opacity: 0, y: 26 },
          animate: { opacity: 1, y: 0 },
          transition: {
            duration: 0.8,
            delay,
            ease: [0.22, 1, 0.36, 1] as const,
          },
        };

  return (
    <section className="grain relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-50" />
      <div className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full bg-petrol/40 blur-[130px]" />
      <div className="pointer-events-none absolute -right-32 top-32 h-[26rem] w-[26rem] rounded-full bg-champagne/[0.07] blur-[120px]" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-ink to-transparent" />

      <div className="shell relative grid items-center gap-14 pb-20 pt-12 sm:pt-16 lg:grid-cols-[1.04fr_0.96fr] lg:gap-10 lg:pb-28 lg:pt-20">
        <div className="relative z-10 max-w-2xl">
          <motion.p className="eyebrow" {...fadeUp(0.05)}>
            Pakistan&apos;s used-car intelligence desk
          </motion.p>

          <motion.h1
            className="mt-6 font-display text-[2.55rem] font-semibold leading-[1.02] tracking-[-0.05em] text-ivory sm:text-[3.4rem] lg:text-[4.15rem]"
            {...fadeUp(0.12)}
          >
            Know your car&apos;s{" "}
            <span className="font-serif italic font-normal text-gradient-champagne">
              real market worth.
            </span>
          </motion.h1>

          <motion.p
            className="mt-6 max-w-xl text-[0.98rem] leading-8 text-ivory/55 sm:text-[1.05rem]"
            {...fadeUp(0.2)}
          >
            Get an intelligent estimated market price for your used car using
            vehicle specifications, condition, and equipment details — built
            on real Pakistani listing data.
          </motion.p>

          <motion.div
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
            {...fadeUp(0.28)}
          >
            <ButtonLink href="/predict" size="lg" className="w-full sm:w-auto">
              Predict Car Price
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </ButtonLink>
            <ButtonLink
              href="/how-it-works"
              variant="outline"
              size="lg"
              className="w-full sm:w-auto"
            >
              How It Works
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </ButtonLink>
          </motion.div>

          <motion.dl
            className="mt-10 grid max-w-lg grid-cols-3 gap-3 border-t border-ivory/[0.08] pt-6"
            {...fadeUp(0.36)}
          >
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-2xl font-semibold text-ivory">
                  {stat.value}
                </dt>
                <dd className="mt-1 text-[0.66rem] uppercase leading-4 tracking-[0.14em] text-mist">
                  {stat.label}
                </dd>
              </div>
            ))}
          </motion.dl>

          <motion.p
            className="mt-7 flex items-center gap-2 text-[0.7rem] text-mist"
            {...fadeUp(0.42)}
          >
            <ShieldCheck className="h-3.5 w-3.5 text-emerald" />
            No sign-up. No data stored. One clear estimate.
          </motion.p>
        </div>

        <motion.div
          className="relative"
          initial={reducedMotion ? false : { opacity: 0, scale: 0.96, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="pointer-events-none absolute -inset-6 rounded-[2.5rem] border border-ivory/[0.04]" />
          <div className="pointer-events-none absolute -inset-12 hidden rounded-[3rem] border border-ivory/[0.03] sm:block" />

          <div className="relative overflow-hidden rounded-[1.75rem] border border-ivory/10 bg-midnight shadow-[0_40px_120px_-40px_rgba(0,0,0,0.95)]">
            <div className="relative aspect-[4/3.15] w-full sm:aspect-[4/3.4]">
              <Image
                src="/hero-car.jpg"
                alt="A dark executive sedan on a road at dusk, lit by warm rim light"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 46vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/25 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-midnight/45 via-transparent to-petrol/20 mix-blend-multiply" />
            </div>

            <div className="absolute left-4 top-4 flex items-center gap-2 rounded-full border border-ivory/15 bg-ink/60 px-3 py-1.5 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
              <span className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ivory/70">
                Market intelligence
              </span>
            </div>

            <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-ivory/12 bg-ink/75 p-4 backdrop-blur-xl sm:inset-x-5 sm:bottom-5 sm:p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[0.6rem] font-semibold uppercase tracking-[0.2em] text-champagne/80">
                    Illustrative estimate
                  </p>
                  <p className="mt-1.5 font-display text-[1.45rem] font-semibold tracking-[-0.03em] text-ivory sm:text-[1.7rem]">
                    PKR 3,850,000
                  </p>
                </div>
                <span className="grid h-8 w-8 place-items-center rounded-full border border-emerald/30 bg-emerald/10 text-emerald">
                  <TrendingUp className="h-3.5 w-3.5" />
                </span>
              </div>

              <div className="mt-3 flex flex-wrap gap-1.5">
                {["2022 Corolla", "Petrol", "Automatic", "14 features"].map(
                  (chip) => (
                    <span
                      key={chip}
                      className="rounded-md border border-ivory/10 bg-ivory/[0.04] px-2 py-1 text-[0.62rem] text-ivory/55"
                    >
                      {chip}
                    </span>
                  ),
                )}
              </div>

              <div className="mt-3 flex items-center gap-1.5 border-t border-ivory/[0.08] pt-2.5 text-[0.6rem] text-mist">
                <Check className="h-3 w-3 text-emerald" />
                Sample output — your result depends on your inputs.
              </div>
            </div>
          </div>

          <div className="animate-float-slow absolute -right-2 -top-5 hidden rounded-2xl border border-champagne/25 bg-champagne/[0.08] px-4 py-3 backdrop-blur-md sm:block">
            <div className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-champagne" />
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-champagne">
                CatBoost model
              </p>
            </div>
            <p className="mt-1 text-[0.6rem] text-ivory/45">
              trained on real listings
            </p>
          </div>
        </motion.div>
      </div>

      <div className="relative border-y border-ivory/[0.06] bg-void/60">
        <div className="shell flex items-center gap-6 overflow-hidden py-4">
          <span className="shrink-0 text-[0.58rem] font-bold uppercase tracking-[0.22em] text-mist">
            Calibrated across
          </span>
          <div className="relative flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_8%,black_92%,transparent)]">
            <div className="animate-marquee flex w-max items-center gap-8">
              {[
                "Toyota",
                "Suzuki",
                "Honda",
                "Daihatsu",
                "Hyundai",
                "KIA",
                "Nissan",
                "MG",
                "Changan",
                "Haval",
                "Toyota",
                "Suzuki",
                "Honda",
                "Daihatsu",
                "Hyundai",
                "KIA",
                "Nissan",
                "MG",
                "Changan",
                "Haval",
              ].map((brand, index) => (
                <span
                  key={`${brand}-${index}`}
                  className="whitespace-nowrap font-display text-[0.8rem] font-medium tracking-[0.08em] text-ivory/30"
                >
                  {brand}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
