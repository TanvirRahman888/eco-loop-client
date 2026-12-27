"use client";

import { useRef } from "react";

import Link from "next/link";

import { ArrowLeft, RefreshCw, CircleAlert } from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import { ErrorState } from "@/components/shared/error-state";

import { RequestDetailHeader } from "@/components/dashboard/requests/detail/request-detail-header";

import { RequestDetailSkeleton } from "@/components/dashboard/requests/detail/request-detail-skeleton";

import { RequestLifecycleTimeline } from "@/components/dashboard/requests/detail/request-lifecycle-timeline";

import { RequestWasteItems } from "@/components/dashboard/requests/detail/request-waste-items";

import { RequestPickupDetails } from "@/components/dashboard/requests/detail/request-pickup-details";

import { RequestParticipants } from "@/components/dashboard/requests/detail/request-participants";

import { RequestPricingSummary } from "@/components/dashboard/requests/detail/request-pricing-summary";

import { RequestCollectionDetails } from "@/components/dashboard/requests/detail/request-collection-details";

import { RequestRecyclingDetails } from "@/components/dashboard/requests/detail/request-recycling-details";

import { RequestOutcome } from "@/components/dashboard/requests/detail/request-outcome";

import { OperatorRequestActions } from "@/components/dashboard/operator/requests/operator-request-actions";

import { useOperatorCollectionRequest } from "@/hooks/queries/use-collection-requests";

import { useOperatorCollectionRequestMutations } from "@/hooks/mutations/use-collection-request-mutations";

import { useAuth } from "@/hooks/use-auth";

import { resolveQueryState } from "@/lib/query/query-state";

import { isApiError } from "@/lib/api/errors";

import { isValidCollectionRequestId } from "@/lib/collection/collection-detail";

import {
  isAssignedOperator,
  canSchedulePickup,
  canRecordCollection,
} from "@/lib/collection/operator-collection";

import {
  scheduleCollectionRequestSchema,
  createCollectWasteSchema,
} from "@/lib/validations/operator-collection.validation";

import type { ProtectedQueryScope } from "@/lib/query/query-keys";

import type {
  ScheduleCollectionRequestInput,
  CollectWasteInput,
} from "@/types/collection-request";

import { ROUTES } from "@/config/routes";

import {
  canConfirmFinalFee,
  canProcessRecycling,
  canCompleteRequest,
} from "@/lib/collection/operator-recycling";

import {
  createProcessRecyclingSchema,
  completeCollectionRequestSchema,
} from "@/lib/validations/operator-recycling.validation";

import type {
  ProcessRecyclingInput,
  CompleteCollectionRequestInput,
} from "@/types/recycling";

// =====================================
// Request Detail Properties
// =====================================

interface OperatorRequestDetailProps {
  id: string;
}

interface OperatorRequestDetailContentProps {
  id: string;

  scope: ProtectedQueryScope;
}

// =====================================
// Back To Assigned Requests Button
// =====================================

function BackToRequestsButton() {
  return (
    <Button asChild variant="outline">
      <Link href={ROUTES.operator.requests}>
        <ArrowLeft className="size-4" aria-hidden="true" />
        Back to Assigned Requests
      </Link>
    </Button>
  );
}

// =====================================
// Authenticated Operator Request Detail
// =====================================

