
"use client";

import {
  useId,
  useState,
} from "react";

import {
  Check,
  Search,
  Truck,
  RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";

import { Skeleton } from "@/components/ui/skeleton";

import {
  AccountStatusBadge,
} from "@/components/shared/status-badge";

import {
  ResourcePagination,
} from "@/components/public/resource-pagination";

import {
  useActiveOperators,
} from "@/hooks/queries/use-user-management";

import {
  useDebouncedValue,
} from "@/hooks/use-debounced-value";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import {
  ADMIN_COLLECTION_LIMITS,
  isValidAdminOperatorId,
} from "@/lib/collection/admin-collection";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

import type {
  ManagedUser,
} from "@/types/user-management";

// =====================================
// Active Operator Selector Props
// =====================================

interface ActiveOperatorSelectProps {
  scope: ProtectedQueryScope;

  selectedOperator: ManagedUser | null;

  onSelect: (
    operator: ManagedUser | null
  ) => void;

  excludedOperatorId?: string | null;

  disabled?: boolean;
}

// =====================================
// Active Operator Selector
// =====================================

export function ActiveOperatorSelect({
  scope,

  selectedOperator,

  onSelect,

  excludedOperatorId,

  disabled = false,
}: ActiveOperatorSelectProps) {
  const searchId = useId();

  const [search, setSearch] =
    useState("");

  const [page, setPage] =
    useState(1);

  const debouncedSearch =
    useDebouncedValue(
      search.trim(),
      350
    );

  const isSearchPending =
    search.trim() !== debouncedSearch;

  // ===================================
  // Protected Active Operator Query
  // ===================================

  const query = useActiveOperators(
    scope,
    {
      page,

      limit:
        ADMIN_COLLECTION_LIMITS.operatorPageSize,

      search:
        debouncedSearch || undefined,
    }
  );

  const state =
    resolveQueryState(query);

  // ===================================
  // Filter Eligible Operators
  // ===================================

  const operators =
    state.status === "success"
      ? state.data.items.filter(
          (operator) =>
            operator.role === "operator" &&
            operator.accountStatus === "ACTIVE" &&
            isValidAdminOperatorId(
              operator.userId
            ) &&
            operator.userId !== excludedOperatorId
        )
      : [];

  // ===================================
  // Pagination Handler
  // ===================================

  function handlePageChange(
    nextPage: number
  ) {
    if (
      disabled ||
      query.isFetching ||
      isSearchPending ||
      !Number.isSafeInteger(nextPage) ||
      nextPage < 1
    ) {
      return;
    }

    const totalPages =
      query.data?.pagination.totalPages;

    if (
      totalPages !== undefined &&
      nextPage > totalPages
    ) {
      return;
    }

    setPage(nextPage);
  }

  // ===================================
  // Operator Selection Interface
  // ===================================

  return (
    <div className="min-w-0 space-y-4">

      {/* Selected Operator */}

      {selectedOperator && (
        <div
          className="
            flex flex-wrap items-center
            justify-between gap-3 rounded-xl
            border border-emerald-500/30
            bg-emerald-500/5 p-4
          "
        >
          <div className="flex min-w-0 items-center gap-3">
            <Check
              className="size-5 shrink-0 text-success"
              aria-hidden="true"
            />

            <div className="min-w-0 space-y-1">
              <p className="text-xs font-medium text-success">
                Selected operator
              </p>

              <p className="wrap-break-word text-sm font-semibold">
                {selectedOperator.name}
              </p>

              <p className="wrap-break-word text-xs text-muted-foreground">
                {selectedOperator.email}
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={() => onSelect(null)}
          >
            Clear
          </Button>
        </div>
      )}

      {/* Operator Search */}

      <div className="space-y-2">
        <Label htmlFor={searchId}>
          Search active operators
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
            id={searchId}
            value={search}
            disabled={disabled}
            maxLength={100}
            placeholder="Search by name or email..."
            className="pl-9"
            onChange={(event) => {
              setSearch(event.target.value);

              setPage(1);
            }}
          />
        </div>
      </div>

      {/* Loading Operators */}

      {(isSearchPending ||
        state.status === "loading") && (
        <div
          role="status"
          aria-label="Loading active operators"
          className="space-y-3"
        >
          {Array.from(
            { length: 3 },
            (_, index) => (
              <div
                key={index}
                className="space-y-2 rounded-xl border p-4"
              >
                <Skeleton className="h-5 w-40" />

                <Skeleton className="h-4 w-56 max-w-full" />
              </div>
            )
          )}
        </div>
      )}

      {/* Pending Or Failed Query */}

      {!isSearchPending &&
        (state.status === "error" ||
          state.status === "pending" ||
          state.status === "empty") && (
          <div
            role="alert"
            className="
              space-y-3 rounded-xl
              border bg-muted/30 p-4
            "
          >
            <p className="text-sm text-muted-foreground">
              {state.status === "error"
                ? state.message
                : "Active operator information is currently unavailable."}
            </p>

            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={
                disabled ||
                query.isFetching
              }
              onClick={() => {
                void query.refetch();
              }}
            >
              <RefreshCw
                className="size-4"
                aria-hidden="true"
              />

              Try Again
            </Button>
          </div>
        )}

      {/* Operator Results */}

      {!isSearchPending &&
        state.status === "success" && (
          <div className="space-y-4">

            {state.refreshError && (
              <div
                role="alert"
                className="space-y-3 rounded-xl bg-warning-muted p-3"
              >
                <p className="text-sm text-warning">
                  Operator information could not
                  be refreshed. Refresh the list
                  before selecting an operator.
                </p>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={
                    disabled ||
                    query.isFetching
                  }
                  onClick={() => {
                    void query.refetch();
                  }}
                >
                  Retry
                </Button>
              </div>
            )}

            {operators.length > 0 ? (
              <div
                role="group"
                aria-label="Available active operators"
                className="
                  max-h-72 space-y-2
                  overflow-y-auto pr-1
                "
              >
                {operators.map((operator) => {
                  const isSelected =
                    selectedOperator?.userId ===
                    operator.userId;

                  return (
                    <button
                      key={operator.userId}
                      type="button"
                      aria-pressed={isSelected}
                      disabled={
                        disabled ||
                        query.isFetching ||
                        Boolean(
                          state.refreshError
                        )
                      }
                      onClick={() => {
                        onSelect(operator);
                      }}
                      className={`
                        flex w-full min-w-0
                        items-start gap-3
                        rounded-xl border p-4
                        text-left transition-colors
                        focus-visible:outline-none
                        focus-visible:ring-2
                        focus-visible:ring-ring
                        disabled:cursor-not-allowed
                        disabled:opacity-60
                        ${
                          isSelected
                            ? "border-emerald-500 bg-emerald-500/5"
                            : "bg-card hover:bg-muted/50"
                        }
                      `}
                    >
                      <div
                        className="
                          flex size-10 shrink-0
                          items-center justify-center
                          rounded-xl bg-muted
                        "
                      >
                        <Truck
                          className="size-5 text-muted-foreground"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="wrap-break-word text-sm font-semibold">
                          {operator.name}
                        </p>

                        <p className="wrap-break-word text-xs text-muted-foreground">
                          {operator.email}
                        </p>

                        {operator.phone && (
                          <p className="wrap-break-word text-xs text-muted-foreground">
                            {operator.phone}
                          </p>
                        )}

                        <AccountStatusBadge
                          status={operator.accountStatus}
                        />
                      </div>

                      {isSelected && (
                        <Check
                          className="size-5 shrink-0 text-success"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="space-y-2 rounded-xl border border-dashed p-6 text-center">
                <Truck
                  className="mx-auto size-8 text-muted-foreground"
                  aria-hidden="true"
                />

                <p className="text-sm font-medium">
                  No eligible operators on this page
                </p>

                <p className="text-xs text-muted-foreground">
                  Try another search or browse
                  the remaining pages.
                </p>
              </div>
            )}

            <ResourcePagination
              pagination={state.data.pagination}
              onPageChange={handlePageChange}
              disabled={
                disabled ||
                query.isFetching ||
                isSearchPending
              }
            />
          </div>
        )}
    </div>
  );
}
