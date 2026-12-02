"use client";

import { Check, CheckCheck, Eraser, Sparkles } from "lucide-react";
import { useState } from "react";

import { cn } from "@/lib/cn";
import {
  EQUIPMENT_CATEGORIES,
  TOTAL_EQUIPMENT,
  type EquipmentKey,
} from "@/lib/equipment";

export function EquipmentSelector({
  features,
  onToggle,
  onSetGroup,
  onSelectAll,
}: {
  features: Record<EquipmentKey, boolean>;
  onToggle: (key: EquipmentKey) => void;
  onSetGroup: (keys: readonly EquipmentKey[], value: boolean) => void;
  onSelectAll: (value: boolean) => void;
}) {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const selectedCount = Object.values(features).filter(Boolean).length;
  const progress = (selectedCount / TOTAL_EQUIPMENT) * 100;

  const visibleCategories =
    activeCategory === "all"
      ? EQUIPMENT_CATEGORIES
      : EQUIPMENT_CATEGORIES.filter(
          (category) => category.id === activeCategory,
        );

  return (
    <div className="space-y-7">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Step 03</p>
          <h2 className="mt-3 text-2xl font-semibold text-ivory sm:text-3xl">
            Equipment profile
          </h2>
          <p className="mt-2 max-w-xl text-sm leading-7 text-ivory/50">
            Select every feature the car actually has. The total becomes the
            <span className="text-ivory/75"> feature_count</span> sent to the
            model.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <p className="font-display text-2xl font-semibold text-champagne">
              {selectedCount}
              <span className="text-sm text-ivory/35"> / {TOTAL_EQUIPMENT}</span>
            </p>
            <p className="text-[0.65rem] uppercase tracking-[0.18em] text-mist">
              Selected
            </p>
          </div>
          <div className="relative grid h-12 w-12 place-items-center">
            <svg viewBox="0 0 44 44" className="h-12 w-12 -rotate-90">
              <circle
                cx="22"
                cy="22"
                r="18"
                fill="none"
                stroke="rgba(245,241,232,0.08)"
                strokeWidth="3"
              />
              <circle
                cx="22"
                cy="22"
                r="18"
                fill="none"
                stroke="#D8B982"
                strokeWidth="3"
                strokeLinecap="round"
                strokeDasharray={`${(progress / 100) * 113} 113`}
                className="transition-all duration-500"
              />
            </svg>
            <Sparkles className="absolute h-4 w-4 text-champagne/70" />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-ivory/[0.08] bg-midnight/35 p-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setActiveCategory("all")}
            className={cn(
              "rounded-full px-3.5 py-1.5 text-[0.72rem] font-semibold transition-colors",
              activeCategory === "all"
                ? "bg-champagne text-midnight"
                : "text-ivory/55 hover:bg-ivory/[0.05] hover:text-ivory",
            )}
          >
            All equipment
          </button>
          {EQUIPMENT_CATEGORIES.map((category) => (
            <button
              key={category.id}
              type="button"
              onClick={() => setActiveCategory(category.id)}
              className={cn(
                "rounded-full px-3.5 py-1.5 text-[0.72rem] font-semibold transition-colors",
                activeCategory === category.id
                  ? "bg-champagne text-midnight"
                  : "text-ivory/55 hover:bg-ivory/[0.05] hover:text-ivory",
              )}
            >
              {category.short}
            </button>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-1.5">
          <button
            type="button"
            onClick={() => onSelectAll(true)}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[0.7rem] font-semibold text-emerald transition-colors hover:bg-emerald/10"
          >
            <CheckCheck className="h-3.5 w-3.5" />
            Select all
          </button>
          <button
            type="button"
            onClick={() => onSelectAll(false)}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[0.7rem] font-semibold text-ivory/45 transition-colors hover:bg-ivory/[0.05] hover:text-ivory"
          >
            <Eraser className="h-3.5 w-3.5" />
            Clear
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {visibleCategories.map((category) => {
          const CategoryIcon = category.icon;
          const groupKeys = category.items.map((item) => item.key);
          const groupSelected = groupKeys.filter(
            (key) => features[key],
          ).length;

          return (
            <section key={category.id}>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="grid h-8 w-8 place-items-center rounded-lg border border-ivory/10 bg-ivory/[0.03] text-champagne">
                    <CategoryIcon className="h-4 w-4" />
                  </span>
                  <h3 className="text-[0.92rem] font-semibold text-ivory">
                    {category.title}
                  </h3>
                  <span className="rounded-full bg-ivory/[0.05] px-2 py-0.5 text-[0.64rem] font-semibold text-ivory/45">
                    {groupSelected}/{groupKeys.length}
                  </span>
                </div>

                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => onSetGroup(groupKeys, true)}
                    className="rounded-md px-2 py-1 text-[0.66rem] font-semibold text-emerald/80 transition-colors hover:bg-emerald/10 hover:text-emerald"
                  >
                    All
                  </button>
                  <button
                    type="button"
                    onClick={() => onSetGroup(groupKeys, false)}
                    className="rounded-md px-2 py-1 text-[0.66rem] font-semibold text-ivory/35 transition-colors hover:bg-ivory/[0.05] hover:text-ivory/70"
                  >
                    None
                  </button>
                </div>
              </div>

              <div className="grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
                {category.items.map((item) => {
                  const active = features[item.key];
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => onToggle(item.key)}
                      className={cn(
                        "group flex min-h-[3.25rem] items-center gap-3 rounded-xl border px-3.5 py-3 text-left transition-all duration-200 active:scale-[0.99]",
                        active
                          ? "border-emerald/35 bg-emerald/[0.09]"
                          : "border-ivory/[0.07] bg-ivory/[0.015] hover:border-ivory/20 hover:bg-ivory/[0.04]",
                      )}
                    >
                      <span
                        className={cn(
                          "grid h-8 w-8 shrink-0 place-items-center rounded-lg transition-colors",
                          active
                            ? "bg-emerald/15 text-emerald"
                            : "bg-ivory/[0.03] text-ivory/35 group-hover:text-ivory/60",
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                      <span
                        className={cn(
                          "min-w-0 flex-1 truncate text-[0.8rem] font-medium transition-colors",
                          active ? "text-ivory" : "text-ivory/60",
                        )}
                      >
                        {item.label}
                      </span>
                      <span
                        className={cn(
                          "grid h-[1.1rem] w-[1.1rem] shrink-0 place-items-center rounded-full border transition-all",
                          active
                            ? "border-emerald bg-emerald text-midnight"
                            : "border-ivory/15 text-transparent",
                        )}
                      >
                        <Check className="h-2.5 w-2.5" strokeWidth={3.5} />
                      </span>
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>

      <p className="text-[0.7rem] leading-6 text-mist">
        The 44 equipment indicators map directly to the model&apos;s
        <span className="text-ivory/60"> has_*</span> features. Fuel-derived
        indicators (electric, hybrid, REEV) are generated by the backend from
        your fuel type.
      </p>
    </div>
  );
}
