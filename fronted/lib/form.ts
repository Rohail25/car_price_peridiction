import { createEmptyEquipment, TOTAL_EQUIPMENT } from "@/lib/equipment";
import type {
  FieldErrors,
  FormStep,
  PredictionPayload,
  VehicleFormData,
} from "@/types/car";

export const INITIAL_FORM: VehicleFormData = {
  modelDate: "2020",
  mileage_km: "45000",
  engine_cc: "1300",
  manufacturer: "Toyota",
  brand: "Toyota",
  model: "Corolla",
  fuelType: "Petrol",
  vehicleTransmission: "Automatic",
  color: "White",
  bodyType: "Sedan",
  city: "Lahore",
  registered_in: "Lahore",
  assembly: "Local",
  kw_no_accident: false,
  kw_original: false,
  kw_first_owner: false,
  kw_new_tyres: false,
  kw_complete_documents: false,
  features: createEmptyEquipment(),
};

export const STEP_LABELS = [
  { step: 1, label: "Vehicle", detail: "Specifications" },
  { step: 2, label: "Condition", detail: "Listing claims" },
  { step: 3, label: "Equipment", detail: "44 indicators" },
  { step: 4, label: "Review", detail: "Your estimate" },
] as const;

const TEXT_FIELDS: Array<keyof VehicleFormData> = [
  "manufacturer",
  "brand",
  "model",
  "fuelType",
  "vehicleTransmission",
  "color",
  "bodyType",
  "city",
  "registered_in",
  "assembly",
];

function numberFrom(value: string): number {
  return Number(value.trim());
}

export function validateStep(
  step: FormStep,
  data: VehicleFormData,
): FieldErrors {
  const errors: FieldErrors = {};

  if (step === 1) {
    const year = numberFrom(data.modelDate);
    if (!data.modelDate.trim() || !Number.isFinite(year)) {
      errors.modelDate = "Choose the model year.";
    } else if (year < 1980 || year > 2027) {
      errors.modelDate = "Model year must be between 1980 and 2027.";
    }

    const mileage = numberFrom(data.mileage_km);
    if (!data.mileage_km.trim() || !Number.isFinite(mileage)) {
      errors.mileage_km = "Enter the mileage in kilometres.";
    } else if (mileage < 0) {
      errors.mileage_km = "Mileage cannot be negative.";
    } else if (mileage > 1_000_000) {
      errors.mileage_km = "Mileage looks too high (max 1,000,000 km).";
    }

    const engine = numberFrom(data.engine_cc);
    if (!data.engine_cc.trim() || !Number.isFinite(engine)) {
      errors.engine_cc = "Enter the engine capacity in CC.";
    } else if (engine < 100) {
      errors.engine_cc = "Engine capacity must be at least 100 CC.";
    } else if (engine > 10_000) {
      errors.engine_cc = "Engine capacity must be 10,000 CC or less.";
    }

    for (const field of TEXT_FIELDS) {
      const value = String(data[field] ?? "").trim();
      if (!value) {
        errors[field] = "This field is required.";
      } else if (value.length > 80) {
        errors[field] = "Keep this under 80 characters.";
      }
    }
  }

  if (step === 3) {
    const selected = countSelectedFeatures(data);
    if (selected < 0 || selected > TOTAL_EQUIPMENT) {
      errors.features = "Equipment selection is invalid.";
    }
  }

  return errors;
}

export function validateAll(data: VehicleFormData): FieldErrors {
  return {
    ...validateStep(1, data),
    ...validateStep(3, data),
  };
}

export function countSelectedFeatures(data: VehicleFormData): number {
  return Object.values(data.features).filter(Boolean).length;
}

export function buildPayload(data: VehicleFormData): PredictionPayload {
  return {
    modelDate: Math.round(numberFrom(data.modelDate)),
    mileage_km: Math.round(numberFrom(data.mileage_km)),
    engine_cc: Math.round(numberFrom(data.engine_cc)),
    manufacturer: data.manufacturer.trim(),
    brand: data.brand.trim(),
    model: data.model.trim(),
    fuelType: data.fuelType,
    vehicleTransmission: data.vehicleTransmission,
    color: data.color,
    bodyType: data.bodyType,
    city: data.city.trim(),
    registered_in: data.registered_in.trim(),
    assembly: data.assembly,
    kw_no_accident: data.kw_no_accident,
    kw_original: data.kw_original,
    kw_first_owner: data.kw_first_owner,
    kw_new_tyres: data.kw_new_tyres,
    kw_complete_documents: data.kw_complete_documents,
    features: { ...data.features },
    feature_count: countSelectedFeatures(data),
  };
}

const pkrFormatter = new Intl.NumberFormat("en-PK", {
  maximumFractionDigits: 0,
});

export function formatPKR(value: number): string {
  return `PKR ${pkrFormatter.format(Math.max(0, Math.round(value)))}`;
}

export function formatNumber(value: number): string {
  return pkrFormatter.format(value);
}

export function formatCompactPKR(value: number): string {
  if (value >= 10_000_000) {
    return `PKR ${(value / 10_000_000).toFixed(2)} crore`;
  }
  if (value >= 100_000) {
    return `PKR ${(value / 100_000).toFixed(2)} lakh`;
  }
  return formatPKR(value);
}