function OperatorRequestDetailContent({
  id,
  scope,
}: OperatorRequestDetailContentProps) {
  const query = useOperatorCollectionRequest(scope, id);

  const { schedule, collect, confirmFee, processRecycling, complete } =
    useOperatorCollectionRequestMutations(scope);

  const mutationLock = useRef(false);

  const isMutationPending =
    schedule.isPending ||
    collect.isPending ||
    confirmFee.isPending ||
    processRecycling.isPending ||
    complete.isPending;

  const state = resolveQueryState(query);

  // ===================================
  // Refresh Request
  // ===================================

  function refreshRequest() {
    if (query.isFetching || isMutationPending || mutationLock.current) {
      return;
    }

    void query.refetch();
  }

  // ===================================
  // Refresh After Failed Mutation
  // ===================================

  function handleActionFailure() {
    void query.refetch();
  }

  // ===================================
  // Schedule Collection Request
  // ===================================

  async function handleSchedule(
    input: ScheduleCollectionRequestInput,
  ): Promise<void> {
    if (
      mutationLock.current ||
      isMutationPending ||
      query.isFetching ||
      query.isError
    ) {
      throw new Error(
        "Another operation is in progress. Refresh the request and try again.",
      );
    }

    const request = query.data;

    if (
      !request ||
      request._id !== id ||
      !canSchedulePickup(request, scope.userId)
    ) {
      throw new Error(
        "This request is no longer eligible for pickup scheduling.",
      );
    }

    const result = scheduleCollectionRequestSchema.safeParse(input);

    if (!result.success) {
      throw new Error(
        result.error.issues[0]?.message ?? "Invalid pickup schedule.",
      );
    }

    mutationLock.current = true;

    try {
      await schedule.mutateAsync({
        id,

        input: result.data,
      });

      toast.success("Pickup scheduled successfully.");
    } finally {
      mutationLock.current = false;
    }
  }

  // ===================================
  // Record Actual Waste Collection
  // ===================================

  async function handleCollect(input: CollectWasteInput): Promise<void> {
    if (
      mutationLock.current ||
      isMutationPending ||
      query.isFetching ||
      query.isError
    ) {
      throw new Error(
        "Another operation is in progress. Refresh the request and try again.",
      );
    }

    const request = query.data;

    if (
      !request ||
      request._id !== id ||
      !canRecordCollection(request, scope.userId)
    ) {
      throw new Error(
        "This request is no longer eligible for recording waste collection.",
      );
    }

    const result = createCollectWasteSchema(request).safeParse(input);

    if (!result.success) {
      throw new Error(
        result.error.issues[0]?.message ??
          "Invalid waste collection information.",
      );
    }

    mutationLock.current = true;

    try {
      await collect.mutateAsync({
        id,

        input: result.data,
      });

      toast.success("Waste collection recorded successfully.");
    } finally {
      mutationLock.current = false;
    }
  }

  // ===================================
  // Confirm Final Collection Fee
  // ===================================

  async function handleConfirmFee(): Promise<void> {
    if (
      mutationLock.current ||
      isMutationPending ||
      query.isFetching ||
      query.isError
    ) {
      throw new Error(
        "Another operation is in progress. Refresh the request and try again.",
      );
    }

    const request = query.data;

    if (
      !request ||
      request._id !== id ||
      !canConfirmFinalFee(request, scope.userId)
    ) {
      throw new Error(
        "This request is no longer eligible for final fee confirmation.",
      );
    }

    mutationLock.current = true;

    try {
      await confirmFee.mutateAsync(id);

      toast.success("Final collection fee confirmed successfully.");
    } finally {
      mutationLock.current = false;
    }
  }

  // ===================================
  // Process Waste Recycling
  // ===================================

  async function handleProcessRecycling(
    input: ProcessRecyclingInput,
  ): Promise<void> {
    if (
      mutationLock.current ||
      isMutationPending ||
      query.isFetching ||
      query.isError
    ) {
      throw new Error(
        "Another operation is in progress. Refresh the request and try again.",
      );
    }

    const request = query.data;

    if (
      !request ||
      request._id !== id ||
      !canProcessRecycling(request, scope.userId)
    ) {
      throw new Error(
        "This request is no longer eligible for recycling processing.",
      );
    }

    const result = createProcessRecyclingSchema(request).safeParse(input);

    if (!result.success) {
      throw new Error(
        result.error.issues[0]?.message ?? "Invalid recycling information.",
      );
    }

    mutationLock.current = true;

    try {
      await processRecycling.mutateAsync({
        id,

        input: result.data,
      });

      toast.success("Waste recycling processed successfully.");
    } finally {
      mutationLock.current = false;
    }
  }

  // ===================================
  // Complete Collection Request
  // ===================================

  async function handleComplete(
    input: CompleteCollectionRequestInput,
  ): Promise<void> {
    if (
      mutationLock.current ||
      isMutationPending ||
      query.isFetching ||
      query.isError
    ) {
      throw new Error(
        "Another operation is in progress. Refresh the request and try again.",
      );
    }

    const request = query.data;

    if (
      !request ||
      request._id !== id ||
      !canCompleteRequest(request, scope.userId)
    ) {
      throw new Error("This request is no longer eligible for completion.");
    }

    const result = completeCollectionRequestSchema.safeParse(input);

    if (!result.success) {
      throw new Error(
        result.error.issues[0]?.message ?? "Invalid completion information.",
      );
    }

    mutationLock.current = true;

    try {
      await complete.mutateAsync({
        id,

        input: result.data,
      });

      toast.success("Collection request completed successfully.");
    } finally {
      mutationLock.current = false;
    }
  }

  // ===================================
  // Initial Loading
  // ===================================

  if (state.status === "loading") {
    return <RequestDetailSkeleton />;
  }

  // ===================================
  // Inaccessible Request
  // ===================================

  if (
    query.isError &&
    isApiError(query.error) &&
    (query.error.status === 401 ||
      query.error.status === 403 ||
      query.error.status === 404)
  ) {
    return (
      <ErrorState
        title="Collection request unavailable"
        description="This request could not be found or is not assigned to your operator account."
        action={<BackToRequestsButton />}
      />
    );
  }

  // ===================================
  // Pending Connection
  // ===================================

  if (state.status === "pending") {
    return (
      <ErrorState
        title="Waiting for connection"
        description="Assigned request details will load when a connection becomes available."
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              type="button"
              disabled={query.isFetching}
              onClick={refreshRequest}
            >
              <RefreshCw className="size-4" aria-hidden="true" />
              Try Again
            </Button>

            <BackToRequestsButton />
          </div>
        }
      />
    );
  }

  // ===================================
  // Initial API Error
  // ===================================

  if (state.status === "error") {
    return (
      <ErrorState
        title="Unable to load request details"
        description={state.message}
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              type="button"
              disabled={!state.canRetry || query.isFetching}
              onClick={refreshRequest}
            >
              <RefreshCw className="size-4" aria-hidden="true" />
              Try Again
            </Button>

            <BackToRequestsButton />
          </div>
        }
      />
    );
  }

  // ===================================
  // Empty Response
  // ===================================

  if (state.status === "empty") {
    return (
      <ErrorState
        title="Request information unavailable"
        description="No assigned collection request information was returned."
        action={<BackToRequestsButton />}
      />
    );
  }

  const request = state.data;

  // ===================================
  // Response Integrity And Ownership
  // ===================================

  if (
    !request ||
    request._id !== id ||
    !isAssignedOperator(request, scope.userId) ||
    !request.pricing ||
    !request.pickup ||
    !request.schedule ||
    !request.customer ||
    !request.collectionDetails ||
    !Array.isArray(request.items) ||
    !Array.isArray(request.statusHistory) ||
    request.items.some((item) => !item || !item.recycling)
  ) {
    return (
      <ErrorState
        title="Invalid request information"
        description="The returned collection request information could not be safely displayed."
        action={<BackToRequestsButton />}
      />
    );
  }

  const actionsDisabled =
    query.isFetching || query.isError || isMutationPending;

  // ===================================
  // Operator Request Detail Interface
  // ===================================

  return (
    <div className="min-w-0 space-y-6">
      {/* Request Header */}

      <RequestDetailHeader
        request={request}
        backHref={ROUTES.operator.requests}
        backLabel="Back to Assigned Requests"
        isRefreshing={query.isFetching || isMutationPending}
        onRefresh={refreshRequest}
      />

      {/* Background Refresh Error */}

      {state.refreshError && (
        <div
          role="alert"
          className="
            flex flex-wrap items-center
            justify-between gap-3
            rounded-xl border
            border-amber-500/25
            bg-warning-muted p-4
          "
        >
          <div className="flex items-start gap-3">
            <CircleAlert
              className="mt-0.5 size-5 shrink-0 text-warning"
              aria-hidden="true"
            />

            <div className="space-y-1">
              <p className="text-sm font-medium">Unable to refresh request</p>

              <p className="text-xs text-muted-foreground">
                Previously loaded information is displayed. Operational actions
                are temporarily disabled.
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={query.isFetching || isMutationPending}
            onClick={refreshRequest}
          >
            Retry
          </Button>
        </div>
      )}

      {/* Request Outcome */}

      <RequestOutcome request={request} />

      {/* Main Request Details */}

      <div className="grid min-w-0 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        {/* Primary Information */}

        <div className="min-w-0 space-y-6">
          <RequestPickupDetails request={request} />

          <RequestParticipants
            request={request}
            showCustomer
            showOperator={false}
          />

          <RequestWasteItems items={request.items} />

          <RequestCollectionDetails request={request} />

          <RequestRecyclingDetails request={request} />
        </div>

        {/* Operational Sidebar */}

        <div className="min-w-0 space-y-6">
          <OperatorRequestActions
            request={request}
            scope={scope}
            disabled={actionsDisabled}
            onSchedule={handleSchedule}
            onCollect={handleCollect}
            onConfirmFee={handleConfirmFee}
            onProcessRecycling={handleProcessRecycling}
            onComplete={handleComplete}
            onFailure={handleActionFailure}
          />

          <RequestPricingSummary request={request} />

          <RequestLifecycleTimeline
            history={request.statusHistory}
            currentStatus={request.status}
          />
        </div>
      </div>
    </div>
  );
}

// =====================================
// Protected Operator Request Detail
// =====================================

export function OperatorRequestDetail({ id }: OperatorRequestDetailProps) {
  const {
    user,

    scope,

    isAuthenticated,

    isLoading,
  } = useAuth();

  // ===================================
  // Authentication Loading
  // ===================================

  if (isLoading) {
    return <RequestDetailSkeleton />;
  }

  // ===================================
  // Operator Authentication
  // ===================================

  if (
    !isAuthenticated ||
    !user ||
    !scope ||
    user.role !== "operator" ||
    scope.role !== "operator" ||
    scope.userId !== user.userId
  ) {
    return (
      <ErrorState
        title="Operator account required"
        description="A verified operator account is required to access assigned request details."
      />
    );
  }

  // ===================================
  // Request Identifier Validation
  // ===================================

  if (!isValidCollectionRequestId(id)) {
    return (
      <ErrorState
        title="Invalid collection request"
        description="The supplied collection request identifier is invalid."
        action={<BackToRequestsButton />}
      />
    );
  }

  const normalizedId = id.toLowerCase();

  return (
    <OperatorRequestDetailContent
      key={`${scope.role}:${scope.userId}:${normalizedId}`}
      scope={scope}
      id={normalizedId}
    />
  );
}
