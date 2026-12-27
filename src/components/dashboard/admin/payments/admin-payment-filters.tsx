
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
  ADMIN_PAYMENT_LIMITS,
  PAYMENT_ATTEMPT_STATUSES,
  PAYMENT_STATUS_LABELS,
  PAYMENT_SORT_OPTIONS,
  isPaymentAttemptStatus,
  hasActivePaymentFilters,
  type AdminPaymentFilters,
  type PaymentFilterErrors,
} from "@/lib/payments/admin-payment-management";

// =====================================
// Payment Filter Properties
// =====================================

interface AdminPaymentFiltersProps {
  filters: AdminPaymentFilters;

  errors: PaymentFilterErrors;

  onChange: (
    changes:
      Partial<AdminPaymentFilters>
  ) => void;

  onReset: () => void;
}

// =====================================
// Administrator Payment Filters
// =====================================

export function AdminPaymentFiltersPanel({
  filters,

  errors,

  onChange,

  onReset,
}: AdminPaymentFiltersProps) {
  const id = useId();

  const hasFilters =
    hasActivePaymentFilters(
      filters
    );

  return (
    <section
      aria-label="Payment search and filters"
      className="
        space-y-5 rounded-2xl
        border bg-card p-5 sm:p-6
      "
    >
      {/* Filter Header */}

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
          size="sm"
          variant="ghost"
          disabled={!hasFilters}
          onClick={onReset}
        >
          <RotateCcw className="size-4" />

          Reset Filters
        </Button>
      </div>

      {/* Primary Filters */}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="min-w-0 space-y-2 sm:col-span-2">
          <Label htmlFor={`${id}-search`}>
            Search transactions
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
              value={filters.searchTerm}
              maxLength={
                ADMIN_PAYMENT_LIMITS.searchMaxLength
              }
              placeholder="Transaction ID or request number..."
              className="pl-9"
              aria-invalid={
                Boolean(errors.searchTerm)
              }
              onChange={(event) =>
                onChange({
                  searchTerm:
                    event.target.value,
                })
              }
            />
          </div>

          {errors.searchTerm && (
            <p role="alert" className="text-xs text-destructive">
              {errors.searchTerm}
            </p>
          )}
        </div>

        {/* Payment Status */}

        <div className="space-y-2">
          <Label htmlFor={`${id}-status`}>
            Payment status
          </Label>

          <Select
            value={filters.status}
            onValueChange={(value) => {
              if (
                value === "all" ||
                isPaymentAttemptStatus(value)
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

              {PAYMENT_ATTEMPT_STATUSES.map(
                (status) => (
                  <SelectItem
                    key={status}
                    value={status}
                  >
                    {PAYMENT_STATUS_LABELS[status]}
                  </SelectItem>
                )
              )}
            </SelectContent>
          </Select>
        </div>

        {/* Verification Status */}

        <div className="space-y-2">
          <Label htmlFor={`${id}-verification`}>
            Verification
          </Label>

          <Select
            value={filters.verification}
            onValueChange={(value) => {
              if (
                value === "all" ||
                value === "verified" ||
                value === "unverified"
              ) {
                onChange({
                  verification: value,
                });
              }
            }}
          >
            <SelectTrigger
              id={`${id}-verification`}
              className="w-full"
            >
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="all">
                All verification states
              </SelectItem>

              <SelectItem value="verified">
                Verified
              </SelectItem>

              <SelectItem value="unverified">
                Unverified
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Reference Filters */}

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="min-w-0 space-y-2">
          <Label htmlFor={`${id}-customer`}>
            Customer ID
          </Label>

          <Input
            id={`${id}-customer`}
            value={filters.customerId}
            maxLength={
              ADMIN_PAYMENT_LIMITS.customerIdMaxLength
            }
            placeholder="Filter by exact customer ID"
            aria-invalid={
              Boolean(errors.customerId)
            }
            onChange={(event) =>
              onChange({
                customerId:
                  event.target.value,
              })
            }
          />

          {errors.customerId && (
            <p role="alert" className="text-xs text-destructive">
              {errors.customerId}
            </p>
          )}
        </div>

        <div className="min-w-0 space-y-2">
          <Label htmlFor={`${id}-request`}>
            Collection request ID
          </Label>

          <Input
            id={`${id}-request`}
            value={filters.requestId}
            maxLength={24}
            placeholder="24-character request ID"
            aria-invalid={
              Boolean(errors.requestId)
            }
            onChange={(event) =>
              onChange({
                requestId:
                  event.target.value,
              })
            }
          />

          {errors.requestId && (
            <p role="alert" className="text-xs text-destructive">
              {errors.requestId}
            </p>
          )}
        </div>
      </div>

      {/* Date and Sorting Filters */}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="min-w-0 space-y-2">
          <Label htmlFor={`${id}-start`}>
            Created from
          </Label>

          <Input
            id={`${id}-start`}
            type="date"
            value={filters.startDate}
            max={
              filters.endDate ||
              undefined
            }
            aria-invalid={
              Boolean(errors.startDate)
            }
            onChange={(event) =>
              onChange({
                startDate:
                  event.target.value,
              })
            }
          />

          {errors.startDate && (
            <p role="alert" className="text-xs text-destructive">
              {errors.startDate}
            </p>
          )}
        </div>

        <div className="min-w-0 space-y-2">
          <Label htmlFor={`${id}-end`}>
            Created through
          </Label>

          <Input
            id={`${id}-end`}
            type="date"
            value={filters.endDate}
            min={
              filters.startDate ||
              undefined
            }
            aria-invalid={
              Boolean(errors.endDate)
            }
            onChange={(event) =>
              onChange({
                endDate:
                  event.target.value,
              })
            }
          />

          {errors.endDate && (
            <p role="alert" className="text-xs text-destructive">
              {errors.endDate}
            </p>
          )}
        </div>

        {/* Sorting Field */}

        <div className="space-y-2">
          <Label htmlFor={`${id}-sort`}>
            Sort by
          </Label>

          <Select
            value={filters.sortBy}
            onValueChange={(value) => {
              const option =
                PAYMENT_SORT_OPTIONS.find(
                  (item) =>
                    item.value === value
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
              {PAYMENT_SORT_OPTIONS.map(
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

        {/* Sorting Direction */}

        <div className="space-y-2">
          <Label htmlFor={`${id}-order`}>
            Sort order
          </Label>

          <Select
            value={filters.sortOrder}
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

      <p className="text-xs leading-relaxed text-muted-foreground">
        Date filters apply to payment creation
        dates using Bangladesh time (UTC+06:00).
        The selected start and end dates are
        calendar dates, not payment settlement
        timestamps.
      </p>
    </section>
  );
}
