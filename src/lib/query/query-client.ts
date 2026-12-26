
import {
  QueryClient,
} from "@tanstack/react-query";

import {
  isRetryableApiError,
} from "@/lib/api/errors";

// =====================================
// Query Configuration
// =====================================

export const QUERY_CONFIG = Object.freeze({
  staleTime: 60_000,

  gcTime: 300_000,

  publicStaleTime: 300_000,

  dashboardStaleTime: 30_000,

  notificationStaleTime: 15_000,

  unreadCountInterval: 30_000,

  maxQueryRetries: 1,
});

// =====================================
// Create Query Client
// =====================================

export function createQueryClient():
  QueryClient {
  return new QueryClient({
    defaultOptions: {
      queries: {
        staleTime:
          QUERY_CONFIG.staleTime,

        gcTime:
          QUERY_CONFIG.gcTime,

        retry: (
          failureCount,
          error
        ) =>
          failureCount <
            QUERY_CONFIG.maxQueryRetries &&
          isRetryableApiError(error),

        retryDelay: (attemptIndex) =>
          Math.min(
            1000 * 2 ** attemptIndex,
            5000
          ),

        refetchOnWindowFocus: true,

        refetchOnReconnect: true,

        refetchOnMount: true,

        networkMode: "online",
      },

      mutations: {
        retry: false,

        networkMode: "online",
      },
    },
  });
}

// =====================================
// Browser Query Client
// =====================================

let browserQueryClient:
  | QueryClient
  | undefined;

// =====================================
// Get Query Client
// =====================================

export function getQueryClient():
  QueryClient {
  if (typeof window === "undefined") {
    return createQueryClient();
  }

  if (!browserQueryClient) {
    browserQueryClient =
      createQueryClient();
  }

  return browserQueryClient;
}

// =====================================
// Clear Protected Queries
// =====================================

export async function clearProtectedQueries(
  queryClient: QueryClient
): Promise<void> {
  await queryClient.cancelQueries({
    queryKey: ["protected"],
  });

  queryClient.removeQueries({
    queryKey: ["protected"],
  });

  queryClient.getMutationCache().clear();
}
