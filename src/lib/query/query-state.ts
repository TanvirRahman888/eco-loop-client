

import type {
  UseQueryResult,
} from "@tanstack/react-query";

import {
  getApiErrorMessage,
} from "@/lib/api/error-message";

// =====================================
// Query View State
// =====================================

export type QueryViewState<TData> =
  | {
      status: "pending";
    }
  | {
      status: "loading";
    }
  | {
      status: "error";

      message: string;

      canRetry: boolean;
    }
  | {
      status: "empty";

      isRefreshing: boolean;
    }
  | {
      status: "success";

      data: TData;

      isRefreshing: boolean;

      refreshError: string | null;
    };

// =====================================
// Query State Options
// =====================================

interface QueryStateOptions<TData> {
  isEmpty?: (
    data: TData
  ) => boolean;
}

// =====================================
// Resolve Query View State
// =====================================

export function resolveQueryState<TData>(
  query: UseQueryResult<TData, Error>,

  options: QueryStateOptions<TData> = {}
): QueryViewState<TData> {
  // ===================================
  // Initial Loading
  // ===================================

  if (query.isLoading) {
    return {
      status: "loading",
    };
  }

  // ===================================
  // Existing Data
  // ===================================

  if (query.data !== undefined) {
    const refreshError =
      query.isError
        ? getApiErrorMessage(query.error)
        : null;

    if (
      !refreshError &&
      options.isEmpty?.(query.data)
    ) {
      return {
        status: "empty",

        isRefreshing:
          query.isFetching,
      };
    }

    return {
      status: "success",

      data: query.data,

      isRefreshing:
        query.isFetching,

      refreshError,
    };
  }

  // ===================================
  // Initial Request Error
  // ===================================

  if (query.isError) {
    return {
      status: "error",

      message:
        getApiErrorMessage(query.error),

      canRetry:
        !query.isFetching,
    };
  }

  // ===================================
  // Disabled or Paused Query
  // ===================================

  return {
    status: "pending",
  };
}
