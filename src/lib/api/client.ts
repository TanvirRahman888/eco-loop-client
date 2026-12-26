
import { ENV } from "@/config/env";

import type {
  ApiEndpoint,
} from "@/config/api-endpoints";

import type {
  ApiRequestOptions,
  ApiErrorSource,
  QueryValue,
} from "@/types/api";

import {
  ApiError,
  isApiError,
} from "@/lib/api/errors";

import {
  serializeQueryParams,
} from "@/lib/api/query-params";

// =====================================
// API Client Configuration
// =====================================

const DEFAULT_TIMEOUT_MS = 15000;

// =====================================
// Access Token Provider
// =====================================

type AccessTokenProvider =
  () => Promise<string | null>;

let accessTokenProvider:
  | AccessTokenProvider
  | null = null;

// =====================================
// Configure Access Token Provider
// =====================================

export function setAccessTokenProvider(
  provider: AccessTokenProvider | null
): void {
  accessTokenProvider = provider;
}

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
// Build API URL
// =====================================

function buildApiUrl<
  TQuery extends {
    [K in keyof TQuery]: QueryValue;
  }
>(
  endpoint: ApiEndpoint,

  query?: TQuery
): string {
  if (
    !endpoint.startsWith("/") ||
    endpoint.startsWith("//") ||
    endpoint.includes("\\") ||
    endpoint.includes("?") ||
    endpoint.includes("#") ||
    endpoint
      .split("/")
      .some(
        (segment) =>
          segment === "." ||
          segment === ".." ||
          /%2e|%2f|%5c/i.test(segment)
      )
  ) {
    throw new ApiError({
      kind: "UNKNOWN",

      message: "Invalid API endpoint.",
    });
  }

  return (
    `${ENV.apiBaseUrl}${endpoint}` +
    serializeQueryParams(query)
  );
}

// =====================================
// Extract Backend Error Sources
// =====================================

function extractErrorSources(
  payload: unknown
): ApiErrorSource[] {
  if (
    !isRecord(payload) ||
    !Array.isArray(payload.errorSources)
  ) {
    return [];
  }

  return payload.errorSources.flatMap(
    (source): ApiErrorSource[] => {
      if (
        !isRecord(source) ||
        typeof source.path !== "string" ||
        typeof source.message !== "string"
      ) {
        return [];
      }

      return [
        {
          path: source.path,

          message: source.message,
        },
      ];
    }
  );
}

// =====================================
// Default HTTP Error Messages
// =====================================

function getHttpErrorMessage(
  status: number
): string {
  switch (status) {
    case 400:
      return "Invalid request.";

    case 401:
      return "Authentication is required.";

    case 403:
      return "You do not have permission.";

    case 404:
      return "The requested resource was not found.";

    case 409:
      return "The request conflicts with the current resource state.";

    case 413:
      return "The request is too large.";

    case 415:
      return "Unsupported request content.";

    case 429:
      return "Too many requests. Please try again later.";

    case 503:
      return "The service is temporarily unavailable.";

    default:
      return status >= 500
        ? "A server error occurred."
        : "The API request failed.";
  }
}

// =====================================
// Backend Error Message
// =====================================

function extractErrorMessage(
  payload: unknown,

  status: number
): string {
  if (
    status < 500 &&
    isRecord(payload) &&
    typeof payload.message === "string" &&
    payload.message.trim()
  ) {
    return payload.message;
  }

  return getHttpErrorMessage(status);
}

// =====================================
// Retry-After Header
// =====================================

function parseRetryAfter(
  value: string | null
): number | undefined {
  if (!value) {
    return undefined;
  }

  if (/^\d+$/.test(value)) {
    const seconds = Number(value);

    return Number.isFinite(seconds)
      ? seconds
      : undefined;
  }

  const retryDate = Date.parse(value);

  if (Number.isNaN(retryDate)) {
    return undefined;
  }

  return Math.max(
    0,

    Math.ceil(
      (retryDate - Date.now()) / 1000
    )
  );
}

// =====================================
// Read API Response
// =====================================

async function readResponse(
  response: Response
): Promise<unknown> {
  const text = await response.text();

  if (!text.trim()) {
    return undefined;
  }

  try {
    return JSON.parse(text) as unknown;
  } catch {
    if (!response.ok) {
      return undefined;
    }

    throw new ApiError({
      kind: "INVALID_RESPONSE",

      status: response.status,

      message:
        "The server returned an invalid JSON response.",
    });
  }
}

// =====================================
// Create HTTP API Error
// =====================================

function createHttpError(
  response: Response,

  payload: unknown
): ApiError {
  return new ApiError({
    kind: "HTTP",

    status: response.status,

    message: extractErrorMessage(
      payload,
      response.status
    ),

    errorSources:
      response.status < 500
        ? extractErrorSources(payload)
        : [],

    retryAfter: parseRetryAfter(
      response.headers.get("Retry-After")
    ),
  });
}

// =====================================
// Abortable Promise
// =====================================

