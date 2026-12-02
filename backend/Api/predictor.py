"""Model + metadata loading for the used-car price prediction API.

The CatBoost model and its metadata are loaded exactly once when the
FastAPI application starts.  Nothing in this module is imported by the
browser, and the model is never re-read per request.
"""

from __future__ import annotations

import json
import logging
from pathlib import Path
from typing import Any

from catboost import CatBoostRegressor

logger = logging.getLogger(__name__)

BASE_DIR = Path(__file__).resolve().parent
MODEL_DIR = BASE_DIR / "new_trained_model"
MODEL_PATH = MODEL_DIR / "grouped_car_price_model.cbm"
METADATA_PATH = MODEL_DIR / "metadata.json"

# The grouped model is the intended model for this application.  The
# older `car_price_model.cbm` belongs to the Streamlit prototype and is
# deliberately not used here.
EXPECTED_FEATURE_COUNT = 66

model: CatBoostRegressor | None = None
metadata: dict[str, Any] | None = None
load_error: str | None = None


def load_artifacts() -> tuple[CatBoostRegressor, dict[str, Any]]:
    """Load and validate the model and metadata.

    Raises a descriptive error instead of allowing the process to start
    with a silently broken prediction endpoint.
    """

    global model, metadata, load_error

    if not MODEL_PATH.is_file():
        raise FileNotFoundError(
            f"CatBoost model not found at {MODEL_PATH}. "
            "Expected new_trained_model/grouped_car_price_model.cbm."
        )

    if not METADATA_PATH.is_file():
        raise FileNotFoundError(
            f"Model metadata not found at {METADATA_PATH}."
        )

    with METADATA_PATH.open("r", encoding="utf-8") as handle:
        parsed_metadata = json.load(handle)

    tabular_columns = parsed_metadata.get("tabular_columns")
    categorical_features = parsed_metadata.get("categorical_features")

    if not isinstance(tabular_columns, list) or not tabular_columns:
        raise ValueError("metadata.json is missing 'tabular_columns'.")

    if not isinstance(categorical_features, list):
        raise ValueError("metadata.json is missing 'categorical_features'.")

    if len(tabular_columns) != EXPECTED_FEATURE_COUNT:
        raise ValueError(
            "metadata.json declares "
            f"{len(tabular_columns)} features, expected "
            f"{EXPECTED_FEATURE_COUNT}."
        )

    missing_categorical = [
        column
        for column in categorical_features
        if column not in tabular_columns
    ]
    if missing_categorical:
        raise ValueError(
            "Categorical features missing from tabular_columns: "
            + ", ".join(missing_categorical)
        )

    loaded_model = CatBoostRegressor()
    loaded_model.load_model(str(MODEL_PATH))

    model_feature_names = list(loaded_model.feature_names_ or [])
    if model_feature_names and model_feature_names != tabular_columns:
        raise ValueError(
            "Feature order in metadata.json does not match the trained "
            "CatBoost model."
        )

    model = loaded_model
    metadata = parsed_metadata
    load_error = None

    logger.info(
        "CatBoost model loaded from %s (%d features, %d categorical)",
        MODEL_PATH,
        len(tabular_columns),
        len(categorical_features),
    )

    return loaded_model, parsed_metadata


def get_model() -> CatBoostRegressor:
    if model is None:
        raise RuntimeError("Prediction model is not loaded.")
    return model


def get_metadata() -> dict[str, Any]:
    if metadata is None:
        raise RuntimeError("Model metadata is not loaded.")
    return metadata
