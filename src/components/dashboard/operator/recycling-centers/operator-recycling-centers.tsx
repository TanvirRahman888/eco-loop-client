"use client";

import { useState } from "react";

import {
  Recycle,
  RefreshCw,
  CircleAlert,
  RotateCcw,
} from "lucide-react";

import {
  useQueries,
} from "@tanstack/react-query";

import { Button } from "@/components/ui/button";

import { Skeleton } from "@/components/ui/skeleton";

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
  RecyclingCenterCard,
} from "@/components/dashboard/operator/recycling-centers/recycling-center-card";

import {
  RecyclingCenterFilters,
  DEFAULT_RECYCLING_CENTER_FILTERS,
  type RecyclingCenterFiltersValue,
} from "@/components/dashboard/operator/recycling-centers/recycling-center-filters";

import {
  useRecyclingCenters,
  useWasteCategories,
} from "@/hooks/queries/use-resources";

import {
  wasteCategoryService,
} from "@/services/waste-category.service";

import {
  useDebouncedValue,
} from "@/hooks/use-debounced-value";

import { useAuth } from "@/hooks/use-auth";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import {
  QUERY_KEYS,
  type ProtectedQueryScope,
} from "@/lib/query/query-keys";

import {
  formatNumber,
} from "@/lib/formatters";

import type {
  RecyclingCenterListQuery,
} from "@/types/recycling-center";

// =====================================
// Directory Configuration
// =====================================

const PAGE_SIZE = 9;

const CATEGORY_PAGE_SIZE = 100;

// =====================================
// Recycling Center Skeleton
// =====================================

function RecyclingCentersSkeleton() {
  return (
    <div
      aria-busy="true"
      className="grid gap-5 md:grid-cols-2 2xl:grid-cols-3"
    >
      {Array.from({
        length: 6,
      }).map((_, index) => (
        <div
          key={index}
          className="space-y-5 rounded-2xl border bg-card p-5"
        >
          <div className="flex gap-4">
            <Skeleton className="size-12 rounded-xl" />

            <div className="flex-1 space-y-3">
              <Skeleton className="h-5 w-3/4" />

              <Skeleton className="h-4 w-1/2" />
            </div>
          </div>

          <Skeleton className="h-12 w-full" />

          <Skeleton className="h-10 w-full" />

          <div className="flex gap-2">
            <Skeleton className="h-7 w-20 rounded-full" />

            <Skeleton className="h-7 w-24 rounded-full" />
          </div>

          <Skeleton className="h-16 w-full" />
        </div>
      ))}
    </div>
  );
}

// =====================================
// Build Recycling Center Query
// =====================================

function buildDirectoryQuery(
  filters: RecyclingCenterFiltersValue,
  search: string,
  city: string
): RecyclingCenterListQuery {
  const sorting: Record<
    RecyclingCenterFiltersValue["sort"],
    Pick<
      RecyclingCenterListQuery,
      "sortBy" | "sortOrder"
    >
  > = {
    "name-asc": {
      sortBy: "name",

      sortOrder: "asc",
    },

    "name-desc": {
      sortBy: "name",

      sortOrder: "desc",
    },

    "city-asc": {
      sortBy: "city",

      sortOrder: "asc",
    },

    newest: {
      sortBy: "createdAt",

      sortOrder: "desc",
    },

    oldest: {
      sortBy: "createdAt",

      sortOrder: "asc",
    },
  };

  return {
    page: filters.page,

    limit: PAGE_SIZE,

    ...sorting[filters.sort],

    ...(search
      ? {
          search,
        }
      : {}),

    ...(city.length >= 2
      ? {
          city,
        }
      : {}),

    ...(filters.categoryId !== "all"
      ? {
          categoryId:
            filters.categoryId,
        }
      : {}),
  };
}

// =====================================
// Protected Directory Properties
// =====================================

interface DirectoryContentProps {
  scope: ProtectedQueryScope;
}

// =====================================
// Authenticated Directory
// =====================================

