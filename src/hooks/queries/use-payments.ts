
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
// Customer Payment Queries
// =====================================

export function useCustomerPayments(
  scope: ProtectedQueryScope,
  query?: CustomerPaymentListQuery
) {
  const keys =
    QUERY_KEYS.protected.forScope(scope);

  return useQuery({
    queryKey: keys.payments.list(query),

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

export function useCustomerPayment(
  scope: ProtectedQueryScope,
  id: string
) {
  const keys =
    QUERY_KEYS.protected.forScope(scope);

  return useQuery({
    queryKey: keys.payments.detail(id),

    queryFn: ({ signal }) =>
      customerPaymentService.detail(
        id,
        signal
      ),

    enabled:
      Boolean(scope.userId && id) &&
      scope.role === "customer",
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
    queryKey: keys.payments.list(query),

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

export function useAdminPayment(
  scope: ProtectedQueryScope,
  id: string
) {
  const keys =
    QUERY_KEYS.protected.forScope(scope);

  return useQuery({
    queryKey: keys.payments.detail(id),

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
