"use client";

import {
  Check,
  CircleDot,
  FileCheck2,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";

import { cn } from "@/lib/cn";
import type { VehicleFormData } from "@/types/car";

const conditions = [
  {
    key: "kw_no_accident",
    label: "No accident history",
    description: "No structural or panel repair reported.",
    icon: ShieldCheck,
  },
  {
    key: "kw_original",
    label: "Original condition",
    description: "Unmodified paint, body and interior.",
    icon: Sparkles,
  },
  {
    key: "kw_first_owner",
    label: "First owner",
    description: "A single registered owner from new.",
    icon: User,
  },
  {
    key: "kw_new_tyres",
    label: "New tyres",
    description: "Tyres replaced recently with healthy tread.",
    icon: CircleDot,
  },
  {
    key: "kw_complete_documents",
    label: "Complete documents",
    description: "Registration, transfer and tax papers in order.",
    icon: FileCheck2,
  },
] as const;

export function VehicleCondition({
  data,
  onChange,
}: {
  data: VehicleFormData;
  onChange: <K extends keyof VehicleFormData>(
    key: K,
    value: VehicleFormData[K],
  ) => void;
}) {
  const selected = conditions.filter((condition) => data[condition.key]).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Step 02</p>
          <h2 className="mt-3 text-2xl font-semibold text-ivory sm:text-3xl">
            Condition &amp; provenance
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-7 text-ivory/50">
            Select the claims that apply to this vehicle. Each one is encoded
            as a separate binary signal for the model.
          </p>
        </div>
        <span className="rounded-full border border-ivory/10 bg-ivory/[0.03] px-3.5 py-1.5 text-[0.7rem] font-semibold text-ivory/60">
          {selected} of {conditions.length} selected
        </span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {conditions.map((condition) => {
          const active = data[condition.key];
          const Icon = condition.icon;

          return (
            <button
              key={condition.key}
              type="button"
              aria-pressed={active}
              onClick={() => onChange(condition.key, !active)}
              className={cn(
                "group relative flex items-start gap-4 rounded-2xl border p-5 text-left transition-all duration-300",
                active
                  ? "border-champagne/45 bg-champagne/[0.07] shadow-[0_18px_50px_-30px_rgba(216,185,130,0.7)]"
                  : "border-ivory/[0.08] bg-midnight/35 hover:border-ivory/20 hover:bg-midnight/55",
              )}
            >
              <span
                className={cn(
                  "grid h-11 w-11 shrink-0 place-items-center rounded-xl border transition-colors duration-300",
                  active
                    ? "border-champagne/40 bg-champagne/15 text-champagne"
                    : "border-ivory/10 bg-ivory/[0.03] text-ivory/45 group-hover:text-ivory/70",
                )}
              >
                <Icon className="h-5 w-5" />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-[0.92rem] font-semibold text-ivory">
                  {condition.label}
                </span>
                <span className="mt-1 block text-[0.78rem] leading-6 text-ivory/45">
                  {condition.description}
                </span>
              </span>

              <span
                className={cn(
                  "mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full border transition-all duration-300",
                  active
                    ? "border-champagne bg-champagne text-midnight"
                    : "border-ivory/20 text-transparent",
                )}
              >
                <Check className="h-3 w-3" strokeWidth={3} />
              </span>
            </button>
          );
        })}
      </div>

      <div className="rounded-xl border border-emerald/20 bg-emerald/[0.06] px-4 py-3.5">
        <p className="text-[0.75rem] leading-6 text-ivory/55">
          <span className="font-semibold text-emerald">A note on honesty:</span>{" "}
          These signals influence the estimate, but the model cannot verify
          them. Only select claims that are true for the vehicle you are
          valuing.
        </p>
      </div>
    </div>
  );
}