function DirectoryContent({
  scope,
}: DirectoryContentProps) {
  const [filters, setFilters] =
    useState<RecyclingCenterFiltersValue>(
      () => ({
        ...DEFAULT_RECYCLING_CENTER_FILTERS,
      })
    );

  const search =
    useDebouncedValue(
      filters.search.trim(),
      350
    );

  const city =
    useDebouncedValue(
      filters.city.trim(),
      350
    );

  const isFilterPending =
    search !== filters.search.trim() ||
    city !== filters.city.trim();

  // ===================================
  // Active Waste Categories
  // ===================================

  const categoryQuery =
    useWasteCategories({
      page: 1,

      limit: CATEGORY_PAGE_SIZE,

      sortBy: "name",

      sortOrder: "asc",
    });

  const extraCategoryPages =
    Math.max(
      0,
      (
        categoryQuery.data
          ?.pagination.totalPages ??
        1
      ) - 1
    );

  const additionalCategoryQueries =
    useQueries({
      queries: Array.from(
        {
          length:
            extraCategoryPages,
        },

        (_, index) => {
          const query = {
            page: index + 2,

            limit:
              CATEGORY_PAGE_SIZE,

            sortBy: "name" as const,

            sortOrder: "asc" as const,
          };

          return {
            queryKey:
              QUERY_KEYS.public
                .wasteCategories.list(
                  query
                ),

            queryFn: ({
              signal,
            }: {
              signal: AbortSignal;
            }) =>
              wasteCategoryService.list(
                query,
                signal
              ),

            staleTime: 60_000,
          };
        }
      ),
    });

  const categoryMap =
    new Map<string, string>();

  for (
    const item of
    categoryQuery.data?.items ?? []
  ) {
    categoryMap.set(
      item._id,
      item.name
    );
  }

  for (
    const result of
    additionalCategoryQueries
  ) {
    for (
      const item of
      result.data?.items ?? []
    ) {
      categoryMap.set(
        item._id,
        item.name
      );
    }
  }

  const categories =
    Array.from(
      categoryMap.entries()
    ).map(([id, name]) => ({
      id,

      name,
    }));

  const categoriesLoading =
    categoryQuery.isPending ||
    additionalCategoryQueries.some(
      (result) =>
        result.isPending
    );

  const categoriesUnavailable =
    categoryQuery.isError ||
    additionalCategoryQueries.some(
      (result) =>
        result.isError
    );

  // ===================================
  // Protected Recycling Center Query
  // ===================================

  const query =
    useRecyclingCenters(
      scope,

      buildDirectoryQuery(
        filters,
        search,
        city
      )
    );

  const state =
    resolveQueryState(query);

  // ===================================
  // Filter Management
  // ===================================

  function updateFilters(
    changes: Partial<
      RecyclingCenterFiltersValue
    >
  ) {
    setFilters((previous) => ({
      ...previous,

      ...changes,

      page: 1,
    }));
  }

  function resetFilters() {
    setFilters({
      ...DEFAULT_RECYCLING_CENTER_FILTERS,
    });
  }

  function changePage(page: number) {
    if (
      !Number.isSafeInteger(page) ||
      page < 1 ||
      query.isFetching ||
      isFilterPending ||
      page >
        (
          query.data?.pagination
            .totalPages ?? 0
        )
    ) {
      return;
    }

    setFilters((previous) => ({
      ...previous,

      page,
    }));
  }

  function refreshDirectory() {
    if (
      query.isFetching ||
      isFilterPending
    ) {
      return;
    }

    void query.refetch();

    void categoryQuery.refetch();

    for (
      const result of
      additionalCategoryQueries
    ) {
      void result.refetch();
    }
  }

  const hasFilters =
    Boolean(
      filters.search.trim() ||
      filters.city.trim() ||
      filters.categoryId !== "all"
    );

  // ===================================
  // Directory Interface
  // ===================================

  return (
    <div className="min-w-0 space-y-6">

      {/* Page Header */}

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Recycle
              className="size-6"
              aria-hidden="true"
            />
          </div>

          <div className="min-w-0 space-y-2">
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Recycling Centers
            </h1>

            <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground">
              Explore active recycling
              facilities and find centers
              accepting specific waste
              categories.
            </p>
          </div>
        </div>

        <Button
          type="button"
          variant="outline"
          disabled={
            query.isFetching ||
            isFilterPending
          }
          onClick={refreshDirectory}
        >
          <RefreshCw
            className={
              query.isFetching
                ? "size-4 motion-safe:animate-spin"
                : "size-4"
            }
            aria-hidden="true"
          />

          Refresh
        </Button>
      </div>

      {/* Filters */}

      <RecyclingCenterFilters
        filters={filters}
        categories={categories}
        categoriesLoading={
          categoriesLoading
        }
        categoriesUnavailable={
          categoriesUnavailable
        }
        onChange={updateFilters}
        onReset={resetFilters}
      />

      {/* Loading */}

      {(isFilterPending ||
        state.status === "loading") && (
          <RecyclingCentersSkeleton />
        )}

      {/* Error Or Pending Connection */}

      {!isFilterPending &&
        (
          state.status === "pending" ||
          state.status === "error"
        ) && (
          <ErrorState
            title="Unable to load recycling centers"
            description={
              state.status === "error"
                ? state.message
                : "Waiting for a network connection."
            }
            action={
              <Button
                type="button"
                variant="outline"
                disabled={
                  query.isFetching ||
                  (
                    state.status === "error" &&
                    !state.canRetry
                  )
                }
                onClick={refreshDirectory}
              >
                <RefreshCw className="size-4" />

                Try Again
              </Button>
            }
          />
        )}

      {/* Empty Response */}

      {!isFilterPending &&
        state.status === "empty" && (
          <EmptyState
            title="Recycling centers unavailable"
            description="No recycling center information was returned."
            icon={
              <Recycle className="size-7" />
            }
            action={
              <Button
                type="button"
                variant="outline"
                onClick={refreshDirectory}
              >
                Refresh Centers
              </Button>
            }
          />
        )}

      {/* Successful Response */}

      {!isFilterPending &&
        state.status === "success" && (
          <div className="space-y-5">

            {state.refreshError && (
              <div
                role="alert"
                className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-warning-muted p-4"
              >
                <div className="flex items-start gap-3">
                  <CircleAlert className="mt-0.5 size-5 text-warning" />

                  <p className="text-sm">
                    Unable to refresh centers.
                    Previously loaded information
                    is displayed.
                  </p>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={
                    query.isFetching
                  }
                  onClick={refreshDirectory}
                >
                  Retry
                </Button>
              </div>
            )}

            <p
              aria-live="polite"
              className="text-sm text-muted-foreground"
            >
              {formatNumber(
                state.data.pagination.total
              )}{" "}
              {state.data.pagination.total === 1
                ? "recycling center"
                : "recycling centers"}{" "}
              found
            </p>

            {state.data.items.length > 0 ? (
              <>
                <div className="grid min-w-0 gap-5 md:grid-cols-2 2xl:grid-cols-3">
                  {state.data.items.map(
                    (center) => (
                      <RecyclingCenterCard
                        key={center._id}
                        center={center}
                        categoryNames={
                          categoryMap
                        }
                      />
                    )
                  )}
                </div>

                <ResourcePagination
                  pagination={
                    state.data.pagination
                  }
                  onPageChange={changePage}
                  disabled={
                    query.isFetching ||
                    isFilterPending
                  }
                />
              </>
            ) : (
              <EmptyState
                title={
                  filters.page > 1
                    ? "This page is no longer available"
                    : hasFilters
                      ? "No matching recycling centers"
                      : "No active recycling centers"
                }
                description={
                  filters.page > 1
                    ? "Return to the first page to view available centers."
                    : hasFilters
                      ? "Try changing your search or clearing the selected filters."
                      : "Active recycling facilities will appear here when available."
                }
                icon={
                  <Recycle className="size-7" />
                }
                action={
                  <Button
                    type="button"
                    variant="outline"
                    onClick={
                      filters.page > 1
                        ? () =>
                            setFilters(
                              (previous) => ({
                                ...previous,

                                page: 1,
                              })
                            )
                        : hasFilters
                          ? resetFilters
                          : refreshDirectory
                    }
                  >
                    <RotateCcw className="size-4" />

                    {filters.page > 1
                      ? "Return to First Page"
                      : hasFilters
                        ? "Reset Filters"
                        : "Refresh Centers"}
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
// Protected Operator Recycling Centers
// =====================================

export function OperatorRecyclingCenters() {
  const {
    user,

    scope,

    isAuthenticated,

    isLoading,
  } = useAuth();

  if (isLoading) {
    return (
      <RecyclingCentersSkeleton />
    );
  }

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
        description="A verified operator account is required to view recycling centers."
      />
    );
  }

  return (
    <DirectoryContent
      key={`${scope.role}:${scope.userId}`}
      scope={scope}
    />
  );
}