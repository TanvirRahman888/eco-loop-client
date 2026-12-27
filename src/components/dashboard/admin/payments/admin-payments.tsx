"use client";

import { useState } from "react";

import { ReceiptText, RefreshCw, RotateCcw, CircleAlert } from "lucide-react";

import { Button } from "@/components/ui/button";

import { EmptyState } from "@/components/shared/empty-state";

import { ErrorState } from "@/components/shared/error-state";

import { ResourcePagination } from "@/components/public/resource-pagination";

import { AdminPaymentHeader } from "@/components/dashboard/admin/payments/admin-payment-header";

import { AdminPaymentStats } from "@/components/dashboard/admin/payments/admin-payment-stats";

import { AdminPaymentFiltersPanel } from "@/components/dashboard/admin/payments/admin-payment-filters";

import { AdminPaymentTable } from "@/components/dashboard/admin/payments/admin-payment-table";

import { AdminPaymentCard } from "@/components/dashboard/admin/payments/admin-payment-card";

import {
  AdminPaymentListSkeleton,
  AdminPaymentManagementSkeleton,
} from "@/components/dashboard/admin/payments/admin-payment-skeleton";

import { useAdminPayments } from "@/hooks/queries/use-payments";

import { useDebouncedValue } from "@/hooks/use-debounced-value";

import { useAuth } from "@/hooks/use-auth";

import { resolveQueryState } from "@/lib/query/query-state";

import { isApiError } from "@/lib/api/errors";

import { formatNumber } from "@/lib/formatters";

import {
  ADMIN_PAYMENT_LIMITS,
  createDefaultPaymentFilters,
  buildAdminPaymentQuery,
  validatePaymentFilters,
  hasActivePaymentFilters,
  isValidAdminPayment,
  type AdminPaymentFilters,
} from "@/lib/payments/admin-payment-management";

import type { ProtectedQueryScope } from "@/lib/query/query-keys";

import { useQueryClient } from "@tanstack/react-query";

import { QUERY_KEYS } from "@/lib/query/query-keys";

// =====================================
// Payment Results Properties
// =====================================

interface PaymentResultsProps {
  scope: ProtectedQueryScope;

  filters: AdminPaymentFilters;

  onPageChange: (page: number) => void;

  onResetFilters: () => void;
}

// =====================================
// Protected Payment Results
// =====================================

