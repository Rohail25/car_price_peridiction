import type {
  HealthResponse,
  PredictionPayload,
  PredictionResponse,
} from "@/types/car";

const DEFAULT_API_URL = "http://127.0.0.1:8000";

export const API_BASE_URL = (
  process.env.NEXT_PUBLIC_API_URL ?? DEFAULT_API_URL
).replace(/\/+$/, "");

export class ApiError extends Error {
  status: number;
  details: string[];

  constructor(message: string, status = 0, details: string[] = []) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }
}

function messageFromBody(body: unknown): { message: string; details: string[] } {
  if (!body || typeof body !== "object") {
    return { message: "The prediction service returned an invalid response.", details: [] };
  }

  const record = body as Record<string, unknown>;
  const details: string[] = [];

  if (Array.isArray(record.errors)) {
    for (const item of record.errors) {
      if (typeof item === "string") details.push(item);
    }
  }

  if (Array.isArray(record.detail)) {
    for (const item of record.detail) {
      if (item && typeof item === "object") {
        const error = item as Record<string, unknown>;
        const location = Array.isArray(error.loc)
          ? error.loc.filter((part) => part !== "body").join(".")
          : "";
        const text = typeof error.msg === "string" ? error.msg : "Invalid value";
        details.push(location ? `${location}: ${text}` : text);
      } else if (typeof item === "string") {
        details.push(item);
      }
    }
  }

  if (typeof record.detail === "string") {
    details.push(record.detail);
  }

  if (typeof record.message === "string" && record.message.trim()) {
    return { message: record.message, details };
  }

  if (details.length > 0) {
    return { message: details[0], details };
  }

  return {
    message: "The prediction service could not process this request.",
    details,
  };
}

async function requestJson<T>(
  path: string,
  init: RequestInit,
  timeoutMs: number,
): Promise<T> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${API_BASE_URL}${path}`, {
      ...init,
      signal: controller.signal,
      cache: "no-store",
      headers: {
        Accept: "application/json",
        ...(init.body ? { "Content-Type": "application/json" } : {}),
        ...init.headers,
      },
    });

    let body: unknown = null;
    try {
      body = await response.json();
    } catch {
      body = null;
    }

    if (!response.ok) {
      const parsed = messageFromBody(body);
      throw new ApiError(parsed.message, response.status, parsed.details);
    }

    return body as T;
  } catch (error) {
    if (error instanceof ApiError) throw error;

    if (error instanceof DOMException && error.name === "AbortError") {
      throw new ApiError(
        "The prediction service took too long to respond. Please try again.",
        0,
      );
    }

    throw new ApiError(
      `Could not reach the prediction service at ${API_BASE_URL}. Make sure the FastAPI backend is running.`,
      0,
    );
  } finally {
    clearTimeout(timeout);
  }
}

export function checkHealth(): Promise<HealthResponse> {
  return requestJson<HealthResponse>("/health", { method: "GET" }, 6000);
}

export function predictPrice(
  payload: PredictionPayload,
): Promise<PredictionResponse> {
  return requestJson<PredictionResponse>(
    "/predict",
    {
      method: "POST",
      body: JSON.stringify(payload),
    },
    35000,
  );
}
