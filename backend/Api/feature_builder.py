"""Build the exact 66-feature DataFrame expected by the CatBoost model.

`metadata.json` is the single source of truth for feature names and order.
This module never keeps a second hard-coded copy of the feature order.
"""

from __future__ import annotations

from typing import Any

import numpy as np
import pandas as pd

CATEGORICAL_KEYS = {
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
}

CONDITION_KEYS = (
    "kw_no_accident",
    "kw_original",
    "kw_first_owner",
    "kw_new_tyres",
    "kw_complete_documents",
)

REQUIRED_TEXT_FIELDS = (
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
)

EXPECTED_FEATURE_COUNT = 66
MAX_FEATURE_COUNT = 44
MAX_CATEGORY_LENGTH = 80


def to_binary(value: Any, field_name: str = "value") -> int:
    """Convert a checkbox value to 0 or 1, rejecting everything else."""

    if isinstance(value, bool):
        return int(value)

    if isinstance(value, (int, float)) and not isinstance(value, bool):
        if value in (0, 1):
            return int(value)
        raise ValueError(f"{field_name} must be 0 or 1, received {value!r}.")

    if isinstance(value, str):
        normalised = value.strip().lower()
        if normalised in {"true", "yes", "1"}:
            return 1
        if normalised in {"false", "no", "0", ""}:
            return 0

    raise ValueError(f"{field_name} must be a boolean or 0/1.")


def _as_int(value: Any, field_name: str) -> int:
    if isinstance(value, bool):
        raise ValueError(f"{field_name} must be a number, not a boolean.")
    try:
        number = float(value)
    except (TypeError, ValueError) as exc:
        raise ValueError(f"{field_name} must be a number.") from exc
    if not np.isfinite(number) or number != int(number):
        raise ValueError(f"{field_name} must be a whole number.")
    return int(number)


def _as_float(value: Any, field_name: str) -> float:
    if isinstance(value, bool):
        raise ValueError(f"{field_name} must be a number, not a boolean.")
    try:
        number = float(value)
    except (TypeError, ValueError) as exc:
        raise ValueError(f"{field_name} must be a number.") from exc
    if not np.isfinite(number):
        raise ValueError(f"{field_name} must be a finite number.")
    return number


def _as_category(value: Any, field_name: str) -> str:
    if value is None:
        raise ValueError(f"{field_name} is required.")
    text = str(value).strip()
    if not text:
        raise ValueError(f"{field_name} cannot be empty.")
    if len(text) > MAX_CATEGORY_LENGTH:
        raise ValueError(
            f"{field_name} must be at most {MAX_CATEGORY_LENGTH} characters."
        )
    return text


