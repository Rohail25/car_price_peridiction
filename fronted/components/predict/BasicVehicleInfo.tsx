"use client";

import {
  Building2,
  CalendarDays,
  Car,
  Cog,
  Fuel,
  MapPin,
  Palette,
  Route,
  Search,
  Wrench,
} from "lucide-react";

import {
  Combobox,
  Field,
  SegmentedControl,
  SelectInput,
  TextInput,
} from "@/components/form/inputs";
import {
  ASSEMBLIES,
  TRANSMISSIONS,
  bodyTypeOptions,
  brandOptions,
  cityOptions,
  colorOptions,
  FUEL_TYPES,
  manufacturerOptions,
  modelsFor,
  registeredInOptions,
  yearOptions,
} from "@/lib/catalog";
import type { FieldErrors, VehicleFormData } from "@/types/car";

export function BasicVehicleInfo({
  data,
  errors,
  onChange,
  onManufacturerChange,
}: {
  data: VehicleFormData;
  errors: FieldErrors;
  onChange: <K extends keyof VehicleFormData>(
    key: K,
    value: VehicleFormData[K],
  ) => void;
  onManufacturerChange: (manufacturer: string) => void;
}) {
  return (
    <div className="space-y-8">
      <div>
        <p className="eyebrow">Step 01</p>
        <h2 className="mt-3 text-2xl font-semibold text-ivory sm:text-3xl">
          The fundamentals
        </h2>
        <p className="mt-2 max-w-xl text-sm leading-7 text-ivory/50">
          Start with the details printed on the registration book. These
          specifications carry the most weight in the estimate.
        </p>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <Field
          label="Model year"
          htmlFor="modelDate"
          error={errors.modelDate}
          required
          hint="1980–2027"
        >
          <SelectInput
            id="modelDate"
            options={yearOptions}
            value={data.modelDate}
            onChange={(event) => onChange("modelDate", event.target.value)}
            error={errors.modelDate}
          />
        </Field>

        <Field
          label="Mileage"
          htmlFor="mileage_km"
          error={errors.mileage_km}
          required
          hint="In kilometres"
        >
          <TextInput
            id="mileage_km"
            type="number"
            min={0}
            max={1_000_000}
            step={1000}
            inputMode="numeric"
            placeholder="e.g. 45000"
            value={data.mileage_km}
            onChange={(event) => onChange("mileage_km", event.target.value)}
            error={errors.mileage_km}
            suffix="km"
          />
        </Field>

        <Field
          label="Engine capacity"
          htmlFor="engine_cc"
          error={errors.engine_cc}
          required
          hint="100–10,000"
        >
          <TextInput
            id="engine_cc"
            type="number"
            min={100}
            max={10_000}
            step={10}
            inputMode="numeric"
            placeholder="e.g. 1300"
            value={data.engine_cc}
            onChange={(event) => onChange("engine_cc", event.target.value)}
            error={errors.engine_cc}
            suffix="cc"
          />
        </Field>

        <Field
          label="Manufacturer"
          htmlFor="manufacturer"
          error={errors.manufacturer}
          required
          hint="Searchable"
        >
          <Combobox
            id="manufacturer"
            ariaLabel="Manufacturer"
            value={data.manufacturer}
            onChange={onManufacturerChange}
            options={manufacturerOptions}
            placeholder="Search manufacturers"
            error={errors.manufacturer}
            icon={<Building2 className="h-4 w-4" />}
          />
        </Field>

        <Field
          label="Brand"
          htmlFor="brand"
          error={errors.brand}
          required
          hint="Badge name"
        >
          <Combobox
            id="brand"
            ariaLabel="Brand"
            value={data.brand}
            onChange={(value) => onChange("brand", value)}
            options={brandOptions}
            placeholder="Search brands"
            error={errors.brand}
            icon={<Car className="h-4 w-4" />}
          />
        </Field>

        <Field
          label="Model"
          htmlFor="model"
          error={errors.model}
          required
          hint="Searchable"
        >
          <Combobox
            id="model"
            ariaLabel="Vehicle model"
            value={data.model}
            onChange={(value) => onChange("model", value)}
            options={modelsFor(data.manufacturer)}
            placeholder="e.g. Corolla"
            error={errors.model}
            icon={<Search className="h-4 w-4" />}
          />
        </Field>

        <Field
          label="Fuel type"
          htmlFor="fuelType"
          error={errors.fuelType}
          required
        >
          <SelectInput
            id="fuelType"
            options={FUEL_TYPES}
            value={data.fuelType}
            onChange={(event) => onChange("fuelType", event.target.value)}
            error={errors.fuelType}
          />
        </Field>

        <Field
          label="Transmission"
          htmlFor="vehicleTransmission"
          error={errors.vehicleTransmission}
          required
        >
          <SegmentedControl
            label="Transmission"
            options={TRANSMISSIONS}
            value={data.vehicleTransmission}
            onChange={(value) => onChange("vehicleTransmission", value)}
          />
        </Field>

        <Field label="Colour" htmlFor="color" error={errors.color} required>
          <SelectInput
            id="color"
            options={colorOptions}
            value={data.color}
            onChange={(event) => onChange("color", event.target.value)}
            error={errors.color}
          />
        </Field>

        <Field
          label="Body type"
          htmlFor="bodyType"
          error={errors.bodyType}
          required
        >
          <SelectInput
            id="bodyType"
            options={bodyTypeOptions}
            value={data.bodyType}
            onChange={(event) => onChange("bodyType", event.target.value)}
            error={errors.bodyType}
          />
        </Field>

        <Field label="City" htmlFor="city" error={errors.city} required>
          <Combobox
            id="city"
            ariaLabel="City"
            value={data.city}
            onChange={(value) => onChange("city", value)}
            options={cityOptions}
            placeholder="Search cities"
            error={errors.city}
            icon={<MapPin className="h-4 w-4" />}
          />
        </Field>

        <Field
          label="Registered in"
          htmlFor="registered_in"
          error={errors.registered_in}
          required
          hint="Registration region"
        >
          <Combobox
            id="registered_in"
            ariaLabel="Registered in"
            value={data.registered_in}
            onChange={(value) => onChange("registered_in", value)}
            options={registeredInOptions}
            placeholder="Search regions"
            error={errors.registered_in}
            icon={<Route className="h-4 w-4" />}
          />
        </Field>

        <Field
          label="Assembly"
          htmlFor="assembly"
          error={errors.assembly}
          required
          className="sm:col-span-2 lg:col-span-1"
        >
          <SegmentedControl
            label="Assembly"
            options={ASSEMBLIES}
            value={data.assembly}
            onChange={(value) => onChange("assembly", value)}
          />
        </Field>
      </div>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 rounded-xl border border-ivory/[0.08] bg-ivory/[0.02] px-4 py-3 text-[0.72rem] text-mist">
        <span className="inline-flex items-center gap-1.5">
          <CalendarDays className="h-3.5 w-3.5 text-champagne/70" />
          Model year
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Cog className="h-3.5 w-3.5 text-champagne/70" />
          Engine size
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Fuel className="h-3.5 w-3.5 text-champagne/70" />
          Fuel profile
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Palette className="h-3.5 w-3.5 text-champagne/70" />
          Exterior colour
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Wrench className="h-3.5 w-3.5 text-champagne/70" />
          Assembly origin
        </span>
      </div>
    </div>
  );
}
