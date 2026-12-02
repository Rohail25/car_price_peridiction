"use client";

import { useReducedMotion } from "motion/react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  Gauge,
  Loader2,
  RefreshCw,
  Sparkles,
  Wifi,
  WifiOff,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { BasicVehicleInfo } from "@/components/predict/BasicVehicleInfo";
import { EquipmentSelector } from "@/components/predict/EquipmentSelector";
import { FormProgress } from "@/components/predict/FormProgress";
import { PredictionLoading } from "@/components/predict/PredictionLoading";
import { PredictionResult } from "@/components/predict/PredictionResult";
import { VehicleCondition } from "@/components/predict/VehicleCondition";
import { VehicleReview } from "@/components/predict/VehicleReview";
import { Button } from "@/components/ui/Button";
import { ApiError, API_BASE_URL, checkHealth, predictPrice } from "@/lib/api";
import { labelForFuel, modelsFor } from "@/lib/catalog";
import { cn } from "@/lib/cn";
import {
  EQUIPMENT_KEYS,
  TOTAL_EQUIPMENT,
  createEmptyEquipment,
  type EquipmentKey,
} from "@/lib/equipment";
import {
  INITIAL_FORM,
  buildPayload,
  countSelectedFeatures,
  validateAll,
  validateStep,
} from "@/lib/form";
import type {
  FieldErrors,
  FormStep,
  HealthResponse,
  PredictionResponse,
  VehicleFormData,
} from "@/types/car";

type HealthState = "checking" | "online" | "offline";
type SubmitState = "idle" | "loading" | "success" | "error";

