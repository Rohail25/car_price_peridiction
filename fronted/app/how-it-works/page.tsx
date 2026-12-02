import type { Metadata } from "next";
import {
  ArrowRight,
  Braces,
  Check,
  ClipboardList,
  Cpu,
  Database,
  FileJson,
  Layers,
  ListChecks,
  ScanLine,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Wallet,
} from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "How it works",
  description:
    "Follow a used-car estimate from the form to FastAPI, the 66-feature DataFrame, CatBoost inference and the final PKR value.",
};

const steps = [
  {
    number: "01",
    icon: ClipboardList,
    title: "Enter vehicle details",
    body: "Year, mileage, engine capacity, manufacturer, brand, model, fuel, transmission, colour, body type, city, registration region and assembly.",
    detail: "13 inputs",
  },
  {
    number: "02",
    icon: SlidersHorizontal,
    title: "Select condition and equipment",
    body: "Five condition claims become binary flags. All 44 equipment indicators are selected as cards and encoded as has_* values.",
    detail: "5 + 44 signals",
  },
  {
    number: "03",
    icon: Cpu,
    title: "FastAPI validates and builds",
    body: "The backend re-checks every field, derives the fuel indicators, computes feature_count and assembles the row in metadata order.",
    detail: "1 × 66 DataFrame",
  },
  {
    number: "04",
    icon: Wallet,
    title: "CatBoost estimates in PKR",
    body: "The model predicts log1p(price). The API reverses it with np.expm1, clamps at zero and formats the result with thousands separators.",
    detail: "log1p → PKR",
  },
];

const inputs = [
  {
    icon: Braces,
    title: "4 numeric inputs",
    body: "modelDate, mileage_km, engine_cc and feature_count.",
    count: "4",
  },
  {
    icon: ShieldCheck,
    title: "5 condition signals",
    body: "No accident, original condition, first owner, new tyres and complete documents.",
    count: "5",
  },
  {
    icon: Sparkles,
    title: "3 fuel-derived signals",
    body: "is_electric, is_reev and is_hybrid are generated from fuelType by the backend.",
    count: "3",
  },
  {
    icon: Layers,
    title: "44 equipment indicators",
    body: "Comfort, safety, infotainment and exterior features, each encoded as 0 or 1.",
    count: "44",
  },
  {
    icon: Database,
    title: "10 categorical attributes",
    body: "Manufacturer, brand, model, fuel, transmission, colour, body, city, registration and assembly.",
    count: "10",
  },
];

