
"use client";

import { useQuery } from "@tanstack/react-query";

import {
  QUERY_KEYS,
  type ProtectedQueryScope,
} from "@/lib/query/query-keys";

import {
  adminUserService,
  adminOperatorService,
} from "@/services/user-management.service";

import type {
  ManagedUserListQuery,
  ActiveOperatorListQuery,
} from "@/types/user-management";

// =====================================
// Administrator User List Query
// =====================================

export function useAdminUsers(
  scope: ProtectedQueryScope,
  query?: ManagedUserListQuery
) {
  const keys =
    QUERY_KEYS.protected.forScope(scope);

  return useQuery({
    queryKey:
      keys.users.list(query),

    queryFn: ({ signal }) =>
      adminUserService.list(
        query,
        signal
      ),

    enabled:
      Boolean(scope.userId) &&
      scope.role === "admin",
  });
}

// =====================================
// Administrator User Detail Query
// =====================================

export function useAdminUser(
  scope: ProtectedQueryScope,
  id: string
) {
  const keys =
    QUERY_KEYS.protected.forScope(scope);

  return useQuery({
    queryKey:
      keys.users.detail(id),

    queryFn: ({ signal }) =>
      adminUserService.detail(
        id,
        signal
      ),

    enabled:
      Boolean(scope.userId && id) &&
      scope.role === "admin",
  });
}

// =====================================
// Active Operator List Query
// =====================================

export function useActiveOperators(
  scope: ProtectedQueryScope,
  query?: ActiveOperatorListQuery
) {
  const keys =
    QUERY_KEYS.protected.forScope(scope);

  return useQuery({
    queryKey:
      keys.operators.list(query),

    queryFn: ({ signal }) =>
      adminOperatorService.list(
        query,
        signal
      ),

    enabled:
      Boolean(scope.userId) &&
      scope.role === "admin",
  });
}