function withAbort<T>(
  promise: Promise<T>,

  signal: AbortSignal
): Promise<T> {
  return new Promise<T>(
    (resolve, reject) => {
      if (signal.aborted) {
        void promise.catch(() => {});

        reject(signal.reason);

        return;
      }

      const onAbort = () => {
        reject(signal.reason);
      };

      signal.addEventListener(
        "abort",
        onAbort,
        { once: true }
      );

      void promise.then(
        (value) => {
          signal.removeEventListener(
            "abort",
            onAbort
          );

          resolve(value);
        },

        (error: unknown) => {
          signal.removeEventListener(
            "abort",
            onAbort
          );

          reject(error);
        }
      );
    }
  );
}

// =====================================
// Internal Request Options
// =====================================

type RequestOptions<
  TBody,

  TQuery extends {
    [K in keyof TQuery]: QueryValue;
  }
> = Omit<
  ApiRequestOptions<TBody>,
  "query"
> & {
  query?: TQuery;
};

// =====================================
// Centralized Native-Fetch Client
// =====================================

export async function apiRequest<
  TResponse,

  TBody = unknown,

  TQuery extends {
    [K in keyof TQuery]: QueryValue;
  } = Record<string, QueryValue>
>(
  endpoint: ApiEndpoint,

  options: RequestOptions<
    TBody,
    TQuery
  > = {}
): Promise<TResponse> {
  const {
    method = "GET",

    auth = "required",

    query,

    body,

    headers,

    signal,

    timeoutMs = DEFAULT_TIMEOUT_MS,

    cache = "no-store",
  } = options;

  if (
    !Number.isSafeInteger(timeoutMs) ||
    timeoutMs <= 0 ||
    timeoutMs > 2147483647
  ) {
    throw new ApiError({
      kind: "UNKNOWN",

      message: "Invalid request timeout.",
    });
  }

  if (
    body !== undefined &&
    (
      method === "GET" ||
      method === "HEAD"
    )
  ) {
    throw new ApiError({
      kind: "UNKNOWN",

      message:
        `${method} requests cannot contain a body.`,
    });
  }

  const url = buildApiUrl(
    endpoint,
    query
  );

  const requestHeaders =
    new Headers(headers);

  requestHeaders.set(
    "Accept",
    "application/json"
  );

  requestHeaders.delete(
    "Authorization"
  );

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
  }, timeoutMs);

  try {
    controller.signal.throwIfAborted();

    // =================================
    // Authentication
    // =================================

    if (auth === "required") {
      if (!accessTokenProvider) {
        throw new ApiError({
          kind: "AUTHENTICATION",

          message:
            "Authentication has not been initialized.",
        });
      }

      const token = await withAbort(
        accessTokenProvider(),

        controller.signal
      );

      if (!token) {
        throw new ApiError({
          kind: "AUTHENTICATION",

          status: 401,

          message:
            "Authentication is required.",
        });
      }

      requestHeaders.set(
        "Authorization",
        `Bearer ${token}`
      );
    }

    // =================================
    // Request Body
    // =================================

    let requestBody:
      | BodyInit
      | undefined;

    if (body instanceof FormData) {
      requestBody = body;

      requestHeaders.delete(
        "Content-Type"
      );
    } else if (body !== undefined) {
      requestBody =
        JSON.stringify(body);

      if (requestBody === undefined) {
        throw new ApiError({
          kind: "UNKNOWN",

          message:
            "The request body cannot be serialized.",
        });
      }

      requestHeaders.set(
        "Content-Type",
        "application/json"
      );
    }

    // =================================
    // HTTP Request
    // =================================

    const response = await fetch(url, {
      method,

      headers: requestHeaders,

      body: requestBody,

      signal: controller.signal,

      cache:
        auth === "required"
          ? "no-store"
          : cache,

      credentials: "omit",

      redirect: "error",
    });

    // =================================
    // Response Parsing
    // =================================

    const payload =
      await readResponse(response);

    // =================================
    // HTTP Error Handling
    // =================================

    if (!response.ok) {
      throw createHttpError(
        response,
        payload
      );
    }

    // =================================
    // Successful Response Validation
    // =================================

    if (
      !isRecord(payload) ||
      payload.success !== true ||
      typeof payload.message !== "string"
    ) {
      throw new ApiError({
        kind: "INVALID_RESPONSE",

        status: response.status,

        message:
          "The server returned an unexpected API response.",
      });
    }

    return payload as TResponse;
  } catch (error: unknown) {
    // =================================
    // Timeout
    // =================================

    if (timedOut) {
      throw new ApiError({
        kind: "TIMEOUT",

        message:
          "The request timed out. Please try again.",
      });
    }

    // =================================
    // Request Cancellation
    // =================================

    if (controller.signal.aborted) {
      throw new ApiError({
        kind: "ABORTED",

        message:
          "The request was cancelled.",
      });
    }

    // =================================
    // Existing API Errors
    // =================================

    if (isApiError(error)) {
      throw error;
    }

    // =================================
    // Network Failure
    // =================================

    if (error instanceof TypeError) {
      throw new ApiError({
        kind: "NETWORK",

        message:
          "Unable to connect to the server.",
      });
    }

    // =================================
    // Unexpected Error
    // =================================

    throw new ApiError({
      kind: "UNKNOWN",

      message:
        "An unexpected request error occurred.",
    });
  } finally {
    clearTimeout(timeout);

    signal?.removeEventListener(
      "abort",
      abortFromCaller
    );
  }
}
