import Link from "next/link";

import {
  ArrowLeft,
  ClipboardList,
  RefreshCw,
  CalendarDays,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  StatusBadge,
} from "@/components/shared/status-badge";

import {
  formatDateTime,
} from "@/lib/formatters";

import type {
  CollectionRequest,
} from "@/types/collection-request";

// =====================================
// Request Detail Header Properties
// =====================================

interface RequestDetailHeaderProps {
  request: CollectionRequest;

  backHref: string;

  backLabel?: string;

  isRefreshing?: boolean;

  onRefresh: () => void;
}

// =====================================
// Request Detail Header
// =====================================

export function RequestDetailHeader({
  request,
  backHref,
  backLabel = "Back to Requests",
  isRefreshing = false,
  onRefresh,
}: RequestDetailHeaderProps) {
  return (
    <div className="space-y-4">

      {/* Back Navigation */}

      <Button
        asChild
        variant="ghost"
        size="sm"
        className="-ml-2"
      >
        <Link href={backHref}>
          <ArrowLeft
            className="size-4"
            aria-hidden="true"
          />

          {backLabel}
        </Link>
      </Button>

      {/* Request Header */}

      <section
        aria-labelledby="request-detail-heading"
        className="
          space-y-6 rounded-2xl
          border bg-card p-5
          shadow-sm sm:p-6
        "
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ClipboardList
                className="size-6"
                aria-hidden="true"
              />
            </div>

            <div className="min-w-0 space-y-2">
              <p className="text-sm text-muted-foreground">
                Collection Request
              </p>

              <h1
                id="request-detail-heading"
                className="wrap-break-word text-2xl font-bold tracking-tight sm:text-3xl"
              >
                {request.requestNumber}
              </h1>

              <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                <CalendarDays
                  className="size-4"
                  aria-hidden="true"
                />

                Created{" "}
                {formatDateTime(
                  request.createdAt
                )}
              </div>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            disabled={isRefreshing}
            onClick={onRefresh}
            className="rounded-xl"
          >
            <RefreshCw
              aria-hidden="true"
              className={
                isRefreshing
                  ? "size-4 motion-safe:animate-spin"
                  : "size-4"
              }
            />

            {isRefreshing
              ? "Refreshing..."
              : "Refresh"}
          </Button>
        </div>

        {/* Request Statuses */}

        <div className="flex flex-wrap gap-5 border-t pt-5">
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">
              Request status
            </p>

            <StatusBadge
              kind="request"
              status={request.status}
            />
          </div>

          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">
              Payment status
            </p>

            <StatusBadge
              kind="payment"
              status={request.paymentStatus}
            />
          </div>

          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">
              Recycling status
            </p>

            <StatusBadge
              kind="processing"
              status={request.processingStatus}
            />
          </div>
        </div>

        <p className="text-xs text-muted-foreground">
          Last updated:{" "}
          {formatDateTime(
            request.updatedAt
          )}
        </p>
      </section>
    </div>
  );
}