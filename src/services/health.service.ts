

import { ENV } from "@/config/env";

import {
  API_ENDPOINTS,
} from "@/config/api-endpoints";

import {
  ApiError,
  isApiError,
} from "@/lib/api/errors";

import type {
  BackendHealthResponse,
} from "@/types/api";

// =====================================
// Health Request Configuration
// =====================================

const HEALTH_TIMEOUT_MS = 10_000;

// =====================================
// Object Type Guard
// =====================================

function isRecord(
  value: unknown
): value is Record<string, unknown> {
  return (
    typeof value === "object" &&
    value !== null &&
    !Array.isArray(value)
  );
}

// =====================================
// Health Response Validation
// =====================================

function isHealthResponse(
  value: unknown
): value is BackendHealthResponse {
  if (
    !isRecord(value) ||
    typeof value.success !== "boolean" ||
    typeof value.message !== "string" ||
    !isRecord(value.data)
  ) {
    return false;
  }

  const data = value.data;

  return (
    (
      data.server === "starting" ||
      data.server === "running" ||
      data.server === "shutting-down"
    ) &&
    (
      data.database === "connected" ||
      data.database === "disconnected"
    ) &&
    (
      data.authenticationDatabase ===
        "connected" ||
      data.authenticationDatabase ===
        "disconnected"
    ) &&
    typeof data.ready === "boolean" &&
    typeof data.uptime === "number" &&
    Number.isFinite(data.uptime) &&
    data.uptime >= 0 &&
    typeof data.timestamp === "string" &&
    !Number.isNaN(
      Date.parse(data.timestamp)
    )
  );
}

// =====================================
// Backend Health Service
// =====================================

export const healthService = Object.freeze({
  async check(
    signal?: AbortSignal
  ): Promise<BackendHealthResponse> {
    const controller =
      new AbortController();

    let timedOut = false;

    const abortFromCaller = () => {
      controller.abort(signal?.reason);
    };

    if (signal?.aborted) {
      abortFromCaller();
    } else {
      signal?.addEventListener(
        "abort",
        abortFromCaller,
        { once: true }
      );
    }

    const timeout = setTimeout(() => {
      if (!controller.signal.aborted) {
        timedOut = true;

        controller.abort();
      }
    }, HEALTH_TIMEOUT_MS);

    try {
      controller.signal.throwIfAborted();

      const response = await fetch(
        `${ENV.apiBaseUrl}${API_ENDPOINTS.public.health}`,
        {
          method: "GET",

          headers: {
            Accept: "application/json",
          },

          credentials: "omit",

          cache: "no-store",

          redirect: "error",

          signal: controller.signal,
        }
      );

      if (
        response.status !== 200 &&
        response.status !== 503
      ) {
        throw new ApiError({
          kind: "HTTP",

          status: response.status,

          message:
            "Unable to retrieve backend health information.",
        });
      }

      let payload: unknown;

      try {
        payload = await response.json();
      } catch {
        throw new ApiError({
          kind: "INVALID_RESPONSE",

          status: response.status,

          message:
            "The backend returned an invalid health response.",
        });
      }

      if (!isHealthResponse(payload)) {
        throw new ApiError({
          kind: "INVALID_RESPONSE",

          status: response.status,

          message:
            "The backend health response has an unexpected structure.",
        });
      }

      return payload;
    } catch (error: unknown) {
      if (timedOut) {
        throw new ApiError({
          kind: "TIMEOUT",

          message:
            "The backend health request timed out.",
        });
      }

      if (controller.signal.aborted) {
        throw new ApiError({
          kind: "ABORTED",

          message:
            "The backend health request was cancelled.",
        });
      }

      if (isApiError(error)) {
        throw error;
      }

      throw new ApiError({
        kind: "NETWORK",

        message:
          "Unable to connect to the EcoLoop backend.",
      });
    } finally {
      clearTimeout(timeout);

      signal?.removeEventListener(
        "abort",
        abortFromCaller
      );
    }
  },
});
