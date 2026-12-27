"use client";

import { useQuery } from "@tanstack/react-query";

import {
  QUERY_KEYS,
  type ProtectedQueryScope,
} from "@/lib/query/query-keys";

import {
  recyclingCenterService,
} from "@/services/recycling-center.service";

import type {
  RecyclingCenterListQuery,
} from "@/types/recycling-center";

// =====================================
// Protected Operator Recycling Centers
// =====================================

export function useOperatorRecyclingCenters(
  scope: ProtectedQueryScope,
  query: RecyclingCenterListQuery,
  enabled = true
) {
  return useQuery({
    queryKey: [
      ...QUERY_KEYS.protected
        .forScope(scope).requests.all,

      "eligible-recycling-centers",

      query,
    ],

    queryFn: ({ signal }) =>
      recyclingCenterService.list(
        query,
        signal
      ),

    enabled:
      enabled &&
      Boolean(scope.userId) &&
      scope.role === "operator",

    staleTime: 30_000,
  });
}