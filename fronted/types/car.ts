import type { EquipmentKey } from "@/lib/equipment";

export type VehicleFormData = {
  modelDate: string;
  mileage_km: string;
  engine_cc: string;
  manufacturer: string;
  brand: string;
  model: string;
  fuelType: string;
  vehicleTransmission: string;
  color: string;
  bodyType: string;
  city: string;
  registered_in: string;
  assembly: string;
  kw_no_accident: boolean;
  kw_original: boolean;
  kw_first_owner: boolean;
  kw_new_tyres: boolean;
  kw_complete_documents: boolean;
  features: Record<EquipmentKey, boolean>;
};

export type PredictionPayload = {
  modelDate: number;
  mileage_km: number;
  engine_cc: number;
  manufacturer: string;
  brand: string;
  model: string;
  fuelType: string;
  vehicleTransmission: string;
  color: string;
  bodyType: string;
  city: string;
  registered_in: string;
  assembly: string;
  kw_no_accident: boolean;
  kw_original: boolean;
  kw_first_owner: boolean;
  kw_new_tyres: boolean;
  kw_complete_documents: boolean;
  features: Record<EquipmentKey, boolean>;
  feature_count: number;
};

export type PredictionResponse = {
  success: boolean;
  predicted_price: number;
  currency: string;
  formatted_price: string;
  message: string;
  feature_count: number;
  model_file: string;
};

export type HealthResponse = {
  status: "ok" | "degraded";
  api: string;
  model_loaded: boolean;
  metadata_loaded: boolean;
  model_file: string;
  feature_count: number | null;
  categorical_count: number | null;
  target_transform: string | null;
  error: string | null;
};

export type FormField = keyof VehicleFormData;
export type FieldErrors = Partial<Record<FormField, string>>;

export type FormStep = 1 | 2 | 3 | 4;
