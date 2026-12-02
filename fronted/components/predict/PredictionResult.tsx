"use client";

import {
  ArrowUpRight,
  CalendarDays,
  Check,
  CircleDot,
  Fuel,
  Gauge,
  MapPin,
  Pencil,
  Printer,
  RotateCcw,
  Settings2,
  ShieldCheck,
  Sparkles,
  User,
  Wrench,
} from "lucide-react";


import { Button } from "@/components/ui/Button";
import { useCountUp } from "@/hooks/useCountUp";
import { labelForFuel } from "@/lib/catalog";
import { countSelectedFeatures, formatCompactPKR, formatNumber, formatPKR } from "@/lib/form";
import type { PredictionResponse, VehicleFormData } from "@/types/car";

const conditionItems = [
  { key: "kw_no_accident", label: "No accident history", icon: ShieldCheck },
  { key: "kw_original", label: "Original condition", icon: Sparkles },
  { key: "kw_first_owner", label: "First owner", icon: User },
  { key: "kw_new_tyres", label: "New tyres", icon: CircleDot },
  { key: "kw_complete_documents", label: "Complete documents", icon: Check },
] as const;

function Detail({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-ivory/[0.07] bg-ivory/[0.02] px-3.5 py-3">
      <span className="mt-0.5 text-champagne/70">{icon}</span>
      <span className="min-w-0">
        <span className="block text-[0.62rem] uppercase tracking-[0.16em] text-mist">
          {label}
        </span>
        <span className="mt-1 block truncate text-[0.82rem] font-medium text-ivory/85">
          {value}
        </span>
      </span>
    </div>
  );
}

export function PredictionResult({
  result,
  data,
  onReset,
  onEdit,
}: {
  result: PredictionResponse;
  data: VehicleFormData;
  onReset: () => void;
  onEdit: () => void;
}) {
  const animatedPrice = useCountUp(result.predicted_price);
  const featureCount = countSelectedFeatures(data);
  const selectedConditions = conditionItems.filter(
    (condition) => data[condition.key],
  );

  return (
    <div className="space-y-5">
      <div className="print-area surface relative overflow-hidden rounded-3xl">
        <div className="pointer-events-none absolute inset-0 grid-lines opacity-30" />
        <div className="pointer-events-none absolute -right-20 -top-28 h-72 w-72 rounded-full bg-champagne/10 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-emerald/15 blur-[90px]" />

        <div className="relative border-b border-ivory/[0.08] px-6 py-8 sm:px-9 sm:py-10">
          <div className="flex flex-wrap items-start justify-between gap-5">
            <div>
              <p className="eyebrow">Estimated market price</p>
              <p className="mt-4 text-[0.78rem] font-semibold uppercase tracking-[0.2em] text-ivory/45">
                {data.modelDate} {data.manufacturer} {data.model}
              </p>
              <div className="mt-2 flex flex-wrap items-end gap-x-3 gap-y-1">
                <span className="font-display text-[2.6rem] font-semibold leading-none tracking-[-0.04em] text-champagne sm:text-[3.6rem] lg:text-[4.4rem]">
                  {formatPKR(animatedPrice)}
                </span>
              </div>
              <p className="mt-3 text-[0.72rem] text-mist">
                ≈ {formatCompactPKR(result.predicted_price)} · machine-learning
                estimate
              </p>
            </div>

            <div className="flex flex-col items-start gap-2 sm:items-end">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald/30 bg-emerald/10 px-3 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.16em] text-emerald">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald" />
                Estimate ready
              </span>
              <span className="text-[0.66rem] text-mist">
                {result.model_file}
              </span>
            </div>
          </div>
        </div>

        <div className="relative grid gap-2 px-6 py-6 sm:grid-cols-2 sm:px-9 lg:grid-cols-4">
          <Detail
            icon={<CalendarDays className="h-4 w-4" />}
            label="Model year"
            value={data.modelDate}
          />
          <Detail
            icon={<Gauge className="h-4 w-4" />}
            label="Mileage"
            value={`${formatNumber(Number(data.mileage_km) || 0)} km`}
          />
          <Detail
            icon={<Wrench className="h-4 w-4" />}
            label="Engine"
            value={`${formatNumber(Number(data.engine_cc) || 0)} cc`}
          />
          <Detail
            icon={<Fuel className="h-4 w-4" />}
            label="Fuel"
            value={labelForFuel(data.fuelType)}
          />
          <Detail
            icon={<Settings2 className="h-4 w-4" />}
            label="Equipment"
            value={`${featureCount} features selected`}
          />
          <Detail
            icon={<MapPin className="h-4 w-4" />}
            label="City"
            value={data.city}
          />
          <Detail
            icon={<CircleDot className="h-4 w-4" />}
            label="Transmission"
            value={data.vehicleTransmission}
          />
          <Detail
            icon={<ShieldCheck className="h-4 w-4" />}
            label="Assembly"
            value={data.assembly}
          />
        </div>

        {selectedConditions.length > 0 ? (
          <div className="relative flex flex-wrap gap-1.5 border-t border-ivory/[0.08] px-6 py-4 sm:px-9">
            {selectedConditions.map((condition) => {
              const Icon = condition.icon;
              return (
                <span
                  key={condition.key}
                  className="inline-flex items-center gap-1.5 rounded-full border border-ivory/10 bg-ivory/[0.03] px-2.5 py-1 text-[0.68rem] text-ivory/60"
                >
                  <Icon className="h-3 w-3 text-emerald" />
                  {condition.label}
                </span>
              );
            })}
          </div>
        ) : null}

        <div className="relative border-t border-ivory/[0.08] px-6 py-5 sm:px-9">
          <p className="text-[0.72rem] leading-6 text-ivory/40">
            This is an estimated price generated by a machine learning model.
            Actual market prices and transaction values may vary.
          </p>
        </div>
      </div>

      <div className="no-print flex flex-col gap-2 sm:flex-row sm:flex-wrap">
        <Button onClick={onReset} size="md">
          <RotateCcw className="h-4 w-4" />
          Predict another vehicle
        </Button>
        <Button onClick={onEdit} variant="outline" size="md">
          <Pencil className="h-4 w-4" />
          Edit vehicle details
        </Button>
        <Button
          onClick={() => window.print()}
          variant="ghost"
          size="md"
          className="sm:ml-auto"
        >
          <Printer className="h-4 w-4" />
          Print / save
        </Button>
      </div>

      <div className="no-print flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-ivory/[0.07] bg-midnight/35 px-4 py-3 text-[0.68rem] text-mist">
        <span className="inline-flex items-center gap-1.5">
          <Check className="h-3 w-3 text-emerald" />
          66 model features
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Check className="h-3 w-3 text-emerald" />
          log1p reversed to PKR
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Check className="h-3 w-3 text-emerald" />
          {result.message}
        </span>
        <a
          href="/predict"
          className="ml-auto inline-flex items-center gap-1 font-semibold text-champagne/80 transition-colors hover:text-champagne"
        >
          New estimate
          <ArrowUpRight className="h-3 w-3" />
        </a>
      </div>
    </div>
  );
}
