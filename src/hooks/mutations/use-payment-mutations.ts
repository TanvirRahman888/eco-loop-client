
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
  customerPaymentService,
} from "@/services/payment.service";

import type {
  InitiatePaymentInput,
} from "@/types/payment";

// =====================================
// Customer Payment Mutations
// =====================================

export function useCustomerPaymentMutations(
  scope: ProtectedQueryScope
) {
  const queryClient = useQueryClient();

  const keys =
    QUERY_KEYS.protected.forScope(scope);

  const initiate = useMutation({
    mutationFn: (
      input: InitiatePaymentInput
    ) => {
      if (
        !scope.userId ||
        scope.role !== "customer"
      ) {
        throw new ApiError({
          kind: "AUTHENTICATION",
          message: "Customer access is required.",
        });
      }

      return customerPaymentService.initiate(
        input
      );
    },

    onSettled: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: keys.payments.all,
        }),

        queryClient.invalidateQueries({
          queryKey: keys.requests.all,
        }),

        queryClient.invalidateQueries({
          queryKey: keys.dashboard.all,
        }),

        queryClient.invalidateQueries({
          queryKey: keys.notifications.all,
        }),
      ]);
    },

    retry: false,
  });

  return {
    initiate,
  };
}
