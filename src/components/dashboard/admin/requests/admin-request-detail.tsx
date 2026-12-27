
"use client";

import { useRef } from "react";

import Link from "next/link";

import {
  ArrowLeft,
  RefreshCw,
  CircleAlert,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import { ErrorState } from "@/components/shared/error-state";

import {
  RequestDetailHeader,
} from "@/components/dashboard/requests/detail/request-detail-header";

import {
  RequestDetailSkeleton,
} from "@/components/dashboard/requests/detail/request-detail-skeleton";

import {
  RequestLifecycleTimeline,
} from "@/components/dashboard/requests/detail/request-lifecycle-timeline";

import {
  RequestWasteItems,
} from "@/components/dashboard/requests/detail/request-waste-items";

import {
  RequestPickupDetails,
} from "@/components/dashboard/requests/detail/request-pickup-details";

import {
  RequestParticipants,
} from "@/components/dashboard/requests/detail/request-participants";

import {
  RequestPricingSummary,
} from "@/components/dashboard/requests/detail/request-pricing-summary";

import {
  RequestCollectionDetails,
} from "@/components/dashboard/requests/detail/request-collection-details";

import {
  RequestRecyclingDetails,
} from "@/components/dashboard/requests/detail/request-recycling-details";

import {
  RequestOutcome,
} from "@/components/dashboard/requests/detail/request-outcome";

import {
  AdminRequestActions,
} from "@/components/dashboard/admin/requests/admin-request-actions";

import type {
  AdminActionSubmission,
} from "@/components/dashboard/admin/requests/admin-request-action-dialog";

import {
  useAdminCollectionRequest,
} from "@/hooks/queries/use-collection-requests";

import {
  useAdminCollectionRequestMutations,
} from "@/hooks/mutations/use-collection-request-mutations";

import { useAuth } from "@/hooks/use-auth";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import {
  isApiError,
} from "@/lib/api/errors";

import {
  isValidAdminRequestId,
  canPerformAdminAction,
  ADMIN_COLLECTION_SUCCESS_MESSAGES,
} from "@/lib/collection/admin-collection";

import {
  approveCollectionRequestSchema,
  rejectCollectionRequestSchema,
  reassignOperatorSchema,
  adminCancelCollectionRequestSchema,
} from "@/lib/validations/admin-collection.validation";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

import type {
  CollectionRequest,
} from "@/types/collection-request";

import { ROUTES } from "@/config/routes";

// =====================================
// Administrator Detail Props
// =====================================

interface AdminRequestDetailProps {
  id: string;
}

interface AdminRequestDetailContentProps {
  id: string;

  scope: ProtectedQueryScope;
}

// =====================================
// Back To Requests Button
// =====================================

function BackToRequestsButton() {
  return (
    <Button
      asChild
      variant="outline"
    >
      <Link href={ROUTES.admin.requests}>
        <ArrowLeft
          className="size-4"
          aria-hidden="true"
        />

        Back to Collection Requests
      </Link>
    </Button>
  );
}

// =====================================
// Basic Request Response Validation
// =====================================

function isValidRequestResponse(
  request: CollectionRequest | null | undefined,

  id: string
): request is CollectionRequest {
  return Boolean(
    request &&
      request._id === id &&
      request.customer &&
      request.pricing &&
      request.pickup &&
      request.schedule &&
      request.collectionDetails &&
      Array.isArray(request.items) &&
      Array.isArray(request.statusHistory) &&
      request.items.every(
        (item) =>
          Boolean(item && item.recycling)
      )
  );
}

// =====================================
// Administrator Request Detail Content
// =====================================

function AdminRequestDetailContent({
  id,

  scope,
}: AdminRequestDetailContentProps) {
  const query =
    useAdminCollectionRequest(
      scope,
      id
    );

  const {
    approve,

    reject,

    reassign,

    cancel,
  } = useAdminCollectionRequestMutations(
    scope
  );

  const mutationLock =
    useRef(false);

  const isMutationPending =
    approve.isPending ||
    reject.isPending ||
    reassign.isPending ||
    cancel.isPending;

  const state =
    resolveQueryState(query);

  // ===================================
  // Refresh Request Information
  // ===================================

  function refreshRequest() {
    if (
      query.isFetching ||
      isMutationPending ||
      mutationLock.current
    ) {
      return;
    }

    void query.refetch();
  }

  // ===================================
  // Refresh After Mutation Failure
  // ===================================

  function handleActionFailure() {
    void query.refetch();
  }

  // ===================================
  // Execute Administrator Action
  // ===================================

  async function handleAdminAction(
    submission: AdminActionSubmission
  ): Promise<void> {
    if (
      mutationLock.current ||
      isMutationPending ||
      query.isFetching ||
      query.isError
    ) {
      throw new Error(
        "Another operation is in progress. Refresh the request and try again."
      );
    }

    const request = query.data;

    if (
      !isValidRequestResponse(
        request,
        id
      )
    ) {
      throw new Error(
        "Collection request information is unavailable."
      );
    }

    if (
      !canPerformAdminAction(
        request,
        submission.action
      )
    ) {
      throw new Error(
        "This request is no longer eligible for the selected administrative action."
      );
    }

    mutationLock.current = true;

    try {
      switch (submission.action) {

        // =============================
        // Approve And Assign Operator
        // =============================

        case "approve": {
          const result =
            approveCollectionRequestSchema.safeParse(
              submission.input
            );

          if (!result.success) {
            throw new Error(
              result.error.issues[0]?.message ??
                "Invalid approval information."
            );
          }

          await approve.mutateAsync({
            id,

            input: result.data,
          });

          break;
        }

        // =============================
        // Reject Collection Request
        // =============================

        case "reject": {
          const result =
            rejectCollectionRequestSchema.safeParse(
              submission.input
            );

          if (!result.success) {
            throw new Error(
              result.error.issues[0]?.message ??
                "Invalid rejection information."
            );
          }

          await reject.mutateAsync({
            id,

            input: result.data,
          });

          break;
        }

        // =============================
        // Reassign Collection Operator
        // =============================

        case "reassign": {
          const result =
            reassignOperatorSchema.safeParse(
              submission.input
            );

          if (!result.success) {
            throw new Error(
              result.error.issues[0]?.message ??
                "Invalid reassignment information."
            );
          }

          if (
            result.data.operatorId ===
            request.operatorId
          ) {
            throw new Error(
              "Select a different collection operator."
            );
          }

          await reassign.mutateAsync({
            id,

            input: result.data,
          });

          break;
        }

        // =============================
        // Cancel Collection Request
        // =============================

        case "cancel": {
          const result =
            adminCancelCollectionRequestSchema.safeParse(
              submission.input
            );

          if (!result.success) {
            throw new Error(
              result.error.issues[0]?.message ??
                "Invalid cancellation information."
            );
          }

          await cancel.mutateAsync({
            id,

            input: result.data,
          });

          break;
        }
      }

      toast.success(
        ADMIN_COLLECTION_SUCCESS_MESSAGES[
          submission.action
        ]
      );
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
    (
      query.error.status === 401 ||
      query.error.status === 403 ||
      query.error.status === 404
    )
  ) {
    return (
      <ErrorState
        title="Collection request unavailable"
        description="The request could not be found or your current session does not have permission to access it."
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
        description="Collection request information will load when a connection becomes available."
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              type="button"
              disabled={query.isFetching}
              onClick={refreshRequest}
            >
              <RefreshCw
                className="size-4"
                aria-hidden="true"
              />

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
        title="Unable to load collection request"
        description={state.message}
        action={
          <div className="flex flex-wrap justify-center gap-3">
            <Button
              type="button"
              disabled={
                !state.canRetry ||
                query.isFetching
              }
              onClick={refreshRequest}
            >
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
        description="No collection request information was returned."
        action={<BackToRequestsButton />}
      />
    );
  }

  const request = state.data;

  // ===================================
  // Request Response Integrity
  // ===================================

  if (
    !isValidRequestResponse(
      request,
      id
    )
  ) {
    return (
      <ErrorState
        title="Invalid request information"
        description="The collection request information could not be safely displayed."
        action={<BackToRequestsButton />}
      />
    );
  }

  const actionsDisabled =
    query.isFetching ||
    query.isError ||
    isMutationPending;

  // ===================================
  // Administrator Detail Interface
  // ===================================

  return (
    <div className="min-w-0 space-y-6">

      {/* Request Header */}

      <RequestDetailHeader
        request={request}
        backHref={ROUTES.admin.requests}
        backLabel="Back to Collection Requests"
        isRefreshing={
          query.isFetching ||
          isMutationPending
        }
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
              <p className="text-sm font-medium">
                Unable to refresh request
              </p>

              <p className="text-xs leading-relaxed text-muted-foreground">
                Previously loaded information
                is displayed. Administrative
                actions are temporarily disabled.
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={
              query.isFetching ||
              isMutationPending
            }
            onClick={refreshRequest}
          >
            Retry
          </Button>
        </div>
      )}

      {/* Rejection Or Cancellation Outcome */}

      <RequestOutcome request={request} />

      {/* Main Collection Request Layout */}

      <div
        className="
          grid min-w-0 items-start gap-6
          xl:grid-cols-[minmax(0,1fr)_360px]
        "
      >
        {/* Main Information */}

        <div className="min-w-0 space-y-6">

          <RequestParticipants
            request={request}
            showCustomer
            showOperator
          />

          <RequestPickupDetails
            request={request}
          />

          <RequestWasteItems
            items={request.items}
          />

          <RequestCollectionDetails
            request={request}
          />

          <RequestRecyclingDetails
            request={request}
          />
        </div>

        {/* Administration Sidebar */}

        <div className="min-w-0 space-y-6">

          <AdminRequestActions
            request={request}
            scope={scope}
            disabled={actionsDisabled}
            onConfirm={handleAdminAction}
            onFailure={handleActionFailure}
          />

          <RequestPricingSummary
            request={request}
          />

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
// Protected Administrator Request Detail
// =====================================

export function AdminRequestDetail({
  id,
}: AdminRequestDetailProps) {
  const {
    user,

    scope,

    isAuthenticated,

    isLoading,
  } = useAuth();

  if (isLoading) {
    return <RequestDetailSkeleton />;
  }

  if (
    !isAuthenticated ||
    !user ||
    !scope ||
    user.role !== "admin" ||
    scope.role !== "admin" ||
    scope.userId !== user.userId
  ) {
    return (
      <ErrorState
        title="Administrator account required"
        description="A verified administrator account is required to access collection request details."
      />
    );
  }

  if (!isValidAdminRequestId(id)) {
    return (
      <ErrorState
        title="Invalid collection request"
        description="The supplied collection request identifier is invalid."
        action={<BackToRequestsButton />}
      />
    );
  }

  const normalizedId =
    id.toLowerCase();

  return (
    <AdminRequestDetailContent
      key={`${scope.role}:${scope.userId}:${normalizedId}`}
      scope={scope}
      id={normalizedId}
    />
  );
}
