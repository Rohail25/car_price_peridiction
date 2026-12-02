import {
  ArrowUpRight,
  BrainCircuit,
  Check,
  Layers,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import Image from "next/image";

import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

const pillars = [
  {
    icon: BrainCircuit,
    title: "Machine-learning estimation",
    description:
      "A CatBoost regression model turns 66 structured inputs into a price estimate, then reverses the log1p target transformation back into rupees.",
  },
  {
    icon: Layers,
    title: "Detailed specifications",
    description:
      "Year, mileage, engine capacity, make, model, fuel, transmission, colour, body type, city, registration and assembly all contribute.",
  },
  {
    icon: SlidersHorizontal,
    title: "Equipment-aware",
    description:
      "All 44 equipment indicators are sent as binary values, so a car with climate control and a 360° camera is valued differently from a bare model.",
  },
  {
    icon: Sparkles,
    title: "An interface built for clarity",
    description:
      "Four guided steps, searchable selectors, a live feature count and a review screen keep a complex model approachable.",
  },
];

export function WhyPlatform() {
  return (
    <section className="relative overflow-hidden py-20 sm:py-24 lg:py-28">
      <div className="pointer-events-none absolute left-1/2 top-1/3 h-[28rem] w-[38rem] -translate-x-1/2 rounded-full bg-petrol/20 blur-[130px]" />

      <div className="shell relative">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-xl">
            <p className="eyebrow">Why this platform</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-[1.08] tracking-[-0.04em] text-ivory sm:text-4xl">
              Built around the details that{" "}
              <span className="font-serif italic font-normal text-champagne">
                move the market.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="max-w-md">
            <p className="text-sm leading-7 text-ivory/50">
              A used car is more than its year and mileage. This platform treats
              equipment and condition as first-class signals, not footnotes.
            </p>
          </Reveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <Reveal key={pillar.title} delay={0.07 * index}>
                <article className="group relative h-full overflow-hidden rounded-2xl border border-ivory/[0.08] bg-midnight/35 p-6 transition-all duration-500 hover:border-emerald/30 hover:bg-midnight/50 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid h-11 w-11 place-items-center rounded-xl border border-champagne/20 bg-champagne/[0.06] text-champagne">
                      <Icon className="h-5 w-5" />
                    </span>
                    <span className="font-display text-[0.65rem] font-semibold tracking-[0.2em] text-ivory/20">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-6 text-[1.05rem] font-semibold text-ivory">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-[0.82rem] leading-6 text-ivory/45">
                    {pillar.description}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.12} className="mt-6">
          <div className="relative overflow-hidden rounded-3xl border border-ivory/[0.08] bg-midnight">
            <div className="grid lg:grid-cols-[1.05fr_0.95fr]">
              <div className="relative min-h-[20rem] overflow-hidden lg:min-h-full">
                <Image
                  src="/insight-car.jpg"
                  alt="A performance sedan photographed on an open road"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center opacity-70 saturate-[0.55]"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-midnight/30 via-midnight/55 to-midnight" />
                <div className="absolute inset-0 bg-petrol/25 mix-blend-multiply" />

                <div className="absolute left-5 top-5 rounded-full border border-ivory/15 bg-ink/60 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-ivory/70 backdrop-blur-md">
                  Inside the model
                </div>

                <div className="absolute bottom-5 left-5 right-5 grid grid-cols-2 gap-2">
                  {[
                    { label: "Listing records", value: "55k+" },
                    { label: "Categorical fields", value: "10" },
                    { label: "Equipment signals", value: "44" },
                    { label: "Output", value: "PKR" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-ivory/10 bg-ink/60 px-3 py-2.5 backdrop-blur-md"
                    >
                      <p className="font-display text-lg font-semibold text-ivory">
                        {item.value}
                      </p>
                      <p className="mt-0.5 text-[0.58rem] uppercase tracking-[0.14em] text-mist">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col justify-center p-7 sm:p-10">
                <p className="eyebrow">One profile, 66 signals</p>
                <h3 className="mt-4 font-display text-2xl font-semibold leading-[1.12] tracking-[-0.03em] text-ivory sm:text-3xl">
                  Every estimate is a conversation between{" "}
                  <span className="text-champagne">your inputs.</span>
                </h3>
                <p className="mt-4 text-sm leading-7 text-ivory/50">
                  The backend assembles the model input in the exact order
                  declared by <code className="text-ivory/70">metadata.json</code>,
                  validates every binary and categorical value, and refuses
                  mismatched feature counts.
                </p>

                <ul className="mt-6 space-y-3">
                  {[
                    "Metadata-driven feature order — no duplicate lists",
                    "Feature count derived from selected equipment",
                    "log1p reversed with np.expm1 before display",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-[0.8rem] leading-6 text-ivory/55"
                    >
                      <span className="mt-1 grid h-4 w-4 shrink-0 place-items-center rounded-full bg-emerald/15 text-emerald">
                        <Check className="h-2.5 w-2.5" strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-8">
                  <ButtonLink href="/predict" variant="secondary" size="md">
                    Open the valuation desk
                    <ArrowUpRight className="h-4 w-4" />
                  </ButtonLink>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
