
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
  customerCollectionRequestService,
  adminCollectionRequestService,
  operatorCollectionRequestService,
} from "@/services/collection-request.service";

import type { UserRole } from "@/types/status";

import type {
  CollectionRequest,
  CreateCollectionRequestInput,
  CancelCollectionRequestInput,
  ApproveCollectionRequestInput,
  RejectCollectionRequestInput,
  ReassignOperatorInput,
  ScheduleCollectionRequestInput,
  CollectWasteInput,
} from "@/types/collection-request";

import type {
  ProcessRecyclingInput,
  CompleteCollectionRequestInput,
} from "@/types/recycling";

// =====================================
// Mutation Variables
// =====================================

interface RequestActionInput<TInput> {
  id: string;

  input: TInput;
}

// =====================================
// Role Validation
// =====================================

function requireRole(
  scope: ProtectedQueryScope,
  role: UserRole
): void {
  if (
    !scope.userId ||
    scope.role !== role
  ) {
    throw new ApiError({
      kind: "AUTHENTICATION",
      message: `${role} access is required.`,
    });
  }
}

// =====================================
// Shared Request Mutation Hook
// =====================================

function useRequestMutation<TVariables>(
  scope: ProtectedQueryScope,
  role: UserRole,
  mutationFn: (
    variables: TVariables
  ) => Promise<CollectionRequest>
) {
  const queryClient = useQueryClient();

  const keys =
    QUERY_KEYS.protected.forScope(scope);

  async function invalidateRelatedQueries() {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey: keys.requests.all,
      }),

      queryClient.invalidateQueries({
        queryKey: keys.dashboard.all,
      }),

      queryClient.invalidateQueries({
        queryKey: keys.notifications.all,
      }),

      queryClient.invalidateQueries({
        queryKey: keys.payments.all,
      }),
    ]);
  }

  return useMutation({
    mutationFn: (variables: TVariables) => {
      requireRole(scope, role);

      return mutationFn(variables);
    },

    onSuccess: invalidateRelatedQueries,

    retry: false,
  });
}

// =====================================
// Shared Request Action Mutation
// =====================================

function useRequestAction<TInput>(
  scope: ProtectedQueryScope,
  role: UserRole,
  action: (
    id: string,
    input: TInput
  ) => Promise<CollectionRequest>
) {
  return useRequestMutation<
    RequestActionInput<TInput>
  >(
    scope,
    role,
    ({ id, input }) => action(id, input)
  );
}

// =====================================
// Customer Collection Request Mutations
// =====================================

export function useCustomerCollectionRequestMutations(
  scope: ProtectedQueryScope
) {
  const create =
    useRequestMutation<CreateCollectionRequestInput>(
      scope,
      "customer",
      customerCollectionRequestService.create
    );

  const cancel =
    useRequestAction<CancelCollectionRequestInput>(
      scope,
      "customer",
      customerCollectionRequestService.cancel
    );

  return {
    create,
    cancel,
  };
}

// =====================================
// Administrator Collection Request Mutations
// =====================================

export function useAdminCollectionRequestMutations(
  scope: ProtectedQueryScope
) {
  const approve =
    useRequestAction<ApproveCollectionRequestInput>(
      scope,
      "admin",
      adminCollectionRequestService.approve
    );

  const reject =
    useRequestAction<RejectCollectionRequestInput>(
      scope,
      "admin",
      adminCollectionRequestService.reject
    );

  const reassign =
    useRequestAction<ReassignOperatorInput>(
      scope,
      "admin",
      adminCollectionRequestService.reassign
    );

  const cancel =
    useRequestAction<CancelCollectionRequestInput>(
      scope,
      "admin",
      adminCollectionRequestService.cancel
    );

  return {
    approve,
    reject,
    reassign,
    cancel,
  };
}

// =====================================
// Operator Collection Request Mutations
// =====================================

export function useOperatorCollectionRequestMutations(
  scope: ProtectedQueryScope
) {
  const schedule =
    useRequestAction<ScheduleCollectionRequestInput>(
      scope,
      "operator",
      operatorCollectionRequestService.schedule
    );

  const collect =
    useRequestAction<CollectWasteInput>(
      scope,
      "operator",
      operatorCollectionRequestService.collect
    );

  const confirmFee =
    useRequestMutation<string>(
      scope,
      "operator",
      (id) =>
        operatorCollectionRequestService.confirmFee(id)
    );

  const processRecycling =
    useRequestAction<ProcessRecyclingInput>(
      scope,
      "operator",
      operatorCollectionRequestService.processRecycling
    );

  const complete =
    useRequestAction<CompleteCollectionRequestInput>(
      scope,
      "operator",
      operatorCollectionRequestService.complete
    );

  return {
    schedule,
    collect,
    confirmFee,
    processRecycling,
    complete,
  };
}
