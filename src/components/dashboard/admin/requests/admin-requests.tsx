
"use client";

import { useState } from "react";

import {
  ClipboardList,
  RefreshCw,
  CircleAlert,
  RotateCcw,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { EmptyState } from "@/components/shared/empty-state";

import { ErrorState } from "@/components/shared/error-state";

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
  useAdminCollectionRequests,
} from "@/hooks/queries/use-collection-requests";

import {
  useDebouncedValue,
} from "@/hooks/use-debounced-value";

import { useAuth } from "@/hooks/use-auth";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import {
  isApiError,
} from "@/lib/api/errors";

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
// Administrator Requests Content Props
// =====================================

interface AdminRequestsContentProps {
  scope: ProtectedQueryScope;
}

// =====================================
// Administrator Collection Requests
// =====================================

function AdminRequestsContent({
  scope,
}: AdminRequestsContentProps) {
  const [filters, setFilters] =
    useState<RequestListFilters>(() => ({
      ...DEFAULT_REQUEST_FILTERS,
    }));

  // ===================================
  // Debounced Search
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
  // Build Collection Request Query
  // ===================================

  const queryFilters =
    buildRequestListQuery({
      ...filters,

      search: debouncedSearch,
    });

  const query =
    useAdminCollectionRequests(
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
      query.isFetching ||
      isSearchPending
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
  // Refresh Requests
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
        title="Administrator access required"
        description="Your current session is not authorized to view collection requests."
      />
    );
  }

  // ===================================
  // Administrator Request Interface
  // ===================================

  return (
    <div className="min-w-0 space-y-6">

      {/* Request Management Header */}

      <RequestListHeader
        title="Collection Requests"
        description="Review customer collection requests, approve or reject submissions, assign operators, and monitor collection progress."
        isRefreshing={
          query.isFetching ||
          isSearchPending
        }
        onRefresh={refreshRequests}
      />

      {/* Shared Request Filters */}

      <RequestListFiltersPanel
        filters={filters}
        onChange={updateFilters}
        onReset={resetFilters}
      />

      {/* Loading State */}

      {(isSearchPending ||
        state.status === "loading") && (
        <RequestListSkeleton />
      )}

      {/* Pending Connection */}

      {!isSearchPending &&
        state.status === "pending" && (
          <ErrorState
            title="Waiting for connection"
            description="Collection requests will load when a connection becomes available."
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

      {/* Initial API Error */}

      {!isSearchPending &&
        state.status === "error" && (
          <ErrorState
            title="Unable to load collection requests"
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

                Try Again
              </Button>
            }
          />
        )}

      {/* Empty Query Response */}

      {!isSearchPending &&
        state.status === "empty" && (
          <EmptyState
            title="Collection requests unavailable"
            description="No collection request information was returned."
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
                Refresh Requests
              </Button>
            }
          />
        )}

      {/* Successful Request Data */}

      {!isSearchPending &&
        state.status === "success" && (
          <div className="min-w-0 space-y-5">

            {/* Background Refresh Failure */}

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
                      Unable to refresh requests
                    </p>

                    <p className="text-xs text-muted-foreground">
                      Previously loaded request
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

            {/* Request Result Summary */}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p
                aria-live="polite"
                className="text-sm text-muted-foreground"
              >
                {formatNumber(
                  state.data.pagination.total
                )}{" "}
                {state.data.pagination.total === 1
                  ? "collection request"
                  : "collection requests"}{" "}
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

            {/* Collection Request Results */}

            {state.data.items.length > 0 ? (
              <>
                <RequestListTable
                  requests={state.data.items}
                  getDetailHref={
                    ROUTES.admin.requestDetail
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
            ) : filters.page > 1 &&
              state.data.pagination.totalPages <
                filters.page ? (
              <EmptyState
                title="This page is no longer available"
                description="The request listing has changed. Return to the first page."
                icon={
                  <ClipboardList className="size-7" />
                }
                action={
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => {
                      setFilters((previous) => ({
                        ...previous,

                        page: 1,
                      }));
                    }}
                  >
                    Return to First Page
                  </Button>
                }
              />
            ) : hasFilters ? (
              <EmptyState
                title="No matching collection requests"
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
              <EmptyState
                title="No collection requests yet"
                description="Collection requests submitted by customers will appear here."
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
                    Refresh Requests
                  </Button>
                }
              />
            )}
          </div>
        )}
    </div>
  );
}

// =====================================
// Protected Administrator Request Listing
// =====================================

export function AdminRequests() {
  const {
    user,

    scope,

    isAuthenticated,

    isLoading,
  } = useAuth();

  if (isLoading) {
    return <RequestListSkeleton />;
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
        description="A verified administrator account is required to manage collection requests."
      />
    );
  }

  return (
    <AdminRequestsContent
      key={`${scope.role}:${scope.userId}`}
      scope={scope}
    />
  );
}
