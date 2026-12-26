
"use client";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  QUERY_KEYS,
  type ProtectedQueryScope,
} from "@/lib/query/query-keys";

import { ApiError } from "@/lib/api/errors";

import {
  adminUserService,
  adminOperatorService,
} from "@/services/user-management.service";

import type {
  CreateOperatorInput,
  UpdateAccountStatusInput,
} from "@/types/user-management";

// =====================================
// Administrator Scope Validation
// =====================================

function requireAdminScope(
  scope: ProtectedQueryScope
): void {
  if (
    !scope.userId ||
    scope.role !== "admin"
  ) {
    throw new ApiError({
      kind: "AUTHENTICATION",
      message:
        "Administrator access is required.",
    });
  }
}

// =====================================
// User Management Mutations
// =====================================

export function useUserManagementMutations(
  scope: ProtectedQueryScope
) {
  const queryClient = useQueryClient();

  const keys =
    QUERY_KEYS.protected.forScope(scope);

  // ===================================
  // Shared Cache Invalidation
  // ===================================

  async function invalidateUserManagement() {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: keys.users.all,
      }),

      queryClient.invalidateQueries({
        queryKey: keys.operators.all,
      }),

      queryClient.invalidateQueries({
        queryKey: keys.dashboard.all,
      }),
    ]);
  }

  // ===================================
  // Update Account Status
  // ===================================

  const updateStatus = useMutation({
    mutationFn: ({
      id,
      input,
    }: {
      id: string;
      input: UpdateAccountStatusInput;
    }) => {
      requireAdminScope(scope);

      return adminUserService.updateStatus(
        id,
        input
      );
    },

    onSuccess: async (result) => {
      if (
        result.accountStatus === "INACTIVE"
      ) {
        const affectedUserKey =
          QUERY_KEYS.protected.user(
            result.userId
          );

        await queryClient.cancelQueries({
          queryKey: affectedUserKey,
        });

        queryClient.removeQueries({
          queryKey: affectedUserKey,
        });
      }

      await invalidateUserManagement();
    },

    retry: false,
  });

  // ===================================
  // Create Operator
  // ===================================

  const createOperator = useMutation({
    mutationFn: (
      input: CreateOperatorInput
    ) => {
      requireAdminScope(scope);

      return adminOperatorService.create(
        input
      );
    },

    onSettled:
      invalidateUserManagement,

    retry: false,

    gcTime: 0,
  });

  return {
    updateStatus,
    createOperator,
  };
}