def build_features(
    vehicle_data: dict[str, Any],
    metadata: dict[str, Any],
) -> pd.DataFrame:
    """Validate a request and return one row in exact model order.

    The caller (FastAPI) passes already-normalised JSON.  Every rule is
    re-checked here so the builder remains safe when used directly from
    scripts or tests.
    """

    tabular_columns: list[str] = metadata["tabular_columns"]
    categorical_features: list[str] = metadata["categorical_features"]

    if len(tabular_columns) != EXPECTED_FEATURE_COUNT:
        raise ValueError(
            f"metadata.json must define {EXPECTED_FEATURE_COUNT} features, "
            f"found {len(tabular_columns)}."
        )

    equipment_columns = [
        column for column in tabular_columns if column.startswith("has_")
    ]
    if len(equipment_columns) != MAX_FEATURE_COUNT:
        raise ValueError(
            f"Expected {MAX_FEATURE_COUNT} equipment features in metadata, "
            f"found {len(equipment_columns)}."
        )

    missing_top_level = [
        key
        for key in (
            "modelDate",
            "mileage_km",
            "engine_cc",
            *REQUIRED_TEXT_FIELDS,
            *CONDITION_KEYS,
            "features",
        )
        if key not in vehicle_data
    ]
    if missing_top_level:
        raise ValueError(
            "Missing required input fields: " + ", ".join(missing_top_level)
        )

    equipment = vehicle_data["features"]
    if not isinstance(equipment, dict):
        raise ValueError("'features' must be an object of equipment values.")

    unknown_equipment = sorted(set(equipment) - set(equipment_columns))
    if unknown_equipment:
        raise ValueError(
            "Unknown equipment indicators: " + ", ".join(unknown_equipment)
        )

    missing_equipment = [
        column for column in equipment_columns if column not in equipment
    ]
    if missing_equipment:
        raise ValueError(
            "Missing equipment indicators: " + ", ".join(missing_equipment)
        )

    model_date = _as_int(vehicle_data["modelDate"], "modelDate")
    mileage_km = _as_int(vehicle_data["mileage_km"], "mileage_km")
    engine_cc = _as_float(vehicle_data["engine_cc"], "engine_cc")

    if not 1980 <= model_date <= 2027:
        raise ValueError("modelDate must be between 1980 and 2027.")
    if not 0 <= mileage_km <= 1_000_000:
        raise ValueError("mileage_km must be between 0 and 1,000,000.")
    if not 100 <= engine_cc <= 10_000:
        raise ValueError("engine_cc must be between 100 and 10,000.")

    equipment_values = {
        column: to_binary(equipment[column], column)
        for column in equipment_columns
    }

    # The only authoritative definition of feature_count in this
    # application: the number of selected has_ equipment indicators.
    computed_feature_count = sum(equipment_values.values())

    if "feature_count" in vehicle_data and vehicle_data["feature_count"] is not None:
        supplied_count = _as_int(
            vehicle_data["feature_count"], "feature_count"
        )
        if supplied_count != computed_feature_count:
            raise ValueError(
                "feature_count does not match the selected equipment. "
                f"Received {supplied_count}, expected {computed_feature_count}."
            )

    fuel_type = _as_category(vehicle_data["fuelType"], "fuelType")
    categories = {
        key: _as_category(vehicle_data[key], key)
        for key in REQUIRED_TEXT_FIELDS
    }

    input_data: dict[str, Any] = {
        "modelDate": model_date,
        "mileage_km": mileage_km,
        "engine_cc": engine_cc,
        "feature_count": computed_feature_count,
        "is_electric": int(fuel_type == "Electric"),
        "is_reev": int(fuel_type == "REEV"),
        "is_hybrid": int(fuel_type == "Hybrid"),
        **equipment_values,
        **categories,
    }

    for key in CONDITION_KEYS:
        input_data[key] = to_binary(vehicle_data[key], key)

    missing_model_features = [
        column for column in tabular_columns if column not in input_data
    ]
    if missing_model_features:
        raise ValueError(
            "Missing model features: " + ", ".join(missing_model_features)
        )

    # Create the DataFrame in the exact metadata order.  Any accidental
    # extra keys are ignored by the explicit `columns=` argument.
    input_df = pd.DataFrame([input_data], columns=tabular_columns)

    for column in categorical_features:
        input_df[column] = input_df[column].fillna("").astype(str).str.strip()
        if (input_df[column] == "").any():
            raise ValueError(f"Categorical feature {column} cannot be empty.")

    numerical_features = [
        column for column in tabular_columns if column not in categorical_features
    ]
    for column in numerical_features:
        input_df[column] = pd.to_numeric(input_df[column], errors="raise")

    if input_df.isnull().any().any():
        missing = input_df.columns[input_df.isnull().any()].tolist()
        raise ValueError("Missing values detected in features: " + ", ".join(missing))

    numeric_values = input_df[numerical_features].to_numpy(dtype=float)
    if not np.isfinite(numeric_values).all():
        raise ValueError("Numerical features contain invalid values.")

    if list(input_df.columns) != tabular_columns:
        raise ValueError("Feature order does not match metadata.json.")

    if input_df.shape != (1, EXPECTED_FEATURE_COUNT):
        raise ValueError(
            f"Expected a (1, {EXPECTED_FEATURE_COUNT}) DataFrame, "
            f"got {input_df.shape}."
        )

    return input_df
