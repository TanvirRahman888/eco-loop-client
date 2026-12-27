import Link from "next/link";

import {
  ArrowUpRight,
  CalendarDays,
  MapPin,
  Package,
  Scale,
  Wallet,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  StatusBadge,
} from "@/components/shared/status-badge";

import {
  formatCurrency,
  formatDate,
  formatWeight,
} from "@/lib/formatters";

import type {
  CollectionRequest,
} from "@/types/collection-request";

// =====================================
// Request List Card Properties
// =====================================

interface RequestListCardProps {
  request: CollectionRequest;

  detailHref: string;

  showCustomer?: boolean;
}

// =====================================
// Request List Card
// =====================================

export function RequestListCard({
  request,
  detailHref,
  showCustomer = false,
}: RequestListCardProps) {
  const hasActualWeight =
    request.pricing.totalActualWeight !== null;

  const hasFinalFee =
    request.pricing.finalFee !== null;

  const weight =
    request.pricing.totalActualWeight ??
    request.pricing.totalEstimatedWeight;

  const fee =
    request.pricing.finalFee ??
    request.pricing.estimatedFee;

  return (
    <article
      className="
        min-w-0 space-y-5 rounded-2xl
        border bg-card p-5 shadow-sm
      "
    >
      {/* Request Header */}

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <Link
            href={detailHref}
            className="
              wrap-break-word font-bold
              tracking-tight
              hover:text-primary
              hover:underline
            "
          >
            {request.requestNumber}
          </Link>

          <p className="text-xs text-muted-foreground">
            Created {formatDate(request.createdAt)}
          </p>
        </div>

        <Button
          asChild
          variant="outline"
          size="icon"
          className="shrink-0 rounded-xl"
        >
          <Link
            href={detailHref}
            aria-label={`View request ${request.requestNumber}`}
          >
            <ArrowUpRight
              className="size-4"
              aria-hidden="true"
            />
          </Link>
        </Button>
      </div>

      {/* Request Statuses */}

      <div className="flex flex-wrap gap-2">
        <StatusBadge
          kind="request"
          status={request.status}
        />

        <StatusBadge
          kind="payment"
          status={request.paymentStatus}
        />

        <StatusBadge
          kind="processing"
          status={request.processingStatus}
        />
      </div>

      {/* Customer Information */}

      {showCustomer && (
        <div className="space-y-1 rounded-lg bg-muted/40 p-3">
          <p className="text-xs text-muted-foreground">
            Customer
          </p>

          <p className="wrap-break-word text-sm font-medium">
            {request.customer.name}
          </p>
        </div>
      )}

      {/* Pickup Details */}

      <div className="space-y-3 border-y py-4">
        <div className="flex items-start gap-3">
          <MapPin
            className="mt-0.5 size-4 shrink-0 text-primary"
            aria-hidden="true"
          />

          <div className="min-w-0 space-y-1">
            <p className="text-xs text-muted-foreground">
              Service area
            </p>

            <p className="wrap-break-word text-sm font-medium">
              {request.pickup.areaName},{" "}
              {request.pickup.city}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <CalendarDays
            className="mt-0.5 size-4 shrink-0 text-primary"
            aria-hidden="true"
          />

          <div className="space-y-1">
            <p className="text-xs text-muted-foreground">
              {request.schedule.confirmedDate
                ? "Confirmed pickup"
                : "Preferred pickup"}
            </p>

            <p className="text-sm font-medium">
              {formatDate(
                request.schedule.confirmedDate ??
                  request.pickup.preferredDate
              )}
            </p>

            <p className="text-xs text-muted-foreground">
              {request.schedule.confirmedTimeSlot ??
                request.pickup.preferredTimeSlot}
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <Package
            className="mt-0.5 size-4 shrink-0 text-primary"
            aria-hidden="true"
          />

          <div className="min-w-0 space-y-1">
            <p className="text-xs text-muted-foreground">
              Waste categories
            </p>

            <p className="line-clamp-2 text-sm font-medium">
              {request.items
                .map((item) => item.categoryName)
                .join(", ") || "—"}
            </p>
          </div>
        </div>
      </div>

      {/* Request Metrics */}

      <div className="grid grid-cols-2 gap-3">
        <div className="min-w-0 space-y-2 rounded-xl bg-muted/40 p-3">
          <div className="flex items-center gap-2">
            <Scale
              className="size-4 shrink-0 text-primary"
              aria-hidden="true"
            />

            <span className="text-xs text-muted-foreground">
              {hasActualWeight
                ? "Actual weight"
                : "Estimated weight"}
            </span>
          </div>

          <p className="wrap-break-word font-semibold tabular-nums">
            {formatWeight(weight)}
          </p>
        </div>

        <div className="min-w-0 space-y-2 rounded-xl bg-muted/40 p-3">
          <div className="flex items-center gap-2">
            <Wallet
              className="size-4 shrink-0 text-primary"
              aria-hidden="true"
            />

            <span className="text-xs text-muted-foreground">
              {hasFinalFee
                ? "Final fee"
                : "Estimated fee"}
            </span>
          </div>

          <p className="wrap-break-word font-semibold text-primary tabular-nums">
            {formatCurrency(fee)}
          </p>
        </div>
      </div>

      {/* Details Navigation */}

      <Button
        asChild
        variant="outline"
        className="w-full rounded-xl"
      >
        <Link href={detailHref}>
          View Request Details

          <ArrowUpRight
            className="size-4"
            aria-hidden="true"
          />
        </Link>
      </Button>
    </article>
  );
}