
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
  ADMIN_RESOURCE_CONFIG,
  ADMIN_RESOURCE_LIMITS,
  hasActiveResourceFilters,
  type AdminResourceFilters,
  type ManagedResourceType,
  type ResourceSortOption,
} from "@/lib/resources/admin-resource-management";

// =====================================
// Resource Filter Properties
// =====================================

interface AdminResourceFiltersProps<
  TSort extends string
> {
  resourceType: ManagedResourceType;

  filters: AdminResourceFilters<TSort>;

  defaultSort: TSort;

  sortOptions:
    readonly ResourceSortOption<TSort>[];

  disabled?: boolean;

  onChange: (
    changes:
      Partial<AdminResourceFilters<TSort>>
  ) => void;

  onReset: () => void;
}

// =====================================
// Administrator Resource Filters
// =====================================

export function AdminResourceFiltersPanel<
  TSort extends string
>({
  resourceType,

  filters,

  defaultSort,

  sortOptions,

  disabled = false,

  onChange,

  onReset,
}: AdminResourceFiltersProps<TSort>) {
  const id = useId();

  const config =
    ADMIN_RESOURCE_CONFIG[resourceType];

  const hasFilters =
    hasActiveResourceFilters(
      filters,
      defaultSort
    );

  return (
    <section
      aria-label="Resource search and filters"
      className="
        space-y-5 rounded-2xl
        border bg-card p-5 sm:p-6
      "
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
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
          disabled={disabled || !hasFilters}
          onClick={onReset}
        >
          <RotateCcw className="size-4" />

          Reset
        </Button>
      </div>

      <div
        className="
          grid gap-4 sm:grid-cols-2
          xl:grid-cols-[minmax(0,2fr)_1fr_1fr_1fr]
        "
      >
        {/* Resource Search */}

        <div className="min-w-0 space-y-2 sm:col-span-2 xl:col-span-1">
          <Label htmlFor={`${id}-search`}>
            Search {config.plural}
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
              value={filters.search}
              disabled={disabled}
              maxLength={
                ADMIN_RESOURCE_LIMITS.searchMaxLength
              }
              placeholder={
                config.searchPlaceholder
              }
              className="pl-9"
              onChange={(event) =>
                onChange({
                  search: event.target.value,
                })
              }
            />
          </div>
        </div>

        {/* Resource Availability */}

        <div className="min-w-0 space-y-2">
          <Label htmlFor={`${id}-status`}>
            Status
          </Label>

          <Select
            value={filters.status}
            disabled={disabled}
            onValueChange={(value) => {
              if (
                value === "all" ||
                value === "active" ||
                value === "inactive"
              ) {
                onChange({
                  status: value,
                });
              }
            }}
          >
            <SelectTrigger
              id={`${id}-status`}
              className="w-full"
            >
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">
                All statuses
              </SelectItem>

              <SelectItem value="active">
                Active
              </SelectItem>

              <SelectItem value="inactive">
                Inactive
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Sort Field */}

        <div className="min-w-0 space-y-2">
          <Label htmlFor={`${id}-sort`}>
            Sort by
          </Label>

          <Select
            value={filters.sortBy}
            disabled={disabled}
            onValueChange={(value) => {
              const option =
                sortOptions.find(
                  (item) => item.value === value
                );

              if (option) {
                onChange({
                  sortBy: option.value,
                });
              }
            }}
          >
            <SelectTrigger
              id={`${id}-sort`}
              className="w-full"
            >
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem
                  key={option.value}
                  value={option.value}
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Sort Direction */}

        <div className="min-w-0 space-y-2">
          <Label htmlFor={`${id}-order`}>
            Sort order
          </Label>

          <Select
            value={filters.sortOrder}
            disabled={disabled}
            onValueChange={(value) => {
              if (
                value === "asc" ||
                value === "desc"
              ) {
                onChange({
                  sortOrder: value,
                });
              }
            }}
          >
            <SelectTrigger
              id={`${id}-order`}
              className="w-full"
            >
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="asc">
                Ascending
              </SelectItem>

              <SelectItem value="desc">
                Descending
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </section>
  );
}
