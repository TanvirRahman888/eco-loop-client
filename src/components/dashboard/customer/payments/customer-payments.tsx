
"use client";

import { useState } from "react";

import Link from "next/link";

import {
  useQueryClient,
} from "@tanstack/react-query";

import {
  ReceiptText,
  RefreshCw,
  RotateCcw,
  CircleAlert,
  ClipboardList,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  EmptyState,
} from "@/components/shared/empty-state";

import {
  ErrorState,
} from "@/components/shared/error-state";

import {
  ResourcePagination,
} from "@/components/public/resource-pagination";

import {
  CustomerPaymentHeader,
} from "@/components/dashboard/customer/payments/customer-payment-header";

import {
  CustomerPaymentStats,
} from "@/components/dashboard/customer/payments/customer-payment-stats";

import {
  CustomerPaymentFiltersPanel,
} from "@/components/dashboard/customer/payments/customer-payment-filters";

import {
  CustomerPaymentList,
} from "@/components/dashboard/customer/payments/customer-payment-list";

import {
  CustomerPaymentListSkeleton,
  CustomerPaymentManagementSkeleton,
} from "@/components/dashboard/customer/payments/customer-payment-skeleton";

import {
  useCustomerPayments,
} from "@/hooks/queries/use-payments";

import {
  useDebouncedValue,
} from "@/hooks/use-debounced-value";

import {
  useAuth,
} from "@/hooks/use-auth";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import {
  isApiError,
} from "@/lib/api/errors";

import {
  formatNumber,
} from "@/lib/formatters";

import { ROUTES } from "@/config/routes";

import {
  QUERY_KEYS,
  type ProtectedQueryScope,
} from "@/lib/query/query-keys";

import {
  CUSTOMER_PAYMENT_LIMITS,
  createDefaultCustomerPaymentFilters,
  buildCustomerPaymentQuery,
  validateCustomerPaymentFilters,
  hasCustomerPaymentFilters,
  isValidCustomerPayment,
  type CustomerPaymentFilters,
} from "@/lib/payments/customer-payment-management";

// =====================================
// Customer Payment Results Properties
// =====================================

interface CustomerPaymentResultsProps {
  scope: ProtectedQueryScope;

  filters: CustomerPaymentFilters;

  onPageChange: (page: number) => void;

  onResetFilters: () => void;
}

// =====================================
// Protected Customer Payment Results
// =====================================