function PaymentResults({
  scope,

  filters,

  onPageChange,

  onResetFilters,
}: PaymentResultsProps) {
  const query = useAdminPayments(
    scope,

    buildAdminPaymentQuery(filters),
  );

  const state = resolveQueryState(query);

  const hasFilters = hasActivePaymentFilters(filters);

  // ===================================
  // Refresh Payment Results
  // ===================================

  function refreshPayments() {
    if (query.isFetching) {
      return;
    }

    void query.refetch();
  }

  // ===================================
  // Change Payment Page
  // ===================================

  function changePage(page: number) {
    if (
      query.isFetching ||
      query.isError ||
      !Number.isSafeInteger(page) ||
      page < 1 ||
      page > ADMIN_PAYMENT_LIMITS.maxPage ||
      state.status !== "success" ||
      page > state.data.pagination.totalPages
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
    (query.error.status === 401 || query.error.status === 403)
  ) {
    return (
      <ErrorState
        title="Administrator access required"
        description="Your current session is not authorized to view payment transactions."
      />
    );
  }

  // ===================================
  // Loading State
  // ===================================

  if (state.status === "loading") {
    return <AdminPaymentListSkeleton />;
  }

  // ===================================
  // Pending State
  // ===================================

  if (state.status === "pending") {
    return (
      <ErrorState
        title="Waiting for connection"
        description="Payment information will load when a connection becomes available."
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
  // Query Error State
  // ===================================

  if (state.status === "error") {
    return (
      <ErrorState
        title="Unable to load payments"
        description={state.message}
        action={
          <Button
            type="button"
            variant="outline"
            disabled={query.isFetching || !state.canRetry}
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
        title="Payment information unavailable"
        description="No payment response was returned."
        icon={<ReceiptText className="size-7" />}
        action={
          <Button type="button" variant="outline" onClick={refreshPayments}>
            Refresh Payments
          </Button>
        }
      />
    );
  }

  // ===================================
  // Validate Payment Listing Response
  // ===================================

  const {
    items,

    pagination,
  } = state.data;

  const validPagination =
    Boolean(pagination) &&
    Number.isSafeInteger(pagination.total) &&
    pagination.total >= 0 &&
    Number.isSafeInteger(pagination.totalPages) &&
    pagination.totalPages >= 0 &&
    Number.isSafeInteger(pagination.page) &&
    pagination.page >= 1;

  if (
    !Array.isArray(items) ||
    !validPagination ||
    items.some((payment) => !isValidAdminPayment(payment))
  ) {
    return (
      <ErrorState
        title="Invalid payment information"
        description="The returned payment listing could not be safely displayed."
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

  const paymentIds = new Set(items.map((payment) => payment.paymentId));

  if (paymentIds.size !== items.length) {
    return (
      <ErrorState
        title="Duplicate payment records"
        description="The payment response contains duplicate identifiers. Refresh the listing before continuing."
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
  // Successful Payment Listing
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
            rounded-xl bg-warning-muted
            p-4
          "
        >
          <div className="flex items-start gap-3">
            <CircleAlert
              className="mt-0.5 size-5 shrink-0 text-warning"
              aria-hidden="true"
            />

            <div className="space-y-1">
              <p className="text-sm font-medium">Unable to refresh payments</p>

              <p className="text-xs text-muted-foreground">
                Previously loaded transaction records are displayed.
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

      {/* Listing Summary */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h2 className="font-semibold">Payment transactions</h2>

          <p aria-live="polite" className="text-sm text-muted-foreground">
            {formatNumber(pagination.total)}{" "}
            {pagination.total === 1 ? "transaction" : "transactions"} found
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
              query.isFetching ? "size-4 motion-safe:animate-spin" : "size-4"
            }
            aria-hidden="true"
          />

          {query.isFetching ? "Refreshing..." : "Refresh Results"}
        </Button>
      </div>

      {/* Payment Results */}

      {items.length > 0 ? (
        <>
          <AdminPaymentTable
            payments={items}
            scope={scope}
            disabled={query.isError}
          />

          <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
            {items.map((payment) => (
              <AdminPaymentCard
                key={payment.paymentId}
                payment={payment}
                scope={scope}
                disabled={query.isError}
              />
            ))}
          </div>

          <ResourcePagination
            pagination={pagination}
            onPageChange={changePage}
            disabled={query.isFetching || query.isError}
          />

          {pagination.totalPages > ADMIN_PAYMENT_LIMITS.maxPage && (
            <p className="text-xs text-muted-foreground">
              The API supports up to 10,000 pages. Refine your filters to access
              older transaction records.
            </p>
          )}
        </>
      ) : filters.page > 1 ? (
        <EmptyState
          title="This payment page is unavailable"
          description="The transaction listing has changed."
          icon={<ReceiptText className="size-7" />}
          action={
            <Button
              type="button"
              variant="outline"
              onClick={() => onPageChange(1)}
            >
              Return to First Page
            </Button>
          }
        />
      ) : hasFilters ? (
        <EmptyState
          title="No matching payments"
          description="Try another search or reset the selected payment filters."
          icon={<ReceiptText className="size-7" />}
          action={
            <Button type="button" variant="outline" onClick={onResetFilters}>
              <RotateCcw className="size-4" />
              Reset Filters
            </Button>
          }
        />
      ) : (
        <EmptyState
          title="No payment transactions yet"
          description="Payment records will appear when customers initiate collection payments."
          icon={<ReceiptText className="size-7" />}
          action={
            <Button type="button" variant="outline" onClick={refreshPayments}>
              Refresh Payments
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

function AdminPaymentManagementContent({
  scope,
}: {
  scope: ProtectedQueryScope;
}) {
  const [filters, setFilters] = useState<AdminPaymentFilters>(
    createDefaultPaymentFilters,
  );

  const queryClient = useQueryClient();

  const [isRefreshing, setIsRefreshing] = useState(false);

  // ===================================
  // Debounced Search Filters
  // ===================================

  const debouncedSearch = useDebouncedValue(
    filters.searchTerm.trim(),

    ADMIN_PAYMENT_LIMITS.searchDebounceMs,
  );

  const debouncedCustomerId = useDebouncedValue(
    filters.customerId.trim(),

    ADMIN_PAYMENT_LIMITS.searchDebounceMs,
  );

  const debouncedRequestId = useDebouncedValue(
    filters.requestId.trim(),

    ADMIN_PAYMENT_LIMITS.searchDebounceMs,
  );

  const isSearchPending =
    filters.searchTerm.trim() !== debouncedSearch ||
    filters.customerId.trim() !== debouncedCustomerId ||
    filters.requestId.trim() !== debouncedRequestId;

  // ===================================
  // Validate Current Filters
  // ===================================

  const errors = validatePaymentFilters(filters);

  const hasErrors = Object.keys(errors).length > 0;

  const effectiveFilters: AdminPaymentFilters = {
    ...filters,

    searchTerm: debouncedSearch,

    customerId: debouncedCustomerId,

    requestId: debouncedRequestId,
  };

  // ===================================
  // Update Payment Filters
  // ===================================

  function changeFilters(changes: Partial<AdminPaymentFilters>) {
    setFilters((previous) => ({
      ...previous,

      ...changes,

      page: 1,
    }));
  }

  // ===================================
  // Reset Payment Filters
  // ===================================

  function resetFilters() {
    setFilters(createDefaultPaymentFilters());
  }

  // ===================================
  // Change Results Page
  // ===================================

  function changePage(page: number) {
    if (
      isSearchPending ||
      hasErrors ||
      !Number.isSafeInteger(page) ||
      page < 1 ||
      page > ADMIN_PAYMENT_LIMITS.maxPage
    ) {
      return;
    }

    setFilters((previous) => ({
      ...previous,

      page,
    }));
  }

  // ===================================
  // Refresh Payment Screen
  // ===================================

  async function refreshScreen() {
    if (isSearchPending || isRefreshing) {
      return;
    }

    setIsRefreshing(true);

    try {
      const keys = QUERY_KEYS.protected.forScope(scope);

      await queryClient.invalidateQueries({
        queryKey: keys.payments.all,

        refetchType: "active",
      });
    } finally {
      setIsRefreshing(false);
    }
  }

  // ===================================
  // Administrator Payment Interface
  // ===================================

  return (
    <div className="min-w-0 space-y-6">
      <AdminPaymentHeader
        isRefreshing={isSearchPending || isRefreshing}
        onRefresh={() => {
          void refreshScreen();
        }}
      />

      <AdminPaymentStats scope={scope} />

      <AdminPaymentStats scope={scope} />

      <AdminPaymentFiltersPanel
        filters={filters}
        errors={errors}
        onChange={changeFilters}
        onReset={resetFilters}
      />

      {hasErrors ? (
        <div
          role="alert"
          className="flex items-start gap-3 rounded-xl border border-amber-500/25 bg-warning-muted p-4"
        >
          <CircleAlert
            className="mt-0.5 size-5 shrink-0 text-warning"
            aria-hidden="true"
          />

          <div className="space-y-1">
            <p className="text-sm font-medium">Review the selected filters</p>

            <p className="text-xs text-muted-foreground">
              Correct the invalid filter values before loading payment
              transactions.
            </p>
          </div>
        </div>
      ) : isSearchPending ? (
        <AdminPaymentListSkeleton />
      ) : (
        <PaymentResults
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
// Protected Administrator Payments
// =====================================

export function AdminPayments() {
  const {
    user,

    scope,

    isAuthenticated,

    isLoading,
  } = useAuth();

  if (isLoading) {
    return <AdminPaymentManagementSkeleton />;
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
        description="A verified administrator account is required to view payment transactions."
      />
    );
  }

  return (
    <AdminPaymentManagementContent
      key={`${scope.role}:${scope.userId}`}
      scope={scope}
    />
  );
}
