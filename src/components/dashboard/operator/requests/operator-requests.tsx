
"use client";

import { useState } from "react";

import {
  ClipboardList,
  RefreshCw,
  CircleAlert,
  RotateCcw,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  EmptyState,
} from "@/components/shared/empty-state";

import {
  ErrorState,
} from "@/components/shared/error-state";

import {
  RequestListHeader,
} from "@/components/dashboard/requests/request-list-header";

import {
  RequestListFiltersPanel,
} from "@/components/dashboard/requests/request-list-filters";

import {
  RequestListSkeleton,
} from "@/components/dashboard/requests/request-list-skeleton";

import {
  RequestListTable,
} from "@/components/dashboard/requests/request-list-table";

import {
  ResourcePagination,
} from "@/components/public/resource-pagination";

import {
  useOperatorCollectionRequests,
} from "@/hooks/queries/use-collection-requests";

import {
  useDebouncedValue,
} from "@/hooks/use-debounced-value";

import { useAuth } from "@/hooks/use-auth";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import {
  DEFAULT_REQUEST_FILTERS,
  buildRequestListQuery,
  hasActiveRequestFilters,
  type RequestListFilters,
} from "@/lib/collection/collection-list";

import {
  formatNumber,
} from "@/lib/formatters";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

import { ROUTES } from "@/config/routes";

// =====================================
// Operator Requests Content Properties
// =====================================

interface OperatorRequestsContentProps {
  scope: ProtectedQueryScope;
}

// =====================================
// Authenticated Operator Request Listing
// =====================================