function CustomerPaymentResults({
  scope,

  filters,

  onPageChange,

  onResetFilters,
}: CustomerPaymentResultsProps) {
  const query =
    useCustomerPayments(
      scope,

      buildCustomerPaymentQuery(filters)
    );

  const state =
    resolveQueryState(query);

  const hasFilters =
    hasCustomerPaymentFilters(filters);

  // ===================================
  // Refresh Payment History
  // ===================================

  function refreshPayments() {
    if (query.isFetching) {
      return;
    }

    void query.refetch();
  }

  // ===================================
  // Change Results Page
  // ===================================

  function changePage(page: number) {
    if (
      query.isFetching ||
      query.isError ||
      !Number.isSafeInteger(page) ||
      page < 1 ||
      page >
        CUSTOMER_PAYMENT_LIMITS.maxPage ||
      state.status !== "success" ||
      page >
        state.data.pagination.totalPages
    ) {
      return;
    }

    onPageChange(page);
  }

  // ===================================
  // Authorization Failure
  // ===================================

  if (
    query.isError &&
    isApiError(query.error) &&
    (
      query.error.status === 401 ||
      query.error.status === 403
    )
  ) {
    return (
      <ErrorState
        title="Customer access required"
        description="Your current session is not authorized to view customer payment history."
      />
    );
  }

  // ===================================
  // Loading
  // ===================================

  if (state.status === "loading") {
    return (
      <CustomerPaymentListSkeleton />
    );
  }

  // ===================================
  // Connection Pending
  // ===================================

  if (state.status === "pending") {
    return (
      <ErrorState
        title="Waiting for connection"
        description="Your payment history will load when a connection becomes available."
        action={
          <Button
            type="button"
            variant="outline"
            disabled={query.isFetching}
            onClick={refreshPayments}
          >
            Try Again
          </Button>
        }
      />
    );
  }

  // ===================================
  // Query Error
  // ===================================

  if (state.status === "error") {
    return (
      <ErrorState
        title="Unable to load payment history"
        description={state.message}
        action={
          <Button
            type="button"
            variant="outline"
            disabled={
              query.isFetching ||
              !state.canRetry
            }
            onClick={refreshPayments}
          >
            <RefreshCw className="size-4" />

            Try Again
          </Button>
        }
      />
    );
  }

  // ===================================
  // Missing Response
  // ===================================

  if (state.status !== "success") {
    return (
      <EmptyState
        title="Payment history unavailable"
        description="No payment history response was returned."
        icon={
          <ReceiptText className="size-7" />
        }
        action={
          <Button
            type="button"
            variant="outline"
            onClick={refreshPayments}
          >
            Refresh Payments
          </Button>
        }
      />
    );
  }

  // ===================================
  // Validate Payment Listing
  // ===================================

  const {
    items,

    pagination,
  } = state.data;

  const validPagination =
    Boolean(pagination) &&
    Number.isSafeInteger(
      pagination.total
    ) &&
    pagination.total >= 0 &&
    Number.isSafeInteger(
      pagination.totalPages
    ) &&
    pagination.totalPages >= 0 &&
    Number.isSafeInteger(
      pagination.page
    ) &&
    pagination.page >= 1 &&
    Number.isSafeInteger(
      pagination.limit
    ) &&
    pagination.limit >= 1;

  if (
    !Array.isArray(items) ||
    !validPagination ||
    items.some(
      (payment) =>
        !isValidCustomerPayment(payment)
    )
  ) {
    return (
      <ErrorState
        title="Invalid payment history"
        description="Some payment information could not be safely displayed. Refresh your history or contact support."
        action={
          <Button
            type="button"
            variant="outline"
            disabled={query.isFetching}
            onClick={refreshPayments}
          >
            Refresh Payments
          </Button>
        }
      />
    );
  }

  // ===================================
  // Duplicate Record Validation
  // ===================================

  const paymentIds =
    new Set(
      items.map(
        (payment) => payment.paymentId
      )
    );

  if (
    paymentIds.size !== items.length
  ) {
    return (
      <ErrorState
        title="Duplicate payment records"
        description="The payment response contains duplicate records. Please refresh your payment history."
        action={
          <Button
            type="button"
            variant="outline"
            disabled={query.isFetching}
            onClick={refreshPayments}
          >
            Refresh Payments
          </Button>
        }
      />
    );
  }

  // ===================================
  // Successful Payment Results
  // ===================================

  return (
    <section className="min-w-0 space-y-5">

      {/* Background Refresh Warning */}

      {Boolean(state.refreshError) && (
        <div
          role="alert"
          className="
            flex flex-wrap items-center
            justify-between gap-3
            rounded-xl bg-warning-muted p-4
          "
        >
          <div className="flex items-start gap-3">
            <CircleAlert
              className="mt-0.5 size-5 shrink-0 text-warning"
              aria-hidden="true"
            />

            <div className="space-y-1">
              <p className="text-sm font-medium">
                Unable to refresh payment history
              </p>

              <p className="text-xs text-muted-foreground">
                Previously loaded payment
                records are displayed.
              </p>
            </div>
          </div>

          <Button
            type="button"
            size="sm"
            variant="outline"
            disabled={query.isFetching}
            onClick={refreshPayments}
          >
            Retry
          </Button>
        </div>
      )}

      {/* Listing Header */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold">
            Payment history
          </h2>

          <p
            aria-live="polite"
            className="text-sm text-muted-foreground"
          >
            {formatNumber(
              pagination.total
            )}{" "}
            {pagination.total === 1
              ? "payment attempt"
              : "payment attempts"}{" "}
            found
          </p>
        </div>

        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={query.isFetching}
          onClick={refreshPayments}
        >
          <RefreshCw
            className={
              query.isFetching
                ? "size-4 motion-safe:animate-spin"
                : "size-4"
            }
            aria-hidden="true"
          />

          {query.isFetching
            ? "Refreshing..."
            : "Refresh History"}
        </Button>
      </div>

      {/* Payment Records */}

      {items.length > 0 ? (
        <>
          <CustomerPaymentList
            payments={items}
            scope={scope}
            disabled={query.isError}
          />

          <ResourcePagination
            pagination={pagination}
            onPageChange={changePage}
            disabled={
              query.isFetching ||
              query.isError
            }
          />

          {pagination.totalPages >
            CUSTOMER_PAYMENT_LIMITS.maxPage && (
              <p className="text-xs text-muted-foreground">
                Refine your filters to access
                additional payment records.
              </p>
            )}
        </>
      ) : filters.page > 1 ? (
        <EmptyState
          title="This payment page is unavailable"
          description="Your payment history may have changed."
          icon={
            <ReceiptText className="size-7" />
          }
          action={
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                onPageChange(1)
              }
            >
              Return to First Page
            </Button>
          }
        />
      ) : hasFilters ? (
        <EmptyState
          title="No matching payments"
          description="Try another payment status or reset your filters."
          icon={
            <ReceiptText className="size-7" />
          }
          action={
            <Button
              type="button"
              variant="outline"
              onClick={onResetFilters}
            >
              <RotateCcw className="size-4" />

              Reset Filters
            </Button>
          }
        />
      ) : (
        <EmptyState
          title="No payment history yet"
          description="Your payment attempts will appear here after you initiate a collection payment."
          icon={
            <ReceiptText className="size-7" />
          }
          action={
            <Button
              asChild
              variant="default"
            >
              <Link href={ROUTES.customer.requests}>
                <ClipboardList
                  className="size-4"
                  aria-hidden="true"
                />

                View My Requests
              </Link>
            </Button>
          }
        />
      )}
    </section>
  );
}

