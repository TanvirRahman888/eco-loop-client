
import type {
  ApiErrorDetails,
  ApiErrorKind,
  ApiErrorSource,
} from "@/types/api";

// =====================================
// API Error
// =====================================

export class ApiError extends Error {
  readonly kind: ApiErrorKind;

  readonly status?: number;

  readonly errorSources: ApiErrorSource[];

  readonly retryAfter?: number;

  constructor(details: ApiErrorDetails) {
    super(details.message);

    this.name = "ApiError";

    this.kind = details.kind;

    this.status = details.status;

    this.errorSources =
      details.errorSources ?? [];

    this.retryAfter = details.retryAfter;
  }
}

// =====================================
// API Error Type Guard
// =====================================

export function isApiError(
  error: unknown
): error is ApiError {
  return error instanceof ApiError;
}

// =====================================
// Error Message Extraction
// =====================================

export function getErrorMessage(
  error: unknown,

  fallback = "Something went wrong."
): string {
  if (
    error instanceof Error &&
    error.message.trim()
  ) {
    return error.message;
  }

  return fallback;
}

// =====================================
// Authentication Error
// =====================================

export function isAuthenticationError(
  error: unknown
): boolean {
  return (
    isApiError(error) &&
    (
      error.status === 401 ||
      error.kind === "AUTHENTICATION"
    )
  );
}

// =====================================
// Authorization Error
// =====================================

export function isAuthorizationError(
  error: unknown
): boolean {
  return (
    isApiError(error) &&
    error.status === 403
  );
}

// =====================================
// Conflict Error
// =====================================

export function isConflictError(
  error: unknown
): boolean {
  return (
    isApiError(error) &&
    error.status === 409
  );
}

// =====================================
// Aborted Request Error
// =====================================

export function isAbortedError(
  error: unknown
): boolean {
  return (
    (
      isApiError(error) &&
      error.kind === "ABORTED"
    ) ||
    (
      error instanceof Error &&
      error.name === "AbortError"
    )
  );
}

// =====================================
// Retryable Query Error
// =====================================

export function isRetryableApiError(
  error: unknown
): boolean {
  if (!isApiError(error)) {
    return false;
  }

  if (
    error.kind === "NETWORK" ||
    error.kind === "TIMEOUT"
  ) {
    return true;
  }

  return (
    error.status === 500 ||
    error.status === 502 ||
    error.status === 503 ||
    error.status === 504
  );
}
