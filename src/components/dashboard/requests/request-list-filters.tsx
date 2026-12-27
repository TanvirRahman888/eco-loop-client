"use client";

import {
  SlidersHorizontal,
  RotateCcw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";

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
  REQUEST_STATUS_OPTIONS,
  PAYMENT_STATUS_OPTIONS,
  PROCESSING_STATUS_OPTIONS,
} from "@/lib/collection/collection-constants";

import {
  REQUEST_SORT_OPTIONS,
  hasActiveRequestFilters,
  isRequestSortOption,
  type RequestListFilters,
} from "@/lib/collection/collection-list";

// =====================================
// Request List Filters Properties
// =====================================

interface RequestListFiltersProps {
  filters: RequestListFilters;

  onChange: (
    changes: Partial<RequestListFilters>
  ) => void;

  onReset: () => void;
}

// =====================================
// Request List Filters
// =====================================

export function RequestListFiltersPanel({
  filters,
  onChange,
  onReset,
}: RequestListFiltersProps) {
  return (
    <section
      aria-labelledby="request-filters-heading"
      className="space-y-5 rounded-2xl border bg-card p-5 shadow-sm"
    >
      {/* Filter Header */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <SlidersHorizontal
            className="size-5 text-primary"
            aria-hidden="true"
          />

          <h2
            id="request-filters-heading"
            className="font-semibold"
          >
            Search and filters
          </h2>
        </div>

        <Button
          type="button"
          variant="ghost"
          size="sm"
          disabled={
            !hasActiveRequestFilters(filters)
          }
          onClick={onReset}
        >
          <RotateCcw
            className="size-4"
            aria-hidden="true"
          />

          Reset Filters
        </Button>
      </div>

      {/* Request Search */}

      <ResourceSearch
        value={filters.search}
        label="Search collection requests"
        placeholder="Search collection requests..."
        onChange={(search) =>
          onChange({ search })
        }
      />

      {/* Filter Controls */}

      <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">

        {/* Request Status */}

        <div className="space-y-2">
          <Label htmlFor="filter-request-status">
            Request status
          </Label>

          <Select
            value={filters.status}
            onValueChange={(value) => {
              if (value === "all") {
                onChange({
                  status: "all",
                });

                return;
              }

              const option =
                REQUEST_STATUS_OPTIONS.find(
                  (item) =>
                    item.value === value
                );

              if (option) {
                onChange({
                  status: option.value,
                });
              }
            }}
          >
            <SelectTrigger
              id="filter-request-status"
              className="w-full"
            >
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">
                All Request Statuses
              </SelectItem>

              {REQUEST_STATUS_OPTIONS.map(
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

        {/* Payment Status */}

        <div className="space-y-2">
          <Label htmlFor="filter-payment-status">
            Payment status
          </Label>

          <Select
            value={filters.paymentStatus}
            onValueChange={(value) => {
              if (value === "all") {
                onChange({
                  paymentStatus: "all",
                });

                return;
              }

              const option =
                PAYMENT_STATUS_OPTIONS.find(
                  (item) =>
                    item.value === value
                );

              if (option) {
                onChange({
                  paymentStatus: option.value,
                });
              }
            }}
          >
            <SelectTrigger
              id="filter-payment-status"
              className="w-full"
            >
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">
                All Payment Statuses
              </SelectItem>

              {PAYMENT_STATUS_OPTIONS.map(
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

        {/* Recycling Status */}

        <div className="space-y-2">
          <Label htmlFor="filter-processing-status">
            Recycling status
          </Label>

          <Select
            value={filters.processingStatus}
            onValueChange={(value) => {
              if (value === "all") {
                onChange({
                  processingStatus: "all",
                });

                return;
              }

              const option =
                PROCESSING_STATUS_OPTIONS.find(
                  (item) =>
                    item.value === value
                );

              if (option) {
                onChange({
                  processingStatus: option.value,
                });
              }
            }}
          >
            <SelectTrigger
              id="filter-processing-status"
              className="w-full"
            >
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">
                All Recycling Statuses
              </SelectItem>

              {PROCESSING_STATUS_OPTIONS.map(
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

        {/* Sorting */}

        <div className="space-y-2">
          <Label htmlFor="filter-request-sort">
            Sort by
          </Label>

          <Select
            value={filters.sort}
            onValueChange={(value) => {
              if (
                isRequestSortOption(value)
              ) {
                onChange({
                  sort: value,
                });
              }
            }}
          >
            <SelectTrigger
              id="filter-request-sort"
              className="w-full"
            >
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              {Object.entries(
                REQUEST_SORT_OPTIONS
              ).map(([value, option]) => (
                <SelectItem
                  key={value}
                  value={value}
                >
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

      </div>
    </section>
  );
}