"use client";

import { useState } from "react";

import {
  MapPin,
  SlidersHorizontal,
  RotateCcw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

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
  ServiceAreaCard,
} from "@/components/home/service-area-card";

import {
  ResourceLoading,
  ResourceError,
  ResourceEmpty,
  ResourceRefresh,
} from "@/components/home/resource-section-state";

import {
  useServiceAreas,
} from "@/hooks/queries/use-resources";

import {
  useDebouncedValue,
} from "@/hooks/use-debounced-value";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import type {
  ServiceAreaListQuery,
} from "@/types/service-area";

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

  "city-asc": {
    sortBy: "city",
    sortOrder: "asc",
  },

  newest: {
    sortBy: "createdAt",
    sortOrder: "desc",
  },
} as const;

type SortOption = keyof typeof SORT_OPTIONS;

// =====================================
// Service Area Browser
// =====================================

export function ServiceAreaBrowser() {
  const [search, setSearch] = useState("");

  const [city, setCity] = useState("");

  const [sort, setSort] =
    useState<SortOption>("name-asc");

  const [page, setPage] = useState(1);

  const debouncedSearch =
    useDebouncedValue(search.trim());

  const debouncedCity =
    useDebouncedValue(city.trim());

  const isFilterPending =
    search.trim() !== debouncedSearch ||
    city.trim() !== debouncedCity;

  const filters: ServiceAreaListQuery = {
    page,

    limit: PAGE_SIZE,

    search: debouncedSearch || undefined,

    city: debouncedCity || undefined,

    ...SORT_OPTIONS[sort],
  };

  const query = useServiceAreas(filters);

  const state = resolveQueryState(query);

  // ===================================
  // Filter Handlers
  // ===================================

  function handleSearch(value: string) {
    setSearch(value);

    setPage(1);
  }

  function handleCity(value: string) {
    setCity(value);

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

    setCity("");

    setSort("name-asc");

    setPage(1);
  }

  function retry() {
    void query.refetch();
  }

  const hasFilters =
    search.trim().length > 0 ||
    city.trim().length > 0 ||
    sort !== "name-asc";

  return (
    <section
      aria-label="Browse service areas"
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
              Find collection locations
            </h2>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-[1fr_240px_220px_auto]">

            <ResourceSearch
              value={search}
              onChange={handleSearch}
              label="Search service areas"
              placeholder="Search area name..."
            />

            <div className="relative">
              <MapPin
                aria-hidden="true"
                className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
              />

              <Input
                value={city}
                maxLength={100}
                aria-label="Filter by city"
                placeholder="Filter by city"
                onChange={(event) =>
                  handleCity(event.target.value)
                }
                className="h-11 rounded-xl pl-10"
              />
            </div>

            <Select
              value={sort}
              onValueChange={handleSort}
            >
              <SelectTrigger
                aria-label="Sort service areas"
                className="h-11 w-full rounded-xl"
              >
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                <SelectItem value="name-asc">
                  Area: A to Z
                </SelectItem>

                <SelectItem value="name-desc">
                  Area: Z to A
                </SelectItem>

                <SelectItem value="city-asc">
                  City: A to Z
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

        {(isFilterPending ||
          state.status === "loading") && (
          <ResourceLoading count={PAGE_SIZE} />
        )}

        {/* Waiting For Connection */}

        {!isFilterPending &&
          state.status === "pending" && (
            <ResourceEmpty
              title="Waiting for connection"
              description="Service areas will load when a connection becomes available."
            />
          )}

        {/* Error */}

        {!isFilterPending &&
          state.status === "error" && (
            <ResourceError
              title="Unable to load service areas"
              message={state.message}
              onRetry={retry}
              isRetrying={!state.canRetry}
            />
          )}

        {/* Results */}

        {!isFilterPending &&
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
                {state.data.pagination.total} service areas found
              </p>

              {state.data.items.length > 0 ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {state.data.items.map(
                    (area) => (
                      <ServiceAreaCard
                        key={area._id}
                        area={area}
                      />
                    )
                  )}
                </div>
              ) : (
                <div className="space-y-4">
                  <ResourceEmpty
                    title="No service areas found"
                    description="Try another area name or city, or reset your filters."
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