// =====================================
// Protected Payment Management Content
// =====================================

function CustomerPaymentManagementContent({
  scope,
}: {
  scope: ProtectedQueryScope;
}) {
  const queryClient =
    useQueryClient();

  const [filters, setFilters] =
    useState<CustomerPaymentFilters>(
      createDefaultCustomerPaymentFilters
    );

  const [
    isRefreshing,
    setIsRefreshing,
  ] = useState(false);

  // ===================================
  // Debounced Request Filter
  // ===================================

  const debouncedRequestId =
    useDebouncedValue(
      filters.requestId.trim(),

      CUSTOMER_PAYMENT_LIMITS.searchDebounceMs
    );

  const isSearchPending =
    filters.requestId.trim() !==
      debouncedRequestId;

  // ===================================
  // Validate Filters
  // ===================================

  const errors =
    validateCustomerPaymentFilters(filters);

  const hasErrors =
    Boolean(errors.requestId);

  const effectiveFilters:
    CustomerPaymentFilters = {
      ...filters,

      requestId:
        debouncedRequestId,
    };

  // ===================================
  // Change Filters
  // ===================================

  function changeFilters(
    changes:
      Partial<CustomerPaymentFilters>
  ) {
    setFilters((previous) => ({
      ...previous,

      ...changes,

      page: 1,
    }));
  }

  // ===================================
  // Reset Filters
  // ===================================

  function resetFilters() {
    setFilters(
      createDefaultCustomerPaymentFilters()
    );
  }

  // ===================================
  // Change Page
  // ===================================

  function changePage(page: number) {
    if (
      hasErrors ||
      isSearchPending ||
      !Number.isSafeInteger(page) ||
      page < 1 ||
      page >
        CUSTOMER_PAYMENT_LIMITS.maxPage
    ) {
      return;
    }

    setFilters((previous) => ({
      ...previous,

      page,
    }));
  }

  // ===================================
  // Refresh Protected Payment Queries
  // ===================================

  async function refreshScreen() {
    if (
      isRefreshing ||
      isSearchPending
    ) {
      return;
    }

    setIsRefreshing(true);

    try {
      const keys =
        QUERY_KEYS.protected.forScope(
          scope
        );

      await queryClient.invalidateQueries({
        queryKey: keys.payments.all,

        refetchType: "active",
      });
    } finally {
      setIsRefreshing(false);
    }
  }

  // ===================================
  // Customer Payment Interface
  // ===================================

  return (
    <div className="min-w-0 space-y-6">
      <CustomerPaymentHeader
        isRefreshing={
          isRefreshing ||
          isSearchPending
        }
        onRefresh={() => {
          void refreshScreen();
        }}
      />

      <CustomerPaymentStats
        scope={scope}
      />

      <CustomerPaymentFiltersPanel
        filters={filters}
        errors={errors}
        onChange={changeFilters}
        onReset={resetFilters}
      />

      {hasErrors ? (
        <div
          role="alert"
          className="
            flex items-start gap-3
            rounded-xl border
            border-amber-500/25
            bg-warning-muted p-4
          "
        >
          <CircleAlert
            className="mt-0.5 size-5 shrink-0 text-warning"
            aria-hidden="true"
          />

          <div className="space-y-1">
            <p className="text-sm font-medium">
              Review the selected filters
            </p>

            <p className="text-xs text-muted-foreground">
              Enter a valid collection
              request ID or clear the
              field to continue.
            </p>
          </div>
        </div>
      ) : isSearchPending ? (
        <CustomerPaymentListSkeleton />
      ) : (
        <CustomerPaymentResults
          scope={scope}
          filters={effectiveFilters}
          onPageChange={changePage}
          onResetFilters={resetFilters}
        />
      )}
    </div>
  );
}

// =====================================
// Protected Customer Payment Management
// =====================================

export function CustomerPayments() {
  const {
    user,

    scope,

    isAuthenticated,

    isLoading,
  } = useAuth();

  if (isLoading) {
    return (
      <CustomerPaymentManagementSkeleton />
    );
  }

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
        description="A verified customer account is required to view personal payment history."
      />
    );
  }

  return (
    <CustomerPaymentManagementContent
      key={`${scope.role}:${scope.userId}`}
      scope={scope}
    />
  );
}
