
"use client";

import Link from "next/link";

import {
  ArrowLeft,
  RefreshCw,
  CircleAlert,
  ShieldCheck,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import {
  ErrorState,
} from "@/components/shared/error-state";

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
  RequestDetailSection,
} from "@/components/dashboard/requests/detail/request-detail-section";

import {
  RequestOutcome,
} from "@/components/dashboard/requests/detail/request-outcome";

import {
  CancelRequestDialog,
} from "@/components/dashboard/customer/requests/cancel-request-dialog";

import {
  CustomerPaymentAction,
} from "@/components/dashboard/customer/payments/customer-payment-action";

import {
  useCustomerCollectionRequest,
} from "@/hooks/queries/use-collection-requests";

import {
  useCustomerCollectionRequestMutations,
} from "@/hooks/mutations/use-collection-request-mutations";

import { useAuth } from "@/hooks/use-auth";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import {
  isApiError,
} from "@/lib/api/errors";

import {
  isValidCollectionRequestId,
  canCancelCollectionRequest,
  isTerminalRequestStatus,
} from "@/lib/collection/collection-detail";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

import type {
  CancelCollectionRequestInput,
} from "@/types/collection-request";

import { ROUTES } from "@/config/routes";

// =====================================
// Request Detail Properties
// =====================================

interface CustomerRequestDetailProps {
  id: string;
}

// =====================================
// Authenticated Request Detail Properties
// =====================================

interface CustomerRequestDetailContentProps {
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
      <Link href={ROUTES.customer.requests}>
        <ArrowLeft
          className="size-4"
          aria-hidden="true"
        />

        Back to My Requests
      </Link>
    </Button>
  );
}

// =====================================
// Authenticated Request Detail Content
// =====================================

