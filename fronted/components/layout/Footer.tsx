import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Logo } from "@/components/brand/Logo";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/predict", label: "Predict Price" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/about", label: "About" },
];

export function Footer() {
  return (
    <footer className="no-print relative mt-24 overflow-hidden border-t border-ivory/8 bg-void">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-petrol/25 blur-[110px]" />

      <div className="shell relative py-14 md:py-18">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr] lg:gap-16">
          <div className="max-w-sm">
            <Logo />
            <p className="mt-6 text-sm leading-7 text-ivory/55">
              A machine-learning valuation desk for Pakistan&apos;s used-car
              market. Describe your vehicle, its condition and equipment, and
              get a data-driven estimate in Pakistani Rupees.
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald/25 bg-emerald/10 px-3 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-[#6aa896]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
              CatBoost model · 66 features
            </p>
          </div>

          <div>
            <h3 className="text-[0.66rem] font-bold uppercase tracking-[0.22em] text-mist">
              Navigate
            </h3>
            <ul className="mt-5 space-y-3.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group inline-flex items-center gap-1.5 text-sm text-ivory/60 transition-colors hover:text-champagne"
                  >
                    {link.label}
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-all group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-[0.66rem] font-bold uppercase tracking-[0.22em] text-mist">
              The engine
            </h3>
            <dl className="mt-5 space-y-3.5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <dt className="text-ivory/50">Model</dt>
                <dd className="font-medium text-ivory/85">CatBoost</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-ivory/50">Features</dt>
                <dd className="font-medium text-ivory/85">66</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-ivory/50">Equipment signals</dt>
                <dd className="font-medium text-ivory/85">44</dd>
              </div>
              <div className="flex items-center justify-between gap-4">
                <dt className="text-ivory/50">Target</dt>
                <dd className="font-medium text-ivory/85">PKR</dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-ivory/8 bg-midnight/40 p-5 md:p-6">
          <p className="text-xs leading-6 text-ivory/60">
            <span className="font-semibold text-ivory/70">Disclaimer:</span>{" "}
            Predicted prices are machine-learning estimates generated from
            listing data. They are not offers, appraisals, guarantees or
            professional valuations. Actual market prices and transaction
            values may differ based on inspection, documents, demand, location
            and negotiation.
          </p>
        </div>

        <div className="mt-8 flex flex-col gap-3 border-t border-ivory/8 pt-6 text-[0.7rem] text-ivory/55 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Qeemat. All rights reserved.</p>
          <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>Next.js</span>
            <span className="h-1 w-1 rounded-full bg-ivory/20" />
            <span>FastAPI</span>
            <span className="h-1 w-1 rounded-full bg-ivory/20" />
            <span>CatBoost</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
