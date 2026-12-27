
"use client";

import { useQuery } from "@tanstack/react-query";

import {
  QUERY_KEYS,
  type ProtectedQueryScope,
} from "@/lib/query/query-keys";

import {
  customerPaymentService,
  adminPaymentService,
} from "@/services/payment.service";

import type {
  CustomerPaymentListQuery,
  AdminPaymentListQuery,
} from "@/types/payment";

// =====================================
// Customer Payment Detail Options
// =====================================

interface CustomerPaymentDetailOptions {
  verifyLatest?: boolean;
}

// =====================================
// Customer Payment Queries
// =====================================

export function useCustomerPayments(
  scope: ProtectedQueryScope,

  query?: CustomerPaymentListQuery
) {
  const keys =
    QUERY_KEYS.protected.forScope(scope);

  return useQuery({
    queryKey:
      keys.payments.list(query),

    queryFn: ({ signal }) =>
      customerPaymentService.list(
        query,

        signal
      ),

    enabled:
      Boolean(scope.userId) &&
      scope.role === "customer",
  });
}

// =====================================
// Customer Payment Detail Query
// =====================================

export function useCustomerPayment(
  scope: ProtectedQueryScope,

  id: string,

  options: CustomerPaymentDetailOptions = {}
) {
  const keys =
    QUERY_KEYS.protected.forScope(scope);

  const verifyLatest =
    options.verifyLatest === true;

  return useQuery({
    queryKey:
      keys.payments.detail(id),

    queryFn: ({ signal }) =>
      customerPaymentService.detail(
        id,

        signal
      ),

    enabled:
      Boolean(scope.userId && id) &&
      scope.role === "customer",

    ...(verifyLatest
      ? {
          staleTime: 0,

          refetchOnMount:
            "always" as const,

          refetchOnWindowFocus: false,

          refetchOnReconnect: false,

          refetchInterval: false as const,

          retry: false,
        }
      : {}),
  });
}

// =====================================
// Administrator Payment Queries
// =====================================

export function useAdminPayments(
  scope: ProtectedQueryScope,

  query?: AdminPaymentListQuery
) {
  const keys =
    QUERY_KEYS.protected.forScope(scope);

  return useQuery({
    queryKey:
      keys.payments.list(query),

    queryFn: ({ signal }) =>
      adminPaymentService.list(
        query,

        signal
      ),

    enabled:
      Boolean(scope.userId) &&
      scope.role === "admin",
  });
}

// =====================================
// Administrator Payment Detail Query
// =====================================

export function useAdminPayment(
  scope: ProtectedQueryScope,

  id: string
) {
  const keys =
    QUERY_KEYS.protected.forScope(scope);

  return useQuery({
    queryKey:
      keys.payments.detail(id),

    queryFn: ({ signal }) =>
      adminPaymentService.detail(
        id,

        signal
      ),

    enabled:
      Boolean(scope.userId && id) &&
      scope.role === "admin",
  });
}