const pipeline = [
  {
    icon: ClipboardList,
    label: "Form state",
    text: "React holds the vehicle profile and validates each step before moving on.",
  },
  {
    icon: FileJson,
    label: "JSON request",
    text: "POST /predict sends specifications, condition flags and all 44 equipment booleans.",
  },
  {
    icon: ListChecks,
    label: "Pydantic validation",
    text: "FastAPI rejects missing keys, wrong types, out-of-range values and unknown fields.",
  },
  {
    icon: ScanLine,
    label: "Feature builder",
    text: "The backend computes feature_count, derives fuel flags and orders columns from metadata.json.",
  },
  {
    icon: Cpu,
    label: "CatBoost inference",
    text: "The model returns a log-space prediction from the 66-feature row.",
  },
  {
    icon: Wallet,
    label: "PKR result",
    text: "np.expm1 converts the output back to rupees; the UI animates the final price.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="relative pb-8">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[30rem] bg-[radial-gradient(ellipse_at_top,rgba(18,60,67,0.45),transparent_65%)]" />

      <div className="shell relative pt-12 sm:pt-16">
        <div className="max-w-3xl">
          <p className="eyebrow">The method</p>
          <h1 className="mt-5 font-display text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.05em] text-ivory sm:text-[3.3rem]">
            A transparent path from{" "}
            <span className="font-serif italic font-normal text-champagne">
              specs to rupees.
            </span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-8 text-ivory/50 sm:text-base">
            Qeemat is a thin, deliberate layer around a trained CatBoost model.
            Here is exactly what happens between the form and the number you
            see.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.number} delay={index * 0.06}>
                <article className="h-full rounded-2xl border border-ivory/[0.08] bg-midnight/35 p-6">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[0.68rem] font-semibold tracking-[0.2em] text-champagne/60">
                      {step.number}
                    </span>
                    <Icon className="h-5 w-5 text-ivory/35" />
                  </div>
                  <h2 className="mt-6 text-[1rem] font-semibold text-ivory">
                    {step.title}
                  </h2>
                  <p className="mt-2.5 text-[0.8rem] leading-6 text-ivory/45">
                    {step.body}
                  </p>
                  <p className="mt-4 inline-flex rounded-full border border-ivory/10 bg-ivory/[0.03] px-2.5 py-1 text-[0.62rem] font-semibold uppercase tracking-[0.12em] text-mist">
                    {step.detail}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <section className="mt-20">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="eyebrow">The model input</p>
                <h2 className="mt-4 font-display text-2xl font-semibold tracking-[-0.03em] text-ivory sm:text-3xl">
                  66 features, one row
                </h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-ivory/45">
                The authoritative column order comes from{" "}
                <code className="rounded bg-ivory/[0.05] px-1.5 py-0.5 text-[0.78em] text-ivory/70">
                  metadata.json
                </code>
                . The backend does not keep a second copy.
              </p>
            </div>
          </Reveal>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {inputs.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.05}>
                  <div className="h-full rounded-2xl border border-ivory/[0.08] bg-midnight/30 p-5">
                    <div className="flex items-center justify-between">
                      <Icon className="h-4.5 w-4.5 text-champagne/70" />
                      <span className="font-display text-xl font-semibold text-ivory/70">
                        {item.count}
                      </span>
                    </div>
                    <h3 className="mt-5 text-[0.86rem] font-semibold text-ivory">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[0.74rem] leading-6 text-ivory/40">
                      {item.body}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </section>

        <section className="mt-20">
          <Reveal>
            <p className="eyebrow">The pipeline</p>
            <h2 className="mt-4 font-display text-2xl font-semibold tracking-[-0.03em] text-ivory sm:text-3xl">
              Six checkpoints before a price appears
            </h2>
          </Reveal>

          <div className="mt-8 overflow-hidden rounded-2xl border border-ivory/[0.08] bg-midnight/30">
            {pipeline.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="grid gap-4 border-b border-ivory/[0.06] p-5 last:border-0 sm:grid-cols-[2.5rem_10rem_1fr] sm:items-center sm:p-6"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-full border border-ivory/10 bg-ivory/[0.03] text-champagne/80">
                    <Icon className="h-4 w-4" />
                  </span>
                  <p className="text-[0.82rem] font-semibold text-ivory/85">
                    {item.label}
                  </p>
                  <p className="text-[0.78rem] leading-6 text-ivory/45">
                    {item.text}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-20 grid gap-4 md:grid-cols-3">
          {[
            {
              title: "Metadata is law",
              body: "Feature names and their order are read from metadata.json at startup and compared against the loaded model.",
            },
            {
              title: "Counts are verified",
              body: "feature_count is recalculated from the selected has_* flags. A mismatch is rejected with a 422 response.",
            },
            {
              title: "No mock predictions",
              body: "The browser never loads the .cbm file. Every estimate comes from the FastAPI service and the real model.",
            },
          ].map((item, index) => (
            <Reveal key={item.title} delay={index * 0.06}>
              <div className="h-full rounded-2xl border border-emerald/15 bg-emerald/[0.04] p-5">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-emerald/15 text-emerald">
                  <Check className="h-4 w-4" />
                </span>
                <h3 className="mt-4 text-[0.9rem] font-semibold text-ivory">
                  {item.title}
                </h3>
                <p className="mt-2 text-[0.76rem] leading-6 text-ivory/45">
                  {item.body}
                </p>
              </div>
            </Reveal>
          ))}
        </section>

        <Reveal className="mt-16">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-champagne/20 bg-champagne/[0.05] p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <h2 className="font-display text-xl font-semibold text-ivory">
                See it with your own car.
              </h2>
              <p className="mt-1.5 text-sm text-ivory/45">
                The form takes about two minutes. The estimate takes seconds.
              </p>
            </div>
            <ButtonLink href="/predict" size="lg" className="shrink-0">
              Predict Car Price
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
