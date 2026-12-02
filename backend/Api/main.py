"""FastAPI service for Pakistani used-car price prediction.

Run from this directory:

    uvicorn main:app --reload --port 8000

The CatBoost model is loaded once during application startup.
"""

from __future__ import annotations

import logging
import os
from contextlib import asynccontextmanager
from typing import Annotated

import numpy as np
from fastapi import FastAPI, HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from pydantic import BaseModel, ConfigDict, Field

import predictor
from feature_builder import build_features

logging.basicConfig(
    level=os.getenv("LOG_LEVEL", "INFO").upper(),
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
)
logger = logging.getLogger("car-price-api")

DEFAULT_CORS_ORIGINS = (
    "http://localhost:3000,http://127.0.0.1:3000,"
    "http://localhost:3001,http://127.0.0.1:3001"
)
CORS_ORIGINS = [
    origin.strip()
    for origin in os.getenv("CORS_ORIGINS", DEFAULT_CORS_ORIGINS).split(",")
    if origin.strip()
]


@asynccontextmanager
async def lifespan(_: FastAPI):
    try:
        predictor.load_artifacts()
    except Exception as exc:  # pragma: no cover - startup diagnostics
        predictor.load_error = str(exc)
        logger.exception("Failed to load CatBoost model or metadata: %s", exc)
    yield


app = FastAPI(
    title="Qeemat — Pakistani Used Car Price API",
    description=(
        "CatBoost-powered estimate of a used car's market value in PKR. "
        "All 66 model features are built in metadata.json order."
    ),
    version="1.0.0",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)


class VehiclePredictionRequest(BaseModel):
    """Vehicle information sent by the Next.js form.

    `features` must contain all 44 `has_*` equipment indicators.  The
    backend derives `feature_count` and the three fuel indicators itself.
    """

    model_config = ConfigDict(extra="forbid", str_strip_whitespace=True)

    modelDate: int = Field(..., ge=1980, le=2027)
    mileage_km: int = Field(..., ge=0, le=1_000_000)
    engine_cc: float = Field(..., ge=100, le=10_000)

    manufacturer: Annotated[str, Field(min_length=1, max_length=80)]
    brand: Annotated[str, Field(min_length=1, max_length=80)]
    model: Annotated[str, Field(min_length=1, max_length=80)]
    fuelType: Annotated[str, Field(min_length=1, max_length=80)]
    vehicleTransmission: Annotated[str, Field(min_length=1, max_length=80)]
    color: Annotated[str, Field(min_length=1, max_length=80)]
    bodyType: Annotated[str, Field(min_length=1, max_length=80)]
    city: Annotated[str, Field(min_length=1, max_length=80)]
    registered_in: Annotated[str, Field(min_length=1, max_length=80)]
    assembly: Annotated[str, Field(min_length=1, max_length=80)]

    kw_no_accident: bool
    kw_original: bool
    kw_first_owner: bool
    kw_new_tyres: bool
    kw_complete_documents: bool

    features: dict[str, bool] = Field(
        ...,
        description="All 44 has_* equipment indicators as booleans.",
    )

    # Optional: the frontend sends its computed count.  The backend always
    # recalculates it and rejects a mismatch instead of trusting the client.
    feature_count: int | None = Field(default=None, ge=0, le=44)


class PredictionResponse(BaseModel):
    success: bool
    predicted_price: int
    currency: str
    formatted_price: str
    message: str
    feature_count: int
    model_file: str


class HealthResponse(BaseModel):
    status: str
    api: str
    model_loaded: bool
    metadata_loaded: bool
    model_file: str
    feature_count: int | None = None
    categorical_count: int | None = None
    target_transform: str | None = None
    error: str | None = None


@app.exception_handler(RequestValidationError)
async def validation_exception_handler(
    _: Request, exc: RequestValidationError
) -> JSONResponse:
    messages: list[str] = []
    for error in exc.errors():
        location = ".".join(str(part) for part in error.get("loc", []))
        messages.append(f"{location}: {error.get('msg', 'Invalid value')}")

    return JSONResponse(
        status_code=422,
        content={
            "success": False,
            "message": "The vehicle data is invalid.",
            "errors": messages,
            "detail": exc.errors(),
        },
    )


@app.get("/", tags=["meta"])
def root() -> dict[str, str]:
    return {
        "name": "Qeemat — Pakistani Used Car Price API",
        "docs": "/docs",
        "health": "/health",
        "predict": "/predict",
    }


@app.get("/health", response_model=HealthResponse, tags=["meta"])
def health() -> JSONResponse:
    loaded = predictor.model is not None and predictor.metadata is not None
    metadata = predictor.metadata or {}

    payload = HealthResponse(
        status="ok" if loaded else "degraded",
        api="running",
        model_loaded=predictor.model is not None,
        metadata_loaded=predictor.metadata is not None,
        model_file=predictor.MODEL_PATH.name,
        feature_count=len(metadata.get("tabular_columns", [])) or None,
        categorical_count=len(metadata.get("categorical_features", [])) or None,
        target_transform=metadata.get("target_transform"),
        error=predictor.load_error,
    )

    return JSONResponse(
        status_code=200 if loaded else 503,
        content=payload.model_dump(),
    )


@app.post("/predict", response_model=PredictionResponse, tags=["prediction"])
def predict_price(request: VehiclePredictionRequest) -> PredictionResponse:
    if predictor.model is None or predictor.metadata is None:
        raise HTTPException(
            status_code=503,
            detail=(
                "Prediction model is unavailable. Check /health and the "
                "backend logs."
            ),
        )

    try:
        features = build_features(
            request.model_dump(), predictor.metadata
        )
        raw_prediction = float(predictor.model.predict(features)[0])

        target_transform = str(
            predictor.metadata.get("target_transform", "raw")
        ).lower()
        if target_transform == "log1p":
            predicted_price = float(np.expm1(raw_prediction))
        elif target_transform == "log":
            predicted_price = float(np.exp(raw_prediction))
        elif target_transform in {"raw", "none", "identity"}:
            predicted_price = raw_prediction
        else:
            raise ValueError(
                f"Unsupported target_transform: {target_transform!r}."
            )

        if not np.isfinite(predicted_price):
            raise ValueError("The model returned a non-finite prediction.")

        predicted_price = max(0.0, predicted_price)
        rounded_price = int(round(predicted_price))

        return PredictionResponse(
            success=True,
            predicted_price=rounded_price,
            currency="PKR",
            formatted_price=f"PKR {rounded_price:,}",
            message="Price prediction generated successfully",
            feature_count=int(features.iloc[0]["feature_count"]),
            model_file=predictor.MODEL_PATH.name,
        )

    except ValueError as exc:
        logger.warning("Rejected prediction input: %s", exc)
        raise HTTPException(status_code=422, detail=str(exc)) from exc
    except HTTPException:
        raise
    except Exception as exc:  # pragma: no cover - model/runtime failure
        logger.exception("Prediction failed: %s", exc)
        raise HTTPException(
            status_code=500,
            detail="The prediction could not be generated. Please try again.",
        ) from exc
