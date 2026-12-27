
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
  useCustomerPayments,
} from "@/hooks/queries/use-payments";

import {
  formatNumber,
} from "@/lib/formatters";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

// =====================================
// Customer Payment Statistics Props
// =====================================

interface CustomerPaymentStatsProps {
  scope: ProtectedQueryScope;
}

// =====================================
// Customer Payment Statistics
// =====================================

export function CustomerPaymentStats({
  scope,
}: CustomerPaymentStatsProps) {
  const totalQuery =
    useCustomerPayments(scope, {
      page: 1,
      limit: 1,
    });

  const paidQuery =
    useCustomerPayments(scope, {
      page: 1,
      limit: 1,
      status: "PAID",
    });

  const pendingQuery =
    useCustomerPayments(scope, {
      page: 1,
      limit: 1,
      status: "PENDING",
    });

  const failedQuery =
    useCustomerPayments(scope, {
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
        "All your recorded payment attempts",

      icon: ReceiptText,

      color:
        "bg-primary/10 text-primary",

      query: totalQuery,
    },

    {
      key: "paid",

      label: "Paid transactions",

      description:
        "Payments recorded as paid",

      icon: CircleCheck,

      color:
        "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",

      query: paidQuery,
    },

    {
      key: "pending",

      label: "Pending payments",

      description:
        "Awaiting confirmed outcomes",

      icon: Clock3,

      color:
        "bg-amber-500/10 text-amber-700 dark:text-amber-400",

      query: pendingQuery,
    },

    {
      key: "failed",

      label: "Failed attempts",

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
      (item) => item.query.isFetching
    );

  const hasError =
    statistics.some(
      (item) => item.query.isError
    );

  // ===================================
  // Refresh Payment Overview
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
  // Statistics Interface
  // ===================================

  return (
    <section className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-lg font-semibold">
            Payment overview
          </h2>

          <p className="text-xs text-muted-foreground">
            Your payment attempt counts,
            independent of the history filters.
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
                  bg-card p-5 shadow-sm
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
                  <p className="text-sm text-muted-foreground">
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
        <p
          role="alert"
          className="rounded-xl bg-warning-muted p-3 text-xs text-muted-foreground"
        >
          Some payment counts could not be
          refreshed. Previously loaded
          information may be displayed.
        </p>
      )}

      <p className="text-xs leading-relaxed text-muted-foreground">
        Counts represent payment attempts,
        not unique collection requests.
        Multiple attempts may belong to the
        same collection request. Counts are
        retrieved independently and may
        temporarily differ while payments
        are being updated.
      </p>
    </section>
  );
}
