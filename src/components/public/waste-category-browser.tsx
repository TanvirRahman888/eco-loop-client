"use client";

import { useState } from "react";

import {
  SlidersHorizontal,
  RotateCcw,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  ResourceSearch,
} from "@/components/public/resource-search";

import {
  ResourcePagination,
} from "@/components/public/resource-pagination";

import {
  WasteCategoryCard,
} from "@/components/home/waste-category-card";

import {
  ResourceLoading,
  ResourceError,
  ResourceEmpty,
  ResourceRefresh,
} from "@/components/home/resource-section-state";

import {
  useWasteCategories,
} from "@/hooks/queries/use-resources";

import {
  useDebouncedValue,
} from "@/hooks/use-debounced-value";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import type {
  WasteCategoryListQuery,
} from "@/types/waste-category";

// =====================================
// Browser Configuration
// =====================================

const PAGE_SIZE = 9;

const SORT_OPTIONS = {
  "name-asc": {
    sortBy: "name",
    sortOrder: "asc",
  },

  "name-desc": {
    sortBy: "name",
    sortOrder: "desc",
  },

  "price-asc": {
    sortBy: "pricePerKg",
    sortOrder: "asc",
  },

  "price-desc": {
    sortBy: "pricePerKg",
    sortOrder: "desc",
  },

  newest: {
    sortBy: "createdAt",
    sortOrder: "desc",
  },
} as const;

type SortOption = keyof typeof SORT_OPTIONS;

// =====================================
// Waste Category Browser
// =====================================

export function WasteCategoryBrowser() {
  const [search, setSearch] = useState("");

  const [sort, setSort] =
    useState<SortOption>("name-asc");

  const [page, setPage] = useState(1);

  const debouncedSearch =
    useDebouncedValue(search.trim());

  const isSearchPending =
    search.trim() !== debouncedSearch;

  const filters: WasteCategoryListQuery = {
    page,

    limit: PAGE_SIZE,

    search: debouncedSearch || undefined,

    ...SORT_OPTIONS[sort],
  };

  const query = useWasteCategories(filters);

  const state = resolveQueryState(query);

  // ===================================
  // Filter Handlers
  // ===================================

  function handleSearch(value: string) {
    setSearch(value);

    setPage(1);
  }

  function handleSort(value: string) {
    if (
      Object.prototype.hasOwnProperty.call(
        SORT_OPTIONS,
        value
      )
    ) {
      setSort(value as SortOption);

      setPage(1);
    }
  }

  function resetFilters() {
    setSearch("");

    setSort("name-asc");

    setPage(1);
  }

  function retry() {
    void query.refetch();
  }

  const hasFilters =
    search.trim().length > 0 ||
    sort !== "name-asc";

  return (
    <section
      aria-label="Browse waste categories"
      className="py-12 sm:py-16"
    >
      <div className="mx-auto max-w-360 space-y-8 px-4 sm:px-6 lg:px-8">

        {/* Filter Toolbar */}

        <div className="space-y-5 rounded-2xl border bg-card p-5 shadow-sm">

          <div className="flex items-center gap-2">
            <SlidersHorizontal
              className="size-5 text-primary"
              aria-hidden="true"
            />

            <h2 className="font-semibold">
              Find waste categories
            </h2>
          </div>

          <div className="grid gap-3 md:grid-cols-[1fr_240px_auto]">

            <ResourceSearch
              value={search}
              onChange={handleSearch}
              label="Search waste categories"
              placeholder="Search plastic, paper, metal..."
            />

            <Select
              value={sort}
              onValueChange={handleSort}
            >
              <SelectTrigger
                aria-label="Sort waste categories"
                className="h-11 w-full rounded-xl"
              >
                <SelectValue placeholder="Sort categories" />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="name-asc">
                  Name: A to Z
                </SelectItem>

                <SelectItem value="name-desc">
                  Name: Z to A
                </SelectItem>

                <SelectItem value="price-asc">
                  Price: Low to High
                </SelectItem>

                <SelectItem value="price-desc">
                  Price: High to Low
                </SelectItem>

                <SelectItem value="newest">
                  Recently Added
                </SelectItem>
              </SelectContent>
            </Select>

            <Button
              type="button"
              variant="outline"
              disabled={!hasFilters}
              onClick={resetFilters}
              className="h-11 rounded-xl"
            >
              <RotateCcw
                className="size-4"
                aria-hidden="true"
              />

              Reset
            </Button>
          </div>
        </div>

        {/* Loading */}

        {(isSearchPending ||
          state.status === "loading") && (
          <ResourceLoading
            count={PAGE_SIZE}
            withImage
          />
        )}

        {/* Waiting For Connection */}

        {!isSearchPending &&
          state.status === "pending" && (
            <ResourceEmpty
              title="Waiting for connection"
              description="Categories will load when a connection becomes available."
            />
          )}

        {/* Error */}

        {!isSearchPending &&
          state.status === "error" && (
            <ResourceError
              title="Unable to load categories"
              message={state.message}
              onRetry={retry}
              isRetrying={!state.canRetry}
            />
          )}

        {/* Results */}

        {!isSearchPending &&
          state.status === "success" && (
            <div className="space-y-6">

              <ResourceRefresh
                isRefreshing={state.isRefreshing}
                error={state.refreshError}
                onRetry={retry}
              />

              <p
                aria-live="polite"
                className="text-sm text-muted-foreground"
              >
                {state.data.pagination.total} waste categories found
              </p>

              {state.data.items.length > 0 ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {state.data.items.map(
                    (category) => (
                      <WasteCategoryCard
                        key={category._id}
                        category={category}
                      />
                    )
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <ResourceEmpty
                    title="No waste categories found"
                    description="Try a different search or reset your filters."
                  />

                  {(hasFilters || page > 1) && (
                    <div className="flex justify-center">
                      <Button
                        variant="outline"
                        onClick={resetFilters}
                      >
                        Reset Filters
                      </Button>
                    </div>
                  )}
                </div>
              )}

              {state.data.items.length > 0 && (
                <ResourcePagination
                  pagination={state.data.pagination}
                  onPageChange={setPage}
                  disabled={query.isFetching}
                />
              )}
            </div>
          )}
      </div>
    </section>
  );
}