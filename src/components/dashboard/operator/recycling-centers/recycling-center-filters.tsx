"use client";

import {
  Search,
  SlidersHorizontal,
  RotateCcw,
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

// =====================================
// Recycling Center Filters
// =====================================

export type RecyclingCenterSort =
  | "name-asc"
  | "name-desc"
  | "city-asc"
  | "newest"
  | "oldest";

export interface RecyclingCenterFiltersValue {
  search: string;

  city: string;

  categoryId: string;

  sort: RecyclingCenterSort;

  page: number;
}

export const DEFAULT_RECYCLING_CENTER_FILTERS:
  RecyclingCenterFiltersValue = {
    search: "",

    city: "",

    categoryId: "all",

    sort: "name-asc",

    page: 1,
  };

// =====================================
// Category Options
// =====================================

interface CategoryOption {
  id: string;

  name: string;
}

// =====================================
// Filter Properties
// =====================================

interface RecyclingCenterFiltersProps {
  filters: RecyclingCenterFiltersValue;

  categories: readonly CategoryOption[];

  categoriesLoading?: boolean;

  categoriesUnavailable?: boolean;

  onChange: (
    changes: Partial<
      RecyclingCenterFiltersValue
    >
  ) => void;

  onReset: () => void;
}

// =====================================
// Recycling Center Filter Panel
// =====================================

export function RecyclingCenterFilters({
  filters,
  categories,
  categoriesLoading = false,
  categoriesUnavailable = false,
  onChange,
  onReset,
}: RecyclingCenterFiltersProps) {
  const sortOptions: {
    value: RecyclingCenterSort;

    label: string;
  }[] = [
    {
      value: "name-asc",

      label: "Name: A–Z",
    },
    {
      value: "name-desc",

      label: "Name: Z–A",
    },
    {
      value: "city-asc",

      label: "City: A–Z",
    },
    {
      value: "newest",

      label: "Newest First",
    },
    {
      value: "oldest",

      label: "Oldest First",
    },
  ];

  return (
    <section className="space-y-5 rounded-2xl border bg-card p-4 sm:p-5">

      {/* Filter Header */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal
            className="size-5 text-primary"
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
          onClick={onReset}
        >
          <RotateCcw
            className="size-4"
            aria-hidden="true"
          />

          Reset Filters
        </Button>
      </div>

      {/* Search */}

      <div className="space-y-2">
        <Label htmlFor="recycling-center-search">
          Search recycling centers
        </Label>

        <div className="relative">
          <Search
            className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />

          <Input
            id="recycling-center-search"
            value={filters.search}
            maxLength={100}
            placeholder="Search name, address or city..."
            className="pl-9"
            onChange={(event) =>
              onChange({
                search:
                  event.target.value,
              })
            }
          />
        </div>
      </div>

      {/* Secondary Filters */}

      <div className="grid gap-4 md:grid-cols-3">

        {/* City */}

        <div className="space-y-2">
          <Label htmlFor="recycling-center-city">
            City or district
          </Label>

          <Input
            id="recycling-center-city"
            value={filters.city}
            maxLength={100}
            placeholder="All cities"
            onChange={(event) =>
              onChange({
                city:
                  event.target.value,
              })
            }
          />

          {filters.city.trim().length === 1 && (
            <p className="text-xs text-muted-foreground">
              Enter at least two characters.
            </p>
          )}
        </div>

        {/* Waste Category */}

        <div className="min-w-0 space-y-2">
          <Label htmlFor="recycling-center-category">
            Accepted waste category
          </Label>

          <Select
            value={filters.categoryId}
            disabled={
              categoriesLoading ||
              categoriesUnavailable
            }
            onValueChange={(categoryId) =>
              onChange({
                categoryId,
              })
            }
          >
            <SelectTrigger
              id="recycling-center-category"
              className="w-full"
            >
              <SelectValue
                placeholder={
                  categoriesLoading
                    ? "Loading categories..."
                    : "All categories"
                }
              />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">
                All Categories
              </SelectItem>

              {categories.map(
                (category) => (
                  <SelectItem
                    key={category.id}
                    value={category.id}
                  >
                    {category.name}
                  </SelectItem>
                )
              )}
            </SelectContent>
          </Select>

          {categoriesUnavailable && (
            <p className="text-xs text-warning">
              Category filters are temporarily unavailable.
            </p>
          )}
        </div>

        {/* Sorting */}

        <div className="space-y-2">
          <Label htmlFor="recycling-center-sort">
            Sort by
          </Label>

          <Select
            value={filters.sort}
            onValueChange={(value) => {
              const option =
                sortOptions.find(
                  (item) =>
                    item.value === value
                );

              if (option) {
                onChange({
                  sort: option.value,
                });
              }
            }}
          >
            <SelectTrigger
              id="recycling-center-sort"
              className="w-full"
            >
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              {sortOptions.map(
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