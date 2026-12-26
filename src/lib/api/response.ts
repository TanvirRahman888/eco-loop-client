
import type {
  ApiSuccess,
  PaginatedApiSuccess,
  PaginatedResult,
  PaginationMeta,
} from "@/types/api";

import {
  ApiError,
} from "@/lib/api/errors";

// =====================================
// Extract Response Data
// =====================================

export function unwrapData<T>(
  response: ApiSuccess<T>
): T {
  if (response.data === undefined) {
    throw new ApiError({
      kind: "INVALID_RESPONSE",

      message:
        "The API response does not contain the expected data.",
    });
  }

  return response.data;
}

// =====================================
// Validate Pagination Metadata
// =====================================

function validatePagination(
  meta: PaginationMeta
): void {
  if (
    !meta ||
    !Number.isSafeInteger(meta.page) ||
    !Number.isSafeInteger(meta.limit) ||
    !Number.isSafeInteger(meta.total) ||
    !Number.isSafeInteger(meta.totalPages) ||
    meta.page < 1 ||
    meta.limit < 1 ||
    meta.total < 0 ||
    meta.totalPages < 0
  ) {
    throw new ApiError({
      kind: "INVALID_RESPONSE",

      message:
        "The API returned invalid pagination metadata.",
    });
  }
}

// =====================================
// Normalize Paginated Response
// =====================================

export function normalizePaginatedResponse<T>(
  response: PaginatedApiSuccess<T>
): PaginatedResult<T> {
  return normalizePaginatedData(
    response.data,

    response.meta
  );
}

// =====================================
// Normalize Nested Pagination
// =====================================

export function normalizePaginatedData<T>(
  items: T[],

  pagination: PaginationMeta
): PaginatedResult<T> {
  if (!Array.isArray(items)) {
    throw new ApiError({
      kind: "INVALID_RESPONSE",

      message:
        "The API returned an invalid resource list.",
    });
  }

  validatePagination(pagination);

  return {
    items,

    pagination,
  };
}
