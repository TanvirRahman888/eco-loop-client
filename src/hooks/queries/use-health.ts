
"use client";

import {
  useQuery,
} from "@tanstack/react-query";

import {
  QUERY_KEYS,
} from "@/lib/query/query-keys";

import {
  healthService,
} from "@/services/health.service";

// =====================================
// Backend Health Query
// =====================================

export function useBackendHealth(
  enabled = true
) {
  return useQuery({
    queryKey:
      QUERY_KEYS.public.health(),

    queryFn: ({ signal }) =>
      healthService.check(signal),

    enabled,

    staleTime: 30_000,

    refetchInterval: false,

    refetchOnWindowFocus: false,

    retry: false,
  });
}
