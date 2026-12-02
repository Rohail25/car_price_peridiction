import { ArrowRight, Check, Clock, ShieldCheck, Sparkles } from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export function FinalCTA() {
  return (
    <section className="relative pb-4 pt-8 sm:pt-12">
      <div className="shell">
        <Reveal>
          <div className="grain relative overflow-hidden rounded-3xl border border-champagne/20 bg-gradient-to-br from-petrol/70 via-midnight to-ink px-6 py-12 text-center sm:px-12 sm:py-16">
            <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
            <div className="pointer-events-none absolute -left-20 -top-24 h-64 w-64 rounded-full bg-champagne/10 blur-[80px]" />
            <div className="pointer-events-none absolute -bottom-24 -right-20 h-64 w-64 rounded-full bg-emerald/15 blur-[80px]" />

            <div className="relative mx-auto max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-champagne/25 bg-champagne/[0.07] px-3 py-1.5 text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-champagne">
                <Sparkles className="h-3 w-3" />
                Ready when you are
              </span>

              <h2 className="mt-6 font-display text-3xl font-semibold leading-[1.06] tracking-[-0.04em] text-ivory sm:text-[2.6rem]">
                Ready to put a number{" "}
                <span className="font-serif italic font-normal text-champagne">
                  on it?
                </span>
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-sm leading-7 text-ivory/50">
                Describe your car once. Get a clear, equipment-aware estimate
                in Pakistani Rupees — no account and no sales call.
              </p>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <ButtonLink href="/predict" size="lg" className="w-full sm:w-auto">
                  Predict Car Price
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </ButtonLink>
                <ButtonLink
                  href="/how-it-works"
                  variant="outline"
                  size="lg"
                  className="w-full sm:w-auto"
                >
                  See the method
                </ButtonLink>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[0.66rem] text-ivory/40">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3 w-3 text-emerald" />
                  About 2 minutes
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3 w-3 text-emerald" />
                  No data stored
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Check className="h-3 w-3 text-emerald" />
                  Real model inference
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
