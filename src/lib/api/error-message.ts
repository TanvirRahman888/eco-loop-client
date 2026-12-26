
import {
  isApiError,
} from "@/lib/api/errors";

// =====================================
// User-Friendly API Error Message
// =====================================

export function getApiErrorMessage(
  error: unknown,
  fallback = "Something went wrong. Please try again."
): string {
  if (!isApiError(error)) {
    return fallback;
  }

  // ===================================
  // Client-Side Errors
  // ===================================

  switch (error.kind) {
    case "NETWORK":
      return "Unable to connect to the server. Please check your internet connection.";

    case "TIMEOUT":
      return "The request took too long. Please check the latest status before trying again.";

    case "ABORTED":
      return "The request was cancelled.";

    case "INVALID_RESPONSE":
      return "The server returned an unexpected response.";

    case "AUTHENTICATION":
      if (
        error.status === 401 ||
        error.status === undefined
      ) {
        return "Unable to authenticate. Please check your session.";
      }

      break;
  }

  // ===================================
  // HTTP Errors
  // ===================================

  switch (error.status) {
    case 400:
    case 422:
      return (
        error.message ||
        "Please check the submitted information."
      );

    case 401:
      return "Your session is no longer valid. Please sign in again.";

    case 403:
      return "You do not have permission to perform this action.";

    case 404:
      return "The requested resource could not be found.";

    case 409:
      return (
        error.message ||
        "The resource state has changed. Please refresh and try again."
      );

    case 413:
      return "The submitted data is too large.";

    case 415:
      return "The submitted content format is not supported.";

    case 429:
      return "Too many requests. Please wait before trying again.";

    case 500:
    case 502:
    case 503:
    case 504:
      return "The service is temporarily unavailable. Please try again later.";

    default:
      return fallback;
  }
}

// =====================================
// Field Validation Error
// =====================================

export interface FieldValidationError {
  path: string;

  message: string;
}

// =====================================
// Extract Field Validation Errors
// =====================================

export function getFieldValidationErrors(
  error: unknown
): FieldValidationError[] {
  if (
    !isApiError(error) ||
    (
      error.status !== 400 &&
      error.status !== 422
    )
  ) {
    return [];
  }

  return error.errorSources.map(
    (source) => ({
      path: source.path,

      message: source.message,
    })
  );
}

// =====================================
// Mutation Error Message
// =====================================

export function getMutationErrorMessage(
  error: unknown
): string {
  if (
    isApiError(error) &&
    (
      error.kind === "NETWORK" ||
      error.kind === "TIMEOUT" ||
      (
        error.status !== undefined &&
        error.status >= 500
      )
    )
  ) {
    return "The operation could not be confirmed. Check the latest resource status before submitting again.";
  }

  return getApiErrorMessage(error);
}
