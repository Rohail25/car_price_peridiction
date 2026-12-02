import type { Metadata } from "next";
import {
  ArrowRight,
  BarChart3,
  Check,
  Cpu,
  Database,
  Globe2,
  LockKeyhole,
  Server,
  Sparkles,
  X,
} from "lucide-react";

import { ButtonLink } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Qeemat is a used-car valuation desk built around a CatBoost model, 66 structured features and Pakistan's listing data.",
};

const stack = [
  {
    icon: Globe2,
    title: "Next.js 16",
    body: "App Router, React 19, Tailwind CSS v4 and Motion for the interface.",
  },
  {
    icon: Server,
    title: "FastAPI",
    body: "Typed request validation, CORS, health checks and a single model load at startup.",
  },
  {
    icon: Cpu,
    title: "CatBoost",
    body: "Gradient-boosted regression with native categorical handling and a log1p target.",
  },
  {
    icon: Database,
    title: "Listing data",
    body: "Trained on more than 55,000 Pakistani used-car listing records.",
  },
];

const principles = [
  {
    title: "Show the inputs",
    body: "Every number in the estimate traces back to a named feature. Nothing is invented to look more confident.",
  },
  {
    title: "Respect the limits",
    body: "A model is not an inspection. The interface states clearly that estimates can differ from real transactions.",
  },
  {
    title: "Keep it private",
    body: "The form sends data to the local API for inference. The interface does not store your vehicle profile.",
  },
  {
    title: "Prefer clarity",
    body: "Four steps, searchable selectors and a review screen instead of a wall of fields.",
  },
];

export default function AboutPage() {
  return (
    <div className="relative pb-10">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(ellipse_at_top,rgba(216,185,130,0.08),transparent_65%)]" />

      <div className="shell relative pt-12 sm:pt-16">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <p className="eyebrow">About Qeemat</p>
            <h1 className="mt-5 font-display text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.05em] text-ivory sm:text-[3.3rem]">
              A valuation desk for the cars{" "}
              <span className="font-serif italic font-normal text-champagne">
                Pakistan actually drives.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-8 text-ivory/50 sm:text-base">
              Qeemat — Urdu for “price” — is a focused tool for one question:
              what might this used car be worth today? It combines a trained
              CatBoost model with a deliberately simple interface, so the
              details that matter can be entered without a spreadsheet.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ButtonLink href="/predict" size="md">
                Try an estimate
                <ArrowRight className="h-4 w-4" />
              </ButtonLink>
              <ButtonLink href="/how-it-works" variant="outline" size="md">
                Read the method
              </ButtonLink>
            </div>
          </div>

          <Reveal delay={0.1}>
            <div className="relative overflow-hidden rounded-3xl border border-ivory/[0.08] bg-gradient-to-br from-petrol/60 via-midnight to-ink p-7 sm:p-9">
              <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
              <div className="relative">
                <span className="grid h-12 w-12 place-items-center rounded-2xl border border-champagne/25 bg-champagne/[0.07] text-champagne">
                  <BarChart3 className="h-5 w-5" />
                </span>
                <p className="mt-6 font-display text-[2.6rem] font-semibold leading-none tracking-[-0.04em] text-ivory">
                  55,000+
                </p>
                <p className="mt-2 text-[0.72rem] uppercase tracking-[0.18em] text-mist">
                  listing records behind the model
                </p>

                <div className="mt-7 grid grid-cols-2 gap-2">
                  {[
                    ["66", "features"],
                    ["44", "equipment signals"],
                    ["10", "categorical fields"],
                    ["PKR", "output currency"],
                  ].map(([value, label]) => (
                    <div
                      key={label}
                      className="rounded-xl border border-ivory/10 bg-ink/40 px-3 py-2.5"
                    >
                      <p className="font-display text-lg font-semibold text-ivory">
                        {value}
                      </p>
                      <p className="mt-0.5 text-[0.58rem] uppercase tracking-[0.14em] text-mist">
                        {label}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-6 flex items-start gap-2 text-[0.68rem] leading-5 text-ivory/40">
                  <Sparkles className="mt-0.5 h-3 w-3 shrink-0 text-champagne/60" />
                  Listing counts describe the training data, not a guarantee of
                  current market coverage.
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <section className="mt-20">
          <Reveal>
            <p className="eyebrow">Under the hood</p>
            <h2 className="mt-4 font-display text-2xl font-semibold tracking-[-0.03em] text-ivory sm:text-3xl">
              Four pieces, working together
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {stack.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 0.06}>
                  <div className="h-full rounded-2xl border border-ivory/[0.08] bg-midnight/35 p-5">
                    <Icon className="h-5 w-5 text-champagne/70" />
                    <h3 className="mt-5 text-[0.9rem] font-semibold text-ivory">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-[0.76rem] leading-6 text-ivory/45">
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
            <p className="eyebrow">Principles</p>
            <h2 className="mt-4 font-display text-2xl font-semibold tracking-[-0.03em] text-ivory sm:text-3xl">
              What we optimise for
            </h2>
          </Reveal>
          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {principles.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.05}>
                <div className="flex h-full gap-4 rounded-2xl border border-ivory/[0.08] bg-midnight/30 p-5">
                  <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-emerald/12 text-emerald">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <h3 className="text-[0.9rem] font-semibold text-ivory">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-[0.78rem] leading-6 text-ivory/45">
                      {item.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mt-20 grid gap-4 md:grid-cols-2">
          <div className="rounded-2xl border border-emerald/20 bg-emerald/[0.05] p-6">
            <div className="flex items-center gap-2">
              <Check className="h-4 w-4 text-emerald" />
              <h2 className="text-[0.9rem] font-semibold text-ivory">
                What this is
              </h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-[0.78rem] leading-6 text-ivory/50">
              <li>A data-driven estimate based on the inputs you provide.</li>
              <li>A transparent view of the exact model features used.</li>
              <li>A fast starting point for research before inspection.</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-ivory/[0.08] bg-midnight/30 p-6">
            <div className="flex items-center gap-2">
              <X className="h-4 w-4 text-ivory/40" />
              <h2 className="text-[0.9rem] font-semibold text-ivory">
                What this is not
              </h2>
            </div>
            <ul className="mt-4 space-y-2.5 text-[0.78rem] leading-6 text-ivory/45">
              <li>Not a professional appraisal or a binding offer.</li>
              <li>Not a substitute for a physical inspection or documents check.</li>
              <li>Not a guarantee of the price a buyer will pay.</li>
            </ul>
          </div>
        </section>

        <Reveal className="mt-16">
          <div className="flex flex-col items-start justify-between gap-5 rounded-2xl border border-ivory/[0.08] bg-midnight/40 p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-full border border-emerald/25 bg-emerald/10 text-emerald">
                <LockKeyhole className="h-4 w-4" />
              </span>
              <div>
                <h2 className="font-display text-lg font-semibold text-ivory">
                  Your vehicle profile stays yours.
                </h2>
                <p className="mt-1.5 max-w-lg text-[0.78rem] leading-6 text-ivory/45">
                  The interface does not create accounts or persist your form
                  data. Each estimate is a single request to the prediction API.
                </p>
              </div>
            </div>
            <ButtonLink href="/predict" size="md" className="shrink-0">
              Get an estimate
              <ArrowRight className="h-4 w-4" />
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
