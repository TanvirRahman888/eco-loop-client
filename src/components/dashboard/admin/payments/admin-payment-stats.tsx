
"use client";

import {
  ReceiptText,
  CircleCheck,
  Clock3,
  CircleX,
  RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { Skeleton } from "@/components/ui/skeleton";

import {
  useAdminPayments,
} from "@/hooks/queries/use-payments";

import {
  formatNumber,
} from "@/lib/formatters";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

// =====================================
// Payment Statistics Properties
// =====================================

interface AdminPaymentStatsProps {
  scope: ProtectedQueryScope;
}

// =====================================
// Administrator Payment Statistics
// =====================================

export function AdminPaymentStats({
  scope,
}: AdminPaymentStatsProps) {
  // ===================================
  // Global Payment Count Queries
  // ===================================

  const totalQuery =
    useAdminPayments(scope, {
      page: 1,

      limit: 1,
    });

  const paidQuery =
    useAdminPayments(scope, {
      page: 1,

      limit: 1,

      status: "PAID",
    });

  const pendingQuery =
    useAdminPayments(scope, {
      page: 1,

      limit: 1,

      status: "PENDING",
    });

  const failedQuery =
    useAdminPayments(scope, {
      page: 1,

      limit: 1,

      status: "FAILED",
    });

  // ===================================
  // Statistics Configuration
  // ===================================

  const statistics = [
    {
      key: "total",

      label: "Total payment attempts",

      description:
        "All recorded transactions",

      icon: ReceiptText,

      color:
        "text-primary bg-primary/10",

      query: totalQuery,
    },

    {
      key: "paid",

      label: "Paid transactions",

      description:
        "Records marked as paid",

      icon: CircleCheck,

      color:
        "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",

      query: paidQuery,
    },

    {
      key: "pending",

      label: "Pending transactions",

      description:
        "Awaiting confirmed outcome",

      icon: Clock3,

      color:
        "bg-amber-500/10 text-amber-700 dark:text-amber-400",

      query: pendingQuery,
    },

    {
      key: "failed",

      label: "Failed transactions",

      description:
        "Unsuccessful payment attempts",

      icon: CircleX,

      color:
        "bg-destructive/10 text-destructive",

      query: failedQuery,
    },
  ];

  const isFetching =
    statistics.some(
      (item) =>
        item.query.isFetching
    );

  const hasError =
    statistics.some(
      (item) =>
        item.query.isError
    );

  // ===================================
  // Refresh Payment Statistics
  // ===================================

  function refreshStatistics() {
    if (isFetching) {
      return;
    }

    void Promise.all([
      totalQuery.refetch(),

      paidQuery.refetch(),

      pendingQuery.refetch(),

      failedQuery.refetch(),
    ]);
  }

  // ===================================
  // Payment Statistics Interface
  // ===================================

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold">
            Payment overview
          </h2>

          <p className="text-xs text-muted-foreground">
            Global payment attempt counts,
            independent of listing filters.
          </p>
        </div>

        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={isFetching}
          onClick={refreshStatistics}
        >
          <RefreshCw
            className={
              isFetching
                ? "size-4 motion-safe:animate-spin"
                : "size-4"
            }
            aria-hidden="true"
          />

          Refresh Overview
        </Button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {statistics.map(
          (statistic) => {
            const Icon =
              statistic.icon;

            const total =
              statistic.query.data
                ?.pagination.total;

            const isValidTotal =
              typeof total === "number" &&
              Number.isSafeInteger(total) &&
              total >= 0;

            return (
              <article
                key={statistic.key}
                className="
                  min-w-0 space-y-4
                  rounded-2xl border
                  bg-card p-5
                "
              >
                <div className="flex items-start justify-between gap-3">
                  <p className="text-sm font-medium text-muted-foreground">
                    {statistic.label}
                  </p>

                  <div
                    className={`
                      flex size-10 shrink-0
                      items-center justify-center
                      rounded-xl
                      ${statistic.color}
                    `}
                  >
                    <Icon
                      className="size-5"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {statistic.query.isPending ? (
                  <Skeleton className="h-9 w-24" />
                ) : isValidTotal ? (
                  <p className="break-all text-3xl font-bold tracking-tight tabular-nums">
                    {formatNumber(total)}
                  </p>
                ) : (
                  <p className="text-sm font-medium text-muted-foreground">
                    Unavailable
                  </p>
                )}

                <p className="text-xs leading-relaxed text-muted-foreground">
                  {statistic.description}
                </p>

                {statistic.query.isError &&
                  isValidTotal && (
                    <p className="text-xs text-warning">
                      Previously loaded count
                    </p>
                  )}
              </article>
            );
          }
        )}
      </div>

      {hasError && (
        <div
          role="alert"
          className="rounded-xl bg-warning-muted p-3 text-xs text-muted-foreground"
        >
          Some overview counts could not be
          refreshed. Available counts may
          reflect previously loaded data.
        </div>
      )}

      <p className="text-xs text-muted-foreground">
        Counts are retrieved independently
        from the server and may temporarily
        differ during concurrent payment
        updates. Financial revenue totals
        are available on the administrator
        dashboard.
      </p>
    </section>
  );
}
