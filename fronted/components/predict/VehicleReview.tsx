"use client";

import {
  Check,
  CircleDot,
  Pencil,
  Settings2,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";

import { EQUIPMENT_CATEGORIES, EQUIPMENT_LABELS } from "@/lib/equipment";
import { countSelectedFeatures, formatNumber } from "@/lib/form";
import { labelForFuel } from "@/lib/catalog";
import type { FormStep, VehicleFormData } from "@/types/car";

const conditionItems = [
  { key: "kw_no_accident", label: "No accident history", icon: ShieldCheck },
  { key: "kw_original", label: "Original condition", icon: Sparkles },
  { key: "kw_first_owner", label: "First owner", icon: User },
  { key: "kw_new_tyres", label: "New tyres", icon: CircleDot },
  {
    key: "kw_complete_documents",
    label: "Complete documents",
    icon: Check,
  },
] as const;

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 border-b border-ivory/[0.06] py-2.5 last:border-0">
      <dt className="shrink-0 text-[0.7rem] uppercase tracking-[0.12em] text-mist">
        {label}
      </dt>
      <dd className="text-right text-[0.82rem] font-medium text-ivory/85">
        {value}
      </dd>
    </div>
  );
}

export function VehicleReview({
  data,
  onEdit,
}: {
  data: VehicleFormData;
  onEdit: (step: FormStep) => void;
}) {
  const featureCount = countSelectedFeatures(data);
  const selectedConditions = conditionItems.filter(
    (condition) => data[condition.key],
  );
  const selectedFeatures = Object.entries(data.features)
    .filter(([, selected]) => selected)
    .map(([key]) => key);

  return (
    <div className="space-y-7">
      <div>
        <p className="eyebrow">Step 04</p>
        <h2 className="mt-3 text-2xl font-semibold text-ivory sm:text-3xl">
          Review before estimating
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-7 text-ivory/50">
          Check the vehicle profile one last time. You can jump back to any
          section to make changes.
        </p>
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        <section className="rounded-2xl border border-ivory/[0.08] bg-midnight/35 p-5">
          <div className="mb-3 flex items-center justify-between gap-3">
            <h3 className="text-[0.78rem] font-bold uppercase tracking-[0.18em] text-champagne">
              Vehicle
            </h3>
            <button
              type="button"
              onClick={() => onEdit(1)}
              className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[0.68rem] font-semibold text-ivory/45 transition-colors hover:bg-ivory/[0.05] hover:text-ivory"
            >
              <Pencil className="h-3 w-3" />
              Edit
            </button>
          </div>

          <div className="mb-4">
            <p className="font-display text-xl font-semibold text-ivory">
              {data.manufacturer} {data.model}
            </p>
            <p className="mt-1 text-[0.75rem] text-mist">
              {data.brand} · {data.bodyType} · {data.assembly} assembly
            </p>
          </div>

          <dl>
            <SummaryRow label="Model year" value={data.modelDate} />
            <SummaryRow
              label="Mileage"
              value={`${formatNumber(Number(data.mileage_km) || 0)} km`}
            />
            <SummaryRow
              label="Engine"
              value={`${formatNumber(Number(data.engine_cc) || 0)} cc`}
            />
            <SummaryRow label="Fuel" value={labelForFuel(data.fuelType)} />
            <SummaryRow
              label="Transmission"
              value={data.vehicleTransmission}
            />
            <SummaryRow label="Colour" value={data.color} />
            <SummaryRow label="City" value={data.city} />
            <SummaryRow label="Registered in" value={data.registered_in} />
          </dl>
        </section>

        <div className="space-y-4">
          <section className="rounded-2xl border border-ivory/[0.08] bg-midnight/35 p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="text-[0.78rem] font-bold uppercase tracking-[0.18em] text-champagne">
                Condition claims
              </h3>
              <button
                type="button"
                onClick={() => onEdit(2)}
                className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[0.68rem] font-semibold text-ivory/45 transition-colors hover:bg-ivory/[0.05] hover:text-ivory"
              >
                <Pencil className="h-3 w-3" />
                Edit
              </button>
            </div>

            {selectedConditions.length > 0 ? (
              <ul className="flex flex-wrap gap-2">
                {selectedConditions.map((condition) => {
                  const Icon = condition.icon;
                  return (
                    <li
                      key={condition.key}
                      className="inline-flex items-center gap-1.5 rounded-full border border-emerald/25 bg-emerald/10 px-2.5 py-1.5 text-[0.7rem] font-medium text-ivory/75"
                    >
                      <Icon className="h-3 w-3 text-emerald" />
                      {condition.label}
                    </li>
                  );
                })}
              </ul>
            ) : (
              <p className="text-[0.78rem] text-ivory/40">
                No condition claims selected.
              </p>
            )}
          </section>

          <section className="rounded-2xl border border-ivory/[0.08] bg-midnight/35 p-5">
            <div className="mb-3 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <h3 className="text-[0.78rem] font-bold uppercase tracking-[0.18em] text-champagne">
                  Equipment
                </h3>
                <span className="rounded-full bg-champagne/15 px-2 py-0.5 text-[0.66rem] font-bold text-champagne">
                  {featureCount} selected
                </span>
              </div>
              <button
                type="button"
                onClick={() => onEdit(3)}
                className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[0.68rem] font-semibold text-ivory/45 transition-colors hover:bg-ivory/[0.05] hover:text-ivory"
              >
                <Pencil className="h-3 w-3" />
                Edit
              </button>
            </div>

            <div className="mb-3 flex items-center gap-2 text-[0.7rem] text-mist">
              <Settings2 className="h-3.5 w-3.5 text-emerald" />
              feature_count = {featureCount} (number of selected has_* features)
            </div>

            {selectedFeatures.length > 0 ? (
              <ul className="flex flex-wrap gap-1.5">
                {selectedFeatures.slice(0, 12).map((key) => (
                  <li
                    key={key}
                    className="rounded-md border border-ivory/10 bg-ivory/[0.03] px-2 py-1 text-[0.68rem] text-ivory/65"
                  >
                    {EQUIPMENT_LABELS[key] ?? key}
                  </li>
                ))}
                {selectedFeatures.length > 12 ? (
                  <li className="rounded-md border border-champagne/20 bg-champagne/[0.07] px-2 py-1 text-[0.68rem] font-semibold text-champagne">
                    +{selectedFeatures.length - 12} more
                  </li>
                ) : null}
              </ul>
            ) : (
              <p className="text-[0.78rem] text-ivory/40">
                No equipment selected. You can still generate an estimate.
              </p>
            )}

            <div className="mt-4 grid grid-cols-2 gap-2 border-t border-ivory/[0.06] pt-3">
              {EQUIPMENT_CATEGORIES.map((category) => {
                const count = category.items.filter(
                  (item) => data.features[item.key],
                ).length;
                return (
                  <div
                    key={category.id}
                    className="flex items-center justify-between gap-2 text-[0.68rem]"
                  >
                    <span className="text-mist">{category.short}</span>
                    <span className="font-semibold text-ivory/70">
                      {count}/{category.items.length}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </div>

      <div className="rounded-xl border border-ivory/[0.08] bg-ivory/[0.02] px-4 py-3.5">
        <p className="text-[0.72rem] leading-6 text-mist">
          The estimate uses 66 model inputs: year, mileage, engine size, 5
          condition signals, 3 fuel-derived signals, {featureCount} selected
          equipment indicators, and 10 categorical attributes.
        </p>
      </div>
    </div>
  );
}