function CustomerRequestDetailContent({
  id,

  scope,
}: CustomerRequestDetailContentProps) {
  const query =
    useCustomerCollectionRequest(
      scope,

      id
    );

  const { cancel } =
    useCustomerCollectionRequestMutations(
      scope
    );

  const state =
    resolveQueryState(query);

  // ===================================
  // Refresh Request
  // ===================================

  function refreshRequest() {
    if (
      query.isFetching ||
      cancel.isPending
    ) {
      return;
    }

    void query.refetch();
  }

  // ===================================
  // Cancel Collection Request
  // ===================================

  async function handleCancellation(
    input: CancelCollectionRequestInput
  ): Promise<void> {
    const request =
      query.data;

    if (
      !request ||
      request.customerId !== scope.userId ||
      !canCancelCollectionRequest(request)
    ) {
      throw new Error(
        "This request is no longer eligible for cancellation."
      );
    }

    await cancel.mutateAsync({
      id,

      input,
    });

    toast.success(
      "Collection request cancelled successfully."
    );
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
        description="This request could not be found or is not accessible from your account."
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
        description="Request details will load when a connection becomes available."
        action={
          <Button
            type="button"
            disabled={query.isFetching}
            onClick={refreshRequest}
          >
            <RefreshCw className="size-4" />

            Try Again
          </Button>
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
              disabled={!state.canRetry}
              onClick={refreshRequest}
            >
              <RefreshCw className="size-4" />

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

  const request =
    state.data;

  // ===================================
  // Response Integrity Check
  // ===================================

  if (
    !request ||
    request._id !== id ||
    request.customerId !== scope.userId ||
    !request.pricing ||
    !request.pickup ||
    !request.schedule ||
    !request.customer ||
    !request.collectionDetails ||
    !Array.isArray(request.items) ||
    !Array.isArray(request.statusHistory)
  ) {
    return (
      <ErrorState
        title="Invalid request information"
        description="The returned request information could not be safely displayed."
        action={<BackToRequestsButton />}
      />
    );
  }

  const canCancel =
    canCancelCollectionRequest(request);

  const isTerminal =
    isTerminalRequestStatus(
      request.status
    );

  // ===================================
  // Payment Section Visibility
  // ===================================

  const showPaymentSection =
    request.status === "COLLECTED" ||
    request.status === "AWAITING_PAYMENT" ||
    request.status === "PAID" ||
    request.status === "COMPLETED" ||
    request.paymentStatus === "PENDING" ||
    request.paymentStatus === "FAILED" ||
    request.paymentStatus === "PAID";

  // ===================================
  // Disable Payment On Stale Request
  // ===================================

  const paymentDisabled =
    query.isFetching ||
    query.isError ||
    cancel.isPending ||
    Boolean(state.refreshError);

  // ===================================
  // Request Detail Interface
  // ===================================

  return (
    <div className="min-w-0 space-y-6">

      {/* Request Header */}

      <RequestDetailHeader
        request={request}
        backHref={
          ROUTES.customer.requests
        }
        backLabel="Back to My Requests"
        isRefreshing={
          query.isFetching ||
          cancel.isPending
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

              <p className="text-xs text-muted-foreground">
                Previously loaded information
                is currently displayed.
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={
              query.isFetching ||
              cancel.isPending
            }
            onClick={refreshRequest}
          >
            Retry
          </Button>
        </div>
      )}

      {/* Rejected, Cancelled Or Completed Outcome */}

      <RequestOutcome
        request={request}
      />

      {/* Main Request Details */}

      <div className="grid min-w-0 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">

        {/* Primary Information */}

        <div className="min-w-0 space-y-6">

          <RequestWasteItems
            items={request.items}
          />

          <RequestPickupDetails
            request={request}
          />

          <RequestParticipants
            request={request}
          />

          <RequestCollectionDetails
            request={request}
          />

          <RequestRecyclingDetails
            request={request}
          />

        </div>

        {/* Request Sidebar */}

        <div className="min-w-0 space-y-6">

          {/* Pricing */}

          <RequestPricingSummary
            request={request}
          />

          {/* Customer Payment */}

          {showPaymentSection && (
            <CustomerPaymentAction
              request={request}
              scope={scope}
              disabled={
                paymentDisabled
              }
            />
          )}

          {/* Request Management */}

          {!isTerminal && (
            <RequestDetailSection
              id="request-actions-heading"
              title="Request management"
              description="Available actions for this request"
              icon={<ShieldCheck />}
            >
              {canCancel ? (
                <div className="space-y-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    You can cancel this
                    request before collection,
                    provided no payment
                    has been initiated.
                  </p>

                  <CancelRequestDialog
                    requestNumber={
                      request.requestNumber
                    }
                    disabled={
                      query.isFetching ||
                      query.isError ||
                      cancel.isPending
                    }
                    onConfirm={
                      handleCancellation
                    }
                    onFailure={() => {
                      void query.refetch();
                    }}
                  />
                </div>
              ) : (
                <p className="rounded-xl bg-muted/40 p-4 text-sm leading-relaxed text-muted-foreground">
                  Cancellation is not available
                  in the current request or
                  payment status.
                </p>
              )}
            </RequestDetailSection>
          )}

          {/* Lifecycle History */}

          <RequestLifecycleTimeline
            history={
              request.statusHistory
            }
            currentStatus={
              request.status
            }
          />

        </div>
      </div>
    </div>
  );
}

// =====================================
// Protected Customer Request Detail
// =====================================

export function CustomerRequestDetail({
  id,
}: CustomerRequestDetailProps) {
  const {
    user,

    scope,

    isAuthenticated,

    isLoading,
  } = useAuth();

  if (isLoading) {
    return <RequestDetailSkeleton />;
  }

  // ===================================
  // Customer Authentication
  // ===================================

  if (
    !isAuthenticated ||
    !user ||
    !scope ||
    user.role !== "customer" ||
    scope.role !== "customer" ||
    scope.userId !== user.userId
  ) {
    return (
      <ErrorState
        title="Customer account required"
        description="A verified customer account is required to access request details."
      />
    );
  }

  // ===================================
  // Request ID Validation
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

  const normalizedId =
    id.toLowerCase();

  return (
    <CustomerRequestDetailContent
      key={`${scope.userId}:${normalizedId}`}
      scope={scope}
      id={normalizedId}
    />
  );
}
