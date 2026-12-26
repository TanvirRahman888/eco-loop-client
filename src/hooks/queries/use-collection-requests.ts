
"use client";

import { useQuery } from "@tanstack/react-query";

import {
  QUERY_KEYS,
  type ProtectedQueryScope,
} from "@/lib/query/query-keys";

import {
  customerCollectionRequestService,
  adminCollectionRequestService,
  operatorCollectionRequestService,
} from "@/services/collection-request.service";

import type {
  CustomerCollectionRequestQuery,
  AdminCollectionRequestQuery,
  OperatorCollectionRequestQuery,
} from "@/types/collection-request";

// =====================================
// Customer Collection Requests
// =====================================

export function useCustomerCollectionRequests(
  scope: ProtectedQueryScope,
  query?: CustomerCollectionRequestQuery
) {
  const keys =
    QUERY_KEYS.protected.forScope(scope);

  return useQuery({
    queryKey: keys.requests.list(query),

    queryFn: ({ signal }) =>
      customerCollectionRequestService.list(
        query,
        signal
      ),

    enabled:
      Boolean(scope.userId) &&
      scope.role === "customer",
  });
}

export function useCustomerCollectionRequest(
  scope: ProtectedQueryScope,
  id: string
) {
  const keys =
    QUERY_KEYS.protected.forScope(scope);

  return useQuery({
    queryKey: keys.requests.detail(id),

    queryFn: ({ signal }) =>
      customerCollectionRequestService.detail(
        id,
        signal
      ),

    enabled:
      Boolean(scope.userId && id) &&
      scope.role === "customer",
  });
}

// =====================================
// Administrator Collection Requests
// =====================================

export function useAdminCollectionRequests(
  scope: ProtectedQueryScope,
  query?: AdminCollectionRequestQuery
) {
  const keys =
    QUERY_KEYS.protected.forScope(scope);

  return useQuery({
    queryKey: keys.requests.list(query),

    queryFn: ({ signal }) =>
      adminCollectionRequestService.list(
        query,
        signal
      ),

    enabled:
      Boolean(scope.userId) &&
      scope.role === "admin",
  });
}

export function useAdminCollectionRequest(
  scope: ProtectedQueryScope,
  id: string
) {
  const keys =
    QUERY_KEYS.protected.forScope(scope);

  return useQuery({
    queryKey: keys.requests.detail(id),

    queryFn: ({ signal }) =>
      adminCollectionRequestService.detail(
        id,
        signal
      ),

    enabled:
      Boolean(scope.userId && id) &&
      scope.role === "admin",
  });
}

// =====================================
// Operator Collection Requests
// =====================================

export function useOperatorCollectionRequests(
  scope: ProtectedQueryScope,
  query?: OperatorCollectionRequestQuery
) {
  const keys =
    QUERY_KEYS.protected.forScope(scope);

  return useQuery({
    queryKey: keys.requests.list(query),

    queryFn: ({ signal }) =>
      operatorCollectionRequestService.list(
        query,
        signal
      ),

    enabled:
      Boolean(scope.userId) &&
      scope.role === "operator",
  });
}

export function useOperatorCollectionRequest(
  scope: ProtectedQueryScope,
  id: string
) {
  const keys =
    QUERY_KEYS.protected.forScope(scope);

  return useQuery({
    queryKey: keys.requests.detail(id),

    queryFn: ({ signal }) =>
      operatorCollectionRequestService.detail(
        id,
        signal
      ),

    enabled:
      Boolean(scope.userId && id) &&
      scope.role === "operator",
  });
}
