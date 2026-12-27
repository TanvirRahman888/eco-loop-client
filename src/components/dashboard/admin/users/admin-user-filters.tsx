
"use client";

import { useId } from "react";

import {
  Search,
  RotateCcw,
  SlidersHorizontal,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  ADMIN_USER_CONFIG,
  ADMIN_USER_LIMITS,
  ACCOUNT_STATUS_OPTIONS,
  USER_SORT_OPTIONS,
  hasActiveUserFilters,
  type ManagedAccountRole,
  type AdminUserFilters,
  type AccountStatusFilter,
} from "@/lib/users/admin-user-management";

import type {
  SortOrder,
} from "@/types/api";

// =====================================
// User Filters Props
// =====================================

interface AdminUserFiltersProps {
  role: ManagedAccountRole;

  filters: AdminUserFilters;

  onChange: (
    changes: Partial<AdminUserFilters>
  ) => void;

  onReset: () => void;
}

// =====================================
// Administrator User Filters
// =====================================

export function AdminUserFiltersPanel({
  role,

  filters,

  onChange,

  onReset,
}: AdminUserFiltersProps) {
  const searchId = useId();

  const statusId = useId();

  const sortId = useId();

  const config = ADMIN_USER_CONFIG[role];

  const hasFilters =
    hasActiveUserFilters(filters);

  return (
    <section
      aria-label="User management filters"
      className="
        space-y-5 rounded-2xl
        border bg-card p-5 sm:p-6
      "
    >
      {/* Filter Heading */}

      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal
            className="size-4 text-muted-foreground"
            aria-hidden="true"
          />

          <h2 className="font-semibold">
            Search and filters
          </h2>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={!hasFilters}
          onClick={onReset}
        >
          <RotateCcw
            className="size-4"
            aria-hidden="true"
          />

          Reset
        </Button>
      </div>

      <div
        className="
          grid gap-4 md:grid-cols-2
          xl:grid-cols-[minmax(0,2fr)_1fr_1fr]
        "
      >
        {/* Search */}

        <div className="min-w-0 space-y-2 md:col-span-2 xl:col-span-1">
          <Label htmlFor={searchId}>
            Search {config.plural}
          </Label>

          <div className="relative">
            <Search
              className="
                pointer-events-none
                absolute left-3 top-1/2
                size-4 -translate-y-1/2
                text-muted-foreground
              "
              aria-hidden="true"
            />

            <Input
              id={searchId}
              value={filters.search}
              maxLength={
                ADMIN_USER_LIMITS.searchMaxLength
              }
              placeholder={
                config.searchPlaceholder
              }
              className="pl-9"
              onChange={(event) => {
                onChange({
                  search: event.target.value,
                });
              }}
            />
          </div>
        </div>

        {/* Account Status */}

        <div className="min-w-0 space-y-2">
          <Label htmlFor={statusId}>
            Account status
          </Label>

          <Select
            value={filters.accountStatus}
            onValueChange={(value) => {
              if (
                value === "all" ||
                value === "ACTIVE" ||
                value === "INACTIVE"
              ) {
                onChange({
                  accountStatus:
                    value as AccountStatusFilter,
                });
              }
            }}
          >
            <SelectTrigger
              id={statusId}
              className="w-full"
            >
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              {ACCOUNT_STATUS_OPTIONS.map(
                (option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                  >
                    {option.label}
                  </SelectItem>
                )
              )}
            </SelectContent>
          </Select>
        </div>

        {/* Sort Order */}

        <div className="min-w-0 space-y-2">
          <Label htmlFor={sortId}>
            Sort accounts
          </Label>

          <Select
            value={filters.sortOrder}
            onValueChange={(value) => {
              if (
                value === "asc" ||
                value === "desc"
              ) {
                onChange({
                  sortOrder:
                    value as SortOrder,
                });
              }
            }}
          >
            <SelectTrigger
              id={sortId}
              className="w-full"
            >
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              {USER_SORT_OPTIONS.map(
                (option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value}
                  >
                    {option.label}
                  </SelectItem>
                )
              )}
            </SelectContent>
          </Select>
        </div>
      </div>
    </section>
  );
}
