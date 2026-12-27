
"use client";

import {
  useId,
  useState,
} from "react";

import {
  Recycle,
  Search,
  X,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import {
  useQueries,
} from "@tanstack/react-query";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

import {
  useAdminWasteCategories,
} from "@/hooks/queries/use-resources";

import {
  useDebouncedValue,
} from "@/hooks/use-debounced-value";

import {
  adminWasteCategoryService,
} from "@/services/waste-category.service";

import {
  QUERY_KEYS,
  type ProtectedQueryScope,
} from "@/lib/query/query-keys";

import {
  RECYCLING_CENTER_LIMITS,
} from "@/lib/validations/admin-recycling-center.validation";

import {
  isValidResourceId,
} from "@/lib/resources/admin-resource-management";

// =====================================
// Category Selection Properties
// =====================================

interface AcceptedCategorySelectProps {
  scope: ProtectedQueryScope;

  value: string[];

  originalCategoryIds: string[];

  disabled?: boolean;

  error?: string;

  onChange: (value: string[]) => void;
}

// =====================================
// Selected Category Information
// =====================================

interface SelectedCategory {
  id: string;

  name: string;

  isActive: boolean;
}

// =====================================
// Accepted Waste Category Selection
// =====================================

export function AcceptedCategorySelect({
  scope,

  value,

  originalCategoryIds,

  disabled = false,

  error,

  onChange,
}: AcceptedCategorySelectProps) {
  const id = useId();

  const [search, setSearch] =
    useState("");

  const [page, setPage] =
    useState(1);

  const [
    selectedCategoryCache,
    setSelectedCategoryCache,
  ] = useState<
    Record<string, SelectedCategory>
  >({});

  // ===================================
  // Protected Query Keys
  // ===================================

  const keys =
    QUERY_KEYS.protected.forScope(
      scope
    );

  const hasValidScope =
    Boolean(scope.userId) &&
    scope.role === "admin";

  // ===================================
  // Debounced Category Search
  // ===================================

  const debouncedSearch =
    useDebouncedValue(
      search.trim(),
      350
    );

  const isSearchPending =
    search.trim() !==
    debouncedSearch;

  // ===================================
  // Administrator Category Listing
  // ===================================

  const categoryQuery =
    useAdminWasteCategories(
      scope,
      {
        page,

        limit:
          RECYCLING_CENTER_LIMITS.categoryPageSize,

        search:
          debouncedSearch || undefined,

        sortBy: "name",

        sortOrder: "asc",
      }
    );

  const categories =
    categoryQuery.data?.items ?? [];

  const pagination =
    categoryQuery.data?.pagination;

  // ===================================
  // Selected Category Identifiers
  // ===================================

  const selectedIds =
    Array.from(
      new Set(value)
    ).filter(isValidResourceId);

  // ===================================
  // Selected Category Detail Queries
  // ===================================

  const selectedCategoryQueries =
    useQueries({
      queries: selectedIds.map(
        (categoryId) => ({
          queryKey:
            keys.wasteCategories.detail(
              categoryId
            ),

          queryFn: ({
            signal,
          }: {
            signal: AbortSignal;
          }) =>
            adminWasteCategoryService.detail(
              categoryId,
              signal
            ),

          enabled:
            hasValidScope &&
            isValidResourceId(
              categoryId
            ),
        })
      ),
    });

  // ===================================
  // Selected Category Information Map
  // ===================================

  const categoryMap =
    new Map<string, SelectedCategory>();

  // Preserve information about categories
  // selected on previous listing pages.

  for (const category of Object.values(
    selectedCategoryCache
  )) {
    categoryMap.set(
      category.id,
      category
    );
  }

  // Add currently loaded listing records.

  for (const category of categories) {
    if (
      !category ||
      !isValidResourceId(category._id)
    ) {
      continue;
    }

    categoryMap.set(
      category._id,
      {
        id: category._id,

        name: category.name,

        isActive: category.isActive,
      }
    );
  }

  // Add protected category detail records.

  for (
    const query of selectedCategoryQueries
  ) {
    const category =
      query.data;

    if (
      !category ||
      !isValidResourceId(category._id) ||
      !selectedIds.includes(category._id)
    ) {
      continue;
    }

    categoryMap.set(
      category._id,
      {
        id: category._id,

        name: category.name,

        isActive:
          category.isActive,
      }
    );
  }

  // ===================================
  // Toggle Category Selection
  // ===================================

  function toggleCategory(
    category: SelectedCategory
  ) {
    if (
      disabled ||
      !hasValidScope ||
      categoryQuery.isFetching ||
      categoryQuery.isError ||
      isSearchPending ||
      !isValidResourceId(category.id)
    ) {
      return;
    }

    // Existing selections may be removed.

    if (
      value.includes(category.id)
    ) {
      onChange(
        value.filter(
          (item) =>
            item !== category.id
        )
      );

      return;
    }

    // New inactive categories cannot be
    // assigned to a recycling center.
    //
    // Existing inactive category references
    // may be retained or selected again
    // before saving the current form.

    if (
      !category.isActive &&
      !originalCategoryIds.includes(
        category.id
      )
    ) {
      return;
    }

    setSelectedCategoryCache(
      (previous) => ({
        ...previous,

        [category.id]: category,
      })
    );

    onChange([
      ...value,

      category.id,
    ]);
  }

  // ===================================
  // Remove Selected Category
  // ===================================

  function removeCategory(
    categoryId: string
  ) {
    if (
      disabled ||
      !hasValidScope
    ) {
      return;
    }

    onChange(
      value.filter(
        (item) => item !== categoryId
      )
    );
  }

  // ===================================
  // Refresh Category Listing
  // ===================================

  function refreshCategories() {
    if (
      disabled ||
      !hasValidScope ||
      categoryQuery.isFetching ||
      isSearchPending
    ) {
      return;
    }

    void categoryQuery.refetch();
  }

  // ===================================
  // Category Pagination
  // ===================================

  function changePage(
    nextPage: number
  ) {
    if (
      disabled ||
      !hasValidScope ||
      categoryQuery.isFetching ||
      categoryQuery.isError ||
      isSearchPending ||
      !pagination ||
      !Number.isSafeInteger(nextPage) ||
      nextPage < 1 ||
      nextPage > pagination.totalPages
    ) {
      return;
    }

    setPage(nextPage);
  }

  // ===================================
  // Invalid Administrator Scope
  // ===================================

  if (!hasValidScope) {
    return (
      <div
        role="alert"
        className="
          rounded-xl border
          border-destructive/25
          bg-danger-muted
          p-4 text-sm
          text-destructive
        "
      >
        Administrator authorization is
        required to manage accepted waste
        categories.
      </div>
    );
  }

  // ===================================
  // Category Selection Interface
  // ===================================

  return (
    <section
      aria-label="Accepted waste category selection"
      className="space-y-4 rounded-xl border p-4"
    >
      {/* Section Heading */}

      <div className="flex items-start gap-3">
        <Recycle
          className="
            mt-0.5 size-5 shrink-0
            text-primary
          "
          aria-hidden="true"
        />

        <div className="space-y-1">
          <h3 className="text-sm font-semibold">
            Accepted waste categories
          </h3>

          <p className="text-xs leading-relaxed text-muted-foreground">
            Select the waste categories this
            facility can process. Existing
            inactive categories may be
            retained, but new inactive
            categories cannot be assigned.
          </p>
        </div>
      </div>

      {/* Selected Categories */}

      <div className="space-y-3 rounded-xl bg-muted/30 p-3">
        <p
          aria-live="polite"
          className="text-sm font-medium"
        >
          {value.length} selected
          {value.length === 1
            ? " category"
            : " categories"}
        </p>

        {value.length === 0 ? (
          <p className="text-xs text-muted-foreground">
            No accepted categories selected.
          </p>
        ) : (
          <div className="space-y-2">
            {value.map(
              (categoryId) => {
                const category =
                  categoryMap.get(
                    categoryId
                  );

                const queryIndex =
                  selectedIds.indexOf(
                    categoryId
                  );

                const detailQuery =
                  queryIndex >= 0
                    ? selectedCategoryQueries[
                        queryIndex
                      ]
                    : undefined;

                const isLoading =
                  !category &&
                  Boolean(
                    detailQuery?.isPending
                  );

                return (
                  <div
                    key={categoryId}
                    className="
                      flex min-w-0 items-center
                      justify-between gap-3
                      rounded-lg border bg-card
                      p-2.5
                    "
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      {isLoading ? (
                        <>
                          <Skeleton className="h-4 w-32 max-w-full" />

                          <Skeleton className="h-3 w-20" />
                        </>
                      ) : (
                        <>
                          <p className="wrap-break-word text-sm font-medium">
                            {category?.name ??
                              "Category details unavailable"}
                          </p>

                          {category &&
                            !category.isActive && (
                              <Badge variant="outline">
                                Inactive
                              </Badge>
                            )}

                          {category &&
                            !category.isActive &&
                            originalCategoryIds.includes(
                              categoryId
                            ) && (
                              <p className="text-xs text-muted-foreground">
                                Previously assigned
                                category
                              </p>
                            )}

                          {!category && (
                            <p className="break-all font-mono text-xs text-muted-foreground">
                              {categoryId}
                            </p>
                          )}
                        </>
                      )}

                      {detailQuery?.isError && (
                        <p className="text-xs text-muted-foreground">
                          Category information could
                          not be refreshed.
                        </p>
                      )}
                    </div>

                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      disabled={disabled}
                      aria-label={`Remove ${category?.name ?? categoryId}`}
                      className="shrink-0"
                      onClick={() =>
                        removeCategory(
                          categoryId
                        )
                      }
                    >
                      <X
                        className="size-4"
                        aria-hidden="true"
                      />
                    </Button>
                  </div>
                );
              }
            )}
          </div>
        )}
      </div>

      {/* Category Search */}

      <div className="space-y-2">
        <Label htmlFor={`${id}-search`}>
          Find waste categories
        </Label>

        <div className="relative">
          <Search
            className="
              pointer-events-none absolute
              left-3 top-1/2 size-4
              -translate-y-1/2
              text-muted-foreground
            "
            aria-hidden="true"
          />

          <Input
            id={`${id}-search`}
            value={search}
            disabled={disabled}
            maxLength={
              RECYCLING_CENTER_LIMITS.categorySearchMaxLength
            }
            placeholder="Search categories..."
            className="pl-9"
            onChange={(event) => {
              setSearch(
                event.target.value
              );

              setPage(1);
            }}
          />
        </div>
      </div>

      {/* Category Listing Loading */}

      {(categoryQuery.isPending ||
        isSearchPending) && (
        <div
          role="status"
          aria-label="Loading waste categories"
          className="space-y-2"
        >
          <span className="sr-only">
            Loading waste categories...
          </span>

          {Array.from(
            { length: 4 },
            (_, index) => (
              <Skeleton
                key={index}
                className="h-12 w-full"
              />
            )
          )}
        </div>
      )}

      {/* Category Query Error */}

      {!isSearchPending &&
        categoryQuery.isError && (
          <div
            role="alert"
            className="
              space-y-3 rounded-xl
              bg-warning-muted p-3
            "
          >
            <p className="text-xs text-muted-foreground">
              Unable to load waste categories.
              Your existing selections have
              been preserved.
            </p>

            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={
                disabled ||
                categoryQuery.isFetching
              }
              onClick={refreshCategories}
            >
              <RefreshCw
                className="size-4"
                aria-hidden="true"
              />

              Retry
            </Button>
          </div>
        )}

      {/* Available Categories */}

      {!isSearchPending &&
        categoryQuery.isSuccess &&
        !categoryQuery.isError && (
          <div className="space-y-3">

            {/* Background Refresh */}

            {categoryQuery.isFetching && (
              <div
                role="status"
                className="
                  flex items-center gap-2
                  text-xs text-muted-foreground
                "
              >
                <RefreshCw
                  className="
                    size-3.5
                    motion-safe:animate-spin
                  "
                  aria-hidden="true"
                />

                Updating categories...
              </div>
            )}

            {/* Category Results */}

            {categories.length === 0 ? (
              <div className="space-y-3 rounded-lg border p-4 text-center">
                <p className="text-xs text-muted-foreground">
                  No matching waste categories.
                </p>

                {page > 1 && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    disabled={
                      disabled ||
                      categoryQuery.isFetching
                    }
                    onClick={() => setPage(1)}
                  >
                    Return to First Page
                  </Button>
                )}
              </div>
            ) : (
              <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
                {categories.map(
                  (category) => {
                    const checked =
                      value.includes(
                        category._id
                      );

                    const isOriginal =
                      originalCategoryIds.includes(
                        category._id
                      );

                    const eligible =
                      category.isActive ||
                      checked ||
                      isOriginal;

                    const checkboxId =
                      `${id}-${category._id}`;

                    return (
                      <div
                        key={category._id}
                        className="
                          flex items-start gap-3
                          rounded-lg border p-3
                        "
                      >
                        <Checkbox
                          id={checkboxId}
                          checked={checked}
                          disabled={
                            disabled ||
                            categoryQuery.isFetching ||
                            !eligible ||
                            !isValidResourceId(
                              category._id
                            )
                          }
                          onCheckedChange={() =>
                            toggleCategory({
                              id: category._id,

                              name: category.name,

                              isActive:
                                category.isActive,
                            })
                          }
                        />

                        <div className="min-w-0 flex-1 space-y-1">
                          <Label
                            htmlFor={checkboxId}
                            className="wrap-break-word"
                          >
                            {category.name}
                          </Label>

                          <p className="text-xs text-muted-foreground">
                            {category.isActive
                              ? "Active category"
                              : isOriginal
                                ? "Inactive — previously assigned"
                                : "Inactive — unavailable for new assignment"}
                          </p>
                        </div>

                        {checked && (
                          <Badge variant="secondary">
                            Selected
                          </Badge>
                        )}
                      </div>
                    );
                  }
                )}
              </div>
            )}

            {/* Category Pagination */}

            {pagination &&
              pagination.totalPages > 1 && (
                <div className="flex items-center justify-between gap-2">
                  <Button
                    type="button"
                    size="icon"
                    variant="outline"
                    aria-label="Previous category page"
                    disabled={
                      disabled ||
                      categoryQuery.isFetching ||
                      page <= 1
                    }
                    onClick={() =>
                      changePage(page - 1)
                    }
                  >
                    <ChevronLeft
                      className="size-4"
                      aria-hidden="true"
                    />
                  </Button>

                  <p className="text-xs text-muted-foreground">
                    Page {page} of{" "}
                    {pagination.totalPages}
                  </p>

                  <Button
                    type="button"
                    size="icon"
                    variant="outline"
                    aria-label="Next category page"
                    disabled={
                      disabled ||
                      categoryQuery.isFetching ||
                      page >=
                        pagination.totalPages
                    }
                    onClick={() =>
                      changePage(page + 1)
                    }
                  >
                    <ChevronRight
                      className="size-4"
                      aria-hidden="true"
                    />
                  </Button>
                </div>
              )}
          </div>
        )}

      {/* Form Validation Error */}

      {error && (
        <p
          role="alert"
          className="text-xs text-destructive"
        >
          {error}
        </p>
      )}
    </section>
  );
}
