
"use client";

import { useQuery } from "@tanstack/react-query";

import {
  QUERY_KEYS,
  type ProtectedQueryScope,
} from "@/lib/query/query-keys";

import {
  QUERY_CONFIG,
} from "@/lib/query/query-client";

import {
  dashboardService,
} from "@/services/dashboard.service";

// =====================================
// Customer Dashboard Query
// =====================================

export function useCustomerDashboard(
  scope: ProtectedQueryScope,
  recentLimit = 5
) {
  const keys =
    QUERY_KEYS.protected.forScope(scope);

  return useQuery({
    queryKey:
      keys.dashboard.summary(recentLimit),

    queryFn: ({ signal }) =>
      dashboardService.customer(
        { recentLimit },
        signal
      ),

    enabled:
      Boolean(scope.userId) &&
      scope.role === "customer",

    staleTime:
      QUERY_CONFIG.dashboardStaleTime,
  });
}

// =====================================
// Operator Dashboard Query
// =====================================

export function useOperatorDashboard(
  scope: ProtectedQueryScope,
  recentLimit = 5
) {
  const keys =
    QUERY_KEYS.protected.forScope(scope);

  return useQuery({
    queryKey:
      keys.dashboard.summary(recentLimit),

    queryFn: ({ signal }) =>
      dashboardService.operator(
        { recentLimit },
        signal
      ),

    enabled:
      Boolean(scope.userId) &&
      scope.role === "operator",

    staleTime:
      QUERY_CONFIG.dashboardStaleTime,
  });
}

// =====================================
// Administrator Dashboard Query
// =====================================

export function useAdminDashboard(
  scope: ProtectedQueryScope,
  recentLimit = 5
) {
  const keys =
    QUERY_KEYS.protected.forScope(scope);

  return useQuery({
    queryKey:
      keys.dashboard.summary(recentLimit),

    queryFn: ({ signal }) =>
      dashboardService.admin(
        { recentLimit },
        signal
      ),

    enabled:
      Boolean(scope.userId) &&
      scope.role === "admin",

    staleTime:
      QUERY_CONFIG.dashboardStaleTime,
  });
}
