
"use client";

import { useId } from "react";

import {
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

import {
  CUSTOMER_PAYMENT_STATUSES,
  CUSTOMER_PAYMENT_STATUS_LABELS,
  isCustomerPaymentStatus,
  hasCustomerPaymentFilters,
  type CustomerPaymentFilters,
  type CustomerPaymentFilterErrors,
} from "@/lib/payments/customer-payment-management";

// =====================================
// Customer Payment Filter Properties
// =====================================

interface CustomerPaymentFiltersProps {
  filters: CustomerPaymentFilters;

  errors: CustomerPaymentFilterErrors;

  onChange: (
    changes:
      Partial<CustomerPaymentFilters>
  ) => void;

  onReset: () => void;
}

// =====================================
// Customer Payment Filters
// =====================================

export function CustomerPaymentFiltersPanel({
  filters,

  errors,

  onChange,

  onReset,
}: CustomerPaymentFiltersProps) {
  const id = useId();

  const hasFilters =
    hasCustomerPaymentFilters(filters);

  return (
    <section
      aria-label="Payment history filters"
      className="
        space-y-5 rounded-2xl
        border bg-card p-5
        shadow-sm sm:p-6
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
            Filter payment history
          </h2>
        </div>

        <Button
          type="button"
          size="sm"
          variant="ghost"
          disabled={!hasFilters}
          onClick={onReset}
        >
          <RotateCcw
            className="size-4"
            aria-hidden="true"
          />

          Reset Filters
        </Button>
      </div>

      {/* Supported Filters */}

      <div className="grid gap-4 md:grid-cols-3">
        <div className="space-y-2">
          <Label htmlFor={`${id}-status`}>
            Payment status
          </Label>

          <Select
            value={filters.status}
            onValueChange={(value) => {
              if (
                value === "all" ||
                isCustomerPaymentStatus(value)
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

              {CUSTOMER_PAYMENT_STATUSES.map(
                (status) => (
                  <SelectItem
                    key={status}
                    value={status}
                  >
                    {CUSTOMER_PAYMENT_STATUS_LABELS[status]}
                  </SelectItem>
                )
              )}
            </SelectContent>
          </Select>
        </div>

        {/* Sorting */}

        <div className="space-y-2">
          <Label htmlFor={`${id}-sort`}>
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
              id={`${id}-sort`}
              className="w-full"
            >
              <SelectValue />
            </SelectTrigger>

            <SelectContent>
              <SelectItem value="desc">
                Newest first
              </SelectItem>

              <SelectItem value="asc">
                Oldest first
              </SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Collection Request ID */}

        <div className="min-w-0 space-y-2">
          <Label htmlFor={`${id}-request`}>
            Collection request ID
          </Label>

          <Input
            id={`${id}-request`}
            value={filters.requestId}
            maxLength={24}
            placeholder="Exact collection request ID"
            aria-invalid={
              Boolean(errors.requestId)
            }
            aria-describedby={
              errors.requestId
                ? `${id}-request-error`
                : `${id}-request-help`
            }
            onChange={(event) =>
              onChange({
                requestId:
                  event.target.value,
              })
            }
          />

          {errors.requestId ? (
            <p
              id={`${id}-request-error`}
              role="alert"
              className="text-xs text-destructive"
            >
              {errors.requestId}
            </p>
          ) : (
            <p
              id={`${id}-request-help`}
              className="text-xs text-muted-foreground"
            >
              Optional exact 24-character ID.
            </p>
          )}
        </div>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground">
        Filters apply to your complete
        server-side payment history.
        Collection request IDs are different
        from the displayed request numbers.
      </p>
    </section>
  );
}