export function PredictExperience() {
  const [data, setData] = useState<VehicleFormData>(INITIAL_FORM);
  const [step, setStep] = useState<FormStep>(1);
  const [maxVisited, setMaxVisited] = useState<FormStep>(1);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<SubmitState>("idle");
  const [result, setResult] = useState<PredictionResponse | null>(null);
  const [apiError, setApiError] = useState<string | null>(null);
  const [apiDetails, setApiDetails] = useState<string[]>([]);
  const [healthState, setHealthState] = useState<HealthState>("checking");
  const [health, setHealth] = useState<HealthResponse | null>(null);

  const topRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const featureCount = countSelectedFeatures(data);
  const conditionCount = [
    data.kw_no_accident,
    data.kw_original,
    data.kw_first_owner,
    data.kw_new_tyres,
    data.kw_complete_documents,
  ].filter(Boolean).length;

  const refreshHealth = useCallback(() => {
    checkHealth()
      .then((response) => {
        setHealth(response);
        setHealthState(
          response.model_loaded && response.metadata_loaded
            ? "online"
            : "offline",
        );
      })
      .catch(() => {
        setHealth(null);
        setHealthState("offline");
      });
  }, []);

  const retryHealth = useCallback(() => {
    setHealthState("checking");
    refreshHealth();
  }, [refreshHealth]);

  useEffect(() => {
    refreshHealth();
  }, [refreshHealth]);

  useEffect(() => {
    if (status === "success" && result) {
      const timer = window.setTimeout(() => {
        resultRef.current?.scrollIntoView({
          behavior: reducedMotion ? "auto" : "smooth",
          block: "start",
        });
      }, 120);
      return () => window.clearTimeout(timer);
    }
  }, [status, result, reducedMotion]);

  const update = useCallback(
    <K extends keyof VehicleFormData>(
      key: K,
      value: VehicleFormData[K],
    ) => {
      setData((previous) => ({ ...previous, [key]: value }));
      setErrors((previous) => {
        if (!previous[key]) return previous;
        const next = { ...previous };
        delete next[key];
        return next;
      });
    },
    [],
  );

  const handleManufacturerChange = useCallback((manufacturer: string) => {
    setData((previous) => {
      const changed = previous.manufacturer !== manufacturer;
      const firstModel = modelsFor(manufacturer)[0]?.value ?? "";
      return {
        ...previous,
        manufacturer,
        brand: manufacturer,
        model: changed ? firstModel : previous.model,
      };
    });
    setErrors((previous) => {
      const next = { ...previous };
      delete next.manufacturer;
      delete next.brand;
      delete next.model;
      return next;
    });
  }, []);

  const toggleFeature = useCallback((key: EquipmentKey) => {
    setData((previous) => ({
      ...previous,
      features: { ...previous.features, [key]: !previous.features[key] },
    }));
  }, []);

  const setGroup = useCallback(
    (keys: readonly EquipmentKey[], value: boolean) => {
      setData((previous) => {
        const features = { ...previous.features };
        for (const key of keys) features[key] = value;
        return { ...previous, features };
      });
    },
    [],
  );

  const selectAll = useCallback((value: boolean) => {
    setData((previous) => {
      const features = { ...previous.features };
      for (const key of EQUIPMENT_KEYS) features[key as EquipmentKey] = value;
      return { ...previous, features };
    });
  }, []);

  const scrollToTop = useCallback(() => {
    topRef.current?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
      block: "start",
    });
  }, [reducedMotion]);

  const focusFirstError = (nextErrors: FieldErrors) => {
    const first = Object.keys(nextErrors)[0];
    if (!first || first === "features") return;
    window.setTimeout(() => {
      document.getElementById(first)?.focus();
    }, 200);
  };

  const goNext = () => {
    if (step >= 4) return;
    const stepErrors = validateStep(step, data);
    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      focusFirstError(stepErrors);
      return;
    }
    const nextStep = (step + 1) as FormStep;
    setErrors({});
    setStep(nextStep);
    setMaxVisited((current) => (nextStep > current ? nextStep : current));
    scrollToTop();
  };

  const goBack = () => {
    if (step <= 1) return;
    setStep((step - 1) as FormStep);
    scrollToTop();
  };

  const goToStep = (next: FormStep) => {
    setStep(next);
    setMaxVisited((current) => (next > current ? next : current));
    scrollToTop();
  };

  const handleSubmit = async () => {
    if (status === "loading") return;

    const allErrors = validateAll(data);
    if (Object.keys(allErrors).length > 0) {
      setErrors(allErrors);
      const needsVehicle = Object.keys(allErrors).some(
        (key) => key !== "features",
      );
      setStep(needsVehicle ? 1 : 3);
      scrollToTop();
      focusFirstError(allErrors);
      return;
    }

    setStatus("loading");
    setApiError(null);
    setApiDetails([]);
    scrollToTop();

    try {
      const response = await predictPrice(buildPayload(data));
      setResult(response);
      setStatus("success");
      setHealthState("online");
    } catch (error) {
      setStatus("error");
      if (error instanceof ApiError) {
        setApiError(error.message);
        setApiDetails(error.details);
      } else {
        setApiError("An unexpected error occurred while generating the estimate.");
        setApiDetails([]);
      }
      window.setTimeout(scrollToTop, 60);
    }
  };

  const resetAll = () => {
    setData({ ...INITIAL_FORM, features: createEmptyEquipment() });
    setStep(1);
    setMaxVisited(1);
    setErrors({});
    setStatus("idle");
    setResult(null);
    setApiError(null);
    setApiDetails([]);
    scrollToTop();
  };

  const editDetails = () => {
    setResult(null);
    setStatus("idle");
    setStep(1);
    setMaxVisited((current) => (current < 4 ? 4 : current));
    setApiError(null);
    setApiDetails([]);
    scrollToTop();
  };

  const healthLabel =
    healthState === "checking"
      ? "Checking model"
      : healthState === "online"
        ? "Model online"
        : "Model offline";

  return (
    <div className="relative pb-24">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[28rem] bg-[radial-gradient(ellipse_at_top,rgba(18,60,67,0.5),transparent_65%)]" />

      <div className="shell relative pt-10 sm:pt-14">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div className="max-w-2xl">
            <p className="eyebrow">Valuation desk</p>
            <h1 className="mt-4 font-display text-[2.1rem] font-semibold leading-[1.05] tracking-[-0.04em] text-ivory sm:text-[2.9rem]">
              Tell us about{" "}
              <span className="font-serif italic text-champagne">your car.</span>
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-ivory/50 sm:text-[0.95rem]">
              Four short steps. Detailed specifications, condition claims and
              all 44 equipment indicators — the same signals the model was
              trained on.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              className={cn(
                "inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.14em]",
                healthState === "online"
                  ? "border-emerald/30 bg-emerald/10 text-emerald"
                  : healthState === "checking"
                    ? "border-ivory/12 bg-ivory/[0.03] text-ivory/50"
                    : "border-amber-300/25 bg-amber-300/[0.07] text-amber-200",
              )}
            >
              {healthState === "online" ? (
                <Wifi className="h-3 w-3" />
              ) : healthState === "checking" ? (
                <Loader2 className="h-3 w-3 animate-spin" />
              ) : (
                <WifiOff className="h-3 w-3" />
              )}
              {healthLabel}
            </span>
            <span className="rounded-full border border-ivory/10 bg-ivory/[0.03] px-3 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-ivory/45">
              66 inputs
            </span>
            <span className="rounded-full border border-ivory/10 bg-ivory/[0.03] px-3 py-1.5 text-[0.66rem] font-semibold uppercase tracking-[0.14em] text-ivory/45">
              PKR output
            </span>
          </div>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_19rem]">
          <div ref={topRef} className="min-w-0 scroll-mt-24">
            {healthState === "offline" ? (
              <div
                role="alert"
                className="mb-5 flex flex-col gap-3 rounded-2xl border border-amber-300/25 bg-amber-300/[0.06] p-4 sm:flex-row sm:items-center"
              >
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-amber-300/10 text-amber-200">
                  <AlertCircle className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-[0.8rem] font-semibold text-amber-100">
                    The prediction API is not reachable.
                  </p>
                  <p className="mt-1 text-[0.72rem] leading-6 text-amber-100/60">
                    Start the FastAPI backend, then retry. Expected at{" "}
                    <code className="rounded bg-black/20 px-1.5 py-0.5 text-[0.68rem]">
                      {API_BASE_URL}
                    </code>
                    .
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={retryHealth}
                  className="shrink-0"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Retry
                </Button>
              </div>
            ) : null}

            {apiError ? (
              <div
                role="alert"
                className="mb-5 rounded-2xl border border-red-400/25 bg-red-500/[0.07] p-4"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-300" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[0.82rem] font-semibold text-red-100">
                      {apiError}
                    </p>
                    {apiDetails.length > 0 ? (
                      <ul className="mt-2 space-y-1">
                        {apiDetails.slice(0, 4).map((detail) => (
                          <li
                            key={detail}
                            className="text-[0.72rem] leading-5 text-red-100/60"
                          >
                            • {detail}
                          </li>
                        ))}
                      </ul>
                    ) : null}
                    <button
                      type="button"
                      onClick={handleSubmit}
                      className="mt-3 inline-flex items-center gap-1.5 rounded-md text-[0.72rem] font-semibold text-red-100 underline decoration-red-300/40 underline-offset-4 transition-colors hover:text-white"
                    >
                      <RefreshCw className="h-3 w-3" />
                      Try again
                    </button>
                  </div>
                </div>
              </div>
            ) : null}

            {status === "success" && result ? (
              <div ref={resultRef} className="scroll-mt-24">
                <PredictionResult
                  result={result}
                  data={data}
                  onReset={resetAll}
                  onEdit={editDetails}
                />
              </div>
            ) : status === "loading" ? (
              <PredictionLoading />
            ) : (
              <form
                noValidate
                onSubmit={(event) => {
                  event.preventDefault();
                  if (step === 4) {
                    void handleSubmit();
                  } else {
                    goNext();
                  }
                }}
                className="surface rounded-3xl p-4 sm:p-6 lg:p-8"
              >
                <FormProgress
                  current={step}
                  maxVisited={maxVisited}
                  onStepClick={goToStep}
                />

                <div key={step} className="mt-7 min-h-[26rem]">
                  {step === 1 ? (
                    <BasicVehicleInfo
                      data={data}
                      errors={errors}
                      onChange={update}
                      onManufacturerChange={handleManufacturerChange}
                    />
                  ) : null}

                  {step === 2 ? (
                    <VehicleCondition data={data} onChange={update} />
                  ) : null}

                  {step === 3 ? (
                    <EquipmentSelector
                      features={data.features}
                      onToggle={toggleFeature}
                      onSetGroup={setGroup}
                      onSelectAll={selectAll}
                    />
                  ) : null}

                  {step === 4 ? (
                    <VehicleReview data={data} onEdit={goToStep} />
                  ) : null}
                </div>

                <div className="mt-7 flex flex-col-reverse gap-2 border-t border-ivory/[0.08] pt-5 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-2">
                    {step > 1 ? (
                      <Button variant="ghost" size="md" onClick={goBack}>
                        <ArrowLeft className="h-4 w-4" />
                        Back
                      </Button>
                    ) : (
                      <p className="px-1 text-[0.68rem] text-mist">
                        Step {step} of 4 · takes about 2 minutes
                      </p>
                    )}
                  </div>

                  {step < 4 ? (
                    <Button type="submit" size="md" className="sm:min-w-40">
                      Continue
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                    </Button>
                  ) : (
                    <Button
                      type="submit"
                      size="lg"
                      className="sm:min-w-64"
                    >
                      <Sparkles className="h-4 w-4" />
                      Calculate estimated price
                    </Button>
                  )}
                </div>
              </form>
            )}
          </div>

          <aside className="min-w-0 space-y-4 lg:sticky lg:top-24 lg:self-start">
            <div className="surface-soft rounded-2xl p-5">
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-[0.66rem] font-bold uppercase tracking-[0.2em] text-mist">
                  Live profile
                </h2>
                <Gauge className="h-4 w-4 text-champagne/60" />
              </div>

              <p className="mt-4 truncate font-display text-lg font-semibold text-ivory">
                {data.manufacturer} {data.model}
              </p>
              <p className="mt-1 text-[0.72rem] text-mist">
                {data.modelDate} · {labelForFuel(data.fuelType)} ·{" "}
                {data.vehicleTransmission}
              </p>

              <dl className="mt-5 space-y-3">
                <div className="flex items-center justify-between text-[0.68rem]">
                  <dt className="text-ivory/60">Equipment selected</dt>
                  <dd className="font-semibold text-ivory/80">
                    {featureCount}/{TOTAL_EQUIPMENT}
                  </dd>
                </div>

                <div className="flex items-center justify-between text-[0.68rem]">
                  <dt className="text-ivory/60">Condition claims</dt>
                  <dd className="font-semibold text-ivory/80">
                    {conditionCount}/5
                  </dd>
                </div>

                <div className="flex items-center justify-between text-[0.68rem]">
                  <dt className="text-ivory/60">Model inputs</dt>
                  <dd className="font-semibold text-ivory/80">66</dd>
                </div>
              </dl>

              <div className="mt-3 h-1 overflow-hidden rounded-full bg-ivory/[0.06]">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald to-champagne transition-all duration-500"
                  style={{
                    width: `${(featureCount / TOTAL_EQUIPMENT) * 100}%`,
                  }}
                />
              </div>

              <div className="mt-5 flex items-start gap-2 rounded-lg border border-emerald/20 bg-emerald/[0.06] px-3 py-2.5">
                <Check className="mt-0.5 h-3 w-3 shrink-0 text-emerald" />
                <p className="text-[0.66rem] leading-5 text-ivory/50">
                  Your details are sent to the local FastAPI service for
                  inference and are not stored by this interface.
                </p>
              </div>
            </div>

            <div className="rounded-2xl border border-ivory/[0.07] bg-midnight/30 p-5">
              <h2 className="text-[0.66rem] font-bold uppercase tracking-[0.2em] text-mist">
                Service status
              </h2>
              <div className="mt-3 space-y-2 text-[0.7rem]">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-ivory/60">API</span>
                  <span className="truncate font-medium text-ivory/70">
                    {API_BASE_URL}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-ivory/60">Model</span>
                  <span className="font-medium text-ivory/70">
                    {health?.model_file ?? "grouped_car_price_model.cbm"}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-ivory/60">Features</span>
                  <span className="font-medium text-ivory/70">
                    {health?.feature_count ?? 66}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-ivory/60">Target</span>
                  <span className="font-medium text-ivory/70">
                    log1p → PKR
                  </span>
                </div>
              </div>
            </div>

            <p className="px-1 text-[0.66rem] leading-6 text-mist">
              Estimates are indicative. An in-person inspection and document
              check remain essential before any transaction.
            </p>
          </aside>
        </div>
      </div>
    </div>
  );
}