function OperatorRequestsContent({
  scope,
}: OperatorRequestsContentProps) {
  const [filters, setFilters] =
    useState<RequestListFilters>(() => ({
      ...DEFAULT_REQUEST_FILTERS,
    }));

  // ===================================
  // Debounced Request Search
  // ===================================

  const debouncedSearch =
    useDebouncedValue(
      filters.search.trim(),
      350
    );

  const isSearchPending =
    filters.search.trim() !==
    debouncedSearch;

  // ===================================
  // Build Backend Query
  // ===================================

  const queryFilters =
    buildRequestListQuery({
      ...filters,

      search: debouncedSearch,
    });

  // ===================================
  // Protected Operator Request Query
  // ===================================

  const query =
    useOperatorCollectionRequests(
      scope,
      queryFilters
    );

  const state =
    resolveQueryState(query);

  const hasFilters =
    hasActiveRequestFilters(filters);

  // ===================================
  // Update Filters
  // ===================================

  function updateFilters(
    changes: Partial<RequestListFilters>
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
    setFilters({
      ...DEFAULT_REQUEST_FILTERS,
    });
  }

  // ===================================
  // Pagination Handler
  // ===================================

  function handlePageChange(
    page: number
  ) {
    if (
      !Number.isSafeInteger(page) ||
      page < 1 ||
      isSearchPending ||
      query.isFetching
    ) {
      return;
    }

    const totalPages =
      query.data?.pagination.totalPages;

    if (
      totalPages !== undefined &&
      page > totalPages
    ) {
      return;
    }

    setFilters((previous) => ({
      ...previous,

      page,
    }));
  }

  // ===================================
  // Refresh Assigned Requests
  // ===================================

  function refreshRequests() {
    if (
      query.isFetching ||
      isSearchPending
    ) {
      return;
    }

    void query.refetch();
  }

  // ===================================
  // Operator Request Listing
  // ===================================

  return (
    <div className="min-w-0 space-y-6">

      {/* Page Header */}

      <RequestListHeader
        title="Assigned Requests"
        description="View your assigned waste collection requests, coordinate pickups, and monitor collection and recycling progress."
        isRefreshing={
          query.isFetching ||
          isSearchPending
        }
        onRefresh={refreshRequests}
      />

      {/* Search And Filters */}

      <RequestListFiltersPanel
        filters={filters}
        onChange={updateFilters}
        onReset={resetFilters}
      />

      {/* Initial Loading */}

      {(isSearchPending ||
        state.status === "loading") && (
        <RequestListSkeleton />
      )}

      {/* Waiting For Connection */}

      {!isSearchPending &&
        state.status === "pending" && (
          <ErrorState
            title="Waiting for connection"
            description="Your assigned collection requests will load when a connection becomes available."
            action={
              <Button
                type="button"
                variant="outline"
                disabled={query.isFetching}
                onClick={refreshRequests}
              >
                <RefreshCw
                  className="size-4"
                  aria-hidden="true"
                />

                Try Again
              </Button>
            }
          />
        )}

      {/* Initial Request Error */}

      {!isSearchPending &&
        state.status === "error" && (
          <ErrorState
            title="Unable to load assigned requests"
            description={state.message}
            action={
              <Button
                type="button"
                disabled={
                  !state.canRetry ||
                  query.isFetching
                }
                onClick={refreshRequests}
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
                  ? "Retrying..."
                  : "Try Again"}
              </Button>
            }
          />
        )}

      {/* Empty Query State */}

      {!isSearchPending &&
        state.status === "empty" && (
          <EmptyState
            title="Assigned requests unavailable"
            description="No assigned collection request information is currently available."
            icon={
              <ClipboardList className="size-7" />
            }
            action={
              <Button
                type="button"
                variant="outline"
                disabled={query.isFetching}
                onClick={refreshRequests}
              >
                <RefreshCw
                  className="size-4"
                  aria-hidden="true"
                />

                Refresh Requests
              </Button>
            }
          />
        )}

      {/* Successful Request Data */}

      {!isSearchPending &&
        state.status === "success" && (
          <div className="min-w-0 space-y-5">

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
                <div className="flex min-w-0 items-start gap-3">
                  <CircleAlert
                    className="mt-0.5 size-5 shrink-0 text-warning"
                    aria-hidden="true"
                  />

                  <div className="space-y-1">
                    <p className="text-sm font-medium">
                      Unable to refresh assigned requests
                    </p>

                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Previously loaded assignment
                      information is displayed.
                    </p>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={query.isFetching}
                  onClick={refreshRequests}
                >
                  Retry
                </Button>
              </div>
            )}

            {/* Result Summary */}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p
                aria-live="polite"
                className="text-sm text-muted-foreground"
              >
                {formatNumber(
                  state.data.pagination.total
                )}{" "}
                {state.data.pagination.total === 1
                  ? "assigned request"
                  : "assigned requests"}{" "}
                found
              </p>

              {state.isRefreshing && (
                <div
                  role="status"
                  className="flex items-center gap-2 text-xs text-muted-foreground"
                >
                  <RefreshCw
                    className="size-3.5 motion-safe:animate-spin"
                    aria-hidden="true"
                  />

                  Updating requests...
                </div>
              )}
            </div>

            {/* Request Results */}

            {state.data.items.length > 0 ? (
              <>
                <RequestListTable
                  requests={state.data.items}
                  getDetailHref={
                    ROUTES.operator.requestDetail
                  }
                  showCustomer
                />

                <ResourcePagination
                  pagination={
                    state.data.pagination
                  }
                  onPageChange={
                    handlePageChange
                  }
                  disabled={
                    query.isFetching ||
                    isSearchPending
                  }
                />
              </>
            ) : (
              <>
                {/* Out Of Range Page */}

                {filters.page > 1 &&
                  state.data.pagination.totalPages <
                    filters.page ? (
                  <EmptyState
                    title="This page is no longer available"
                    description="Your assigned request listing has changed. Return to the first page to view available assignments."
                    icon={
                      <ClipboardList className="size-7" />
                    }
                    action={
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() =>
                          setFilters(
                            (previous) => ({
                              ...previous,

                              page: 1,
                            })
                          )
                        }
                      >
                        Return to First Page
                      </Button>
                    }
                  />
                ) : hasFilters ? (
                  /* Filtered Empty State */

                  <EmptyState
                    title="No matching assigned requests"
                    description="Try changing your search or clearing the selected filters."
                    icon={
                      <ClipboardList className="size-7" />
                    }
                    action={
                      <Button
                        type="button"
                        variant="outline"
                        onClick={resetFilters}
                      >
                        <RotateCcw
                          className="size-4"
                          aria-hidden="true"
                        />

                        Reset Filters
                      </Button>
                    }
                  />
                ) : (
                  /* Operator Has No Assignments */

                  <EmptyState
                    title="No assigned requests yet"
                    description="Collection requests assigned to you by an administrator will appear here. Check back later for new assignments."
                    icon={
                      <ClipboardList className="size-7" />
                    }
                    action={
                      <Button
                        type="button"
                        variant="outline"
                        disabled={query.isFetching}
                        onClick={refreshRequests}
                      >
                        <RefreshCw
                          className={
                            query.isFetching
                              ? "size-4 motion-safe:animate-spin"
                              : "size-4"
                          }
                          aria-hidden="true"
                        />

                        Refresh Requests
                      </Button>
                    }
                  />
                )}
              </>
            )}

          </div>
        )}

    </div>
  );
}

// =====================================
// Protected Operator Request Listing
// =====================================

export function OperatorRequests() {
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
    return <RequestListSkeleton />;
  }

  // ===================================
  // Verified Operator Scope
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
        description="A verified operator account is required to access assigned collection requests."
      />
    );
  }

  return (
    <OperatorRequestsContent
      key={`${scope.role}:${scope.userId}`}
      scope={scope}
    />
  );
}
