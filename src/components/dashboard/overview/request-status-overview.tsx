import {
  ChartNoAxesColumn,
  ClipboardList,
} from "lucide-react";

import {
  StatusBadge,
} from "@/components/shared/status-badge";

import {
  formatNumber,
  formatPercentage,
} from "@/lib/formatters";

import type {
  RequestDashboardStats,
} from "@/types/dashboard";

import type {
  RequestStatus,
} from "@/types/status";

// =====================================
// Status Distribution Configuration
// =====================================

const STATUS_CONFIG: readonly {
  status: RequestStatus;

  color: string;
}[] = [
  {
    status: "REQUESTED",

    color: "bg-slate-500",
  },
  {
    status: "APPROVED",

    color: "bg-sky-500",
  },
  {
    status: "SCHEDULED",

    color: "bg-blue-500",
  },
  {
    status: "COLLECTED",

    color: "bg-indigo-500",
  },
  {
    status: "AWAITING_PAYMENT",

    color: "bg-amber-500",
  },
  {
    status: "PAID",

    color: "bg-teal-500",
  },
  {
    status: "COMPLETED",

    color: "bg-emerald-500",
  },
  {
    status: "REJECTED",

    color: "bg-rose-500",
  },
  {
    status: "CANCELLED",

    color: "bg-red-500",
  },
];

// =====================================
// Request Status Overview Props
// =====================================

interface RequestStatusOverviewProps {
  requests: RequestDashboardStats;
}

// =====================================
// Calculate Request Percentage
// =====================================

function calculatePercentage(
  count: number,

  total: number
): number | null {
  if (
    !Number.isFinite(count) ||
    !Number.isFinite(total) ||
    count < 0 ||
    total < 0 ||
    count > total
  ) {
    return null;
  }

  if (total === 0) {
    return 0;
  }

  return (count / total) * 100;
}

// =====================================
// Request Status Overview
// =====================================

export function RequestStatusOverview({
  requests,
}: RequestStatusOverviewProps) {
  const {
    totalRequests,
    statusBreakdown,
  } = requests;

  return (
    <section
      aria-labelledby="request-status-heading"
      className="
        flex h-full min-w-0 flex-col
        rounded-2xl border bg-card
        p-5 shadow-sm sm:p-6
      "
    >
      {/* Section Header */}

      <div className="flex items-start gap-3">
        <div
          className="
            flex size-11 shrink-0
            items-center justify-center
            rounded-xl bg-primary/10
            text-primary
          "
        >
          <ChartNoAxesColumn
            className="size-5"
            aria-hidden="true"
          />
        </div>

        <div className="space-y-1">
          <h2
            id="request-status-heading"
            className="text-lg font-bold"
          >
            Request status distribution
          </h2>

          <p className="text-xs text-muted-foreground">
            Overview of all collection request stages
          </p>
        </div>
      </div>

      {/* Total Requests */}

      <div
        className="
          my-5 flex items-center
          justify-between gap-3
          rounded-xl bg-muted/50 p-4
        "
      >
        <div className="flex items-center gap-2 text-sm font-medium">
          <ClipboardList
            className="size-4 text-primary"
            aria-hidden="true"
          />

          Total requests
        </div>

        <span className="text-xl font-bold tabular-nums">
          {formatNumber(totalRequests)}
        </span>
      </div>

      {/* Status Breakdown */}

      <div className="space-y-4">
        {STATUS_CONFIG.map(
          ({ status, color }) => {
            const count =
              statusBreakdown[status];

            const percentage =
              calculatePercentage(
                count,
                totalRequests
              );

            return (
              <div
                key={status}
                className="space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">

                  <StatusBadge
                    kind="request"
                    status={status}
                  />

                  <div className="flex items-center gap-3">
                    <span className="text-xs text-muted-foreground tabular-nums">
                      {formatPercentage(
                        percentage
                      )}
                    </span>

                    <span className="min-w-6 text-right text-sm font-semibold tabular-nums">
                      {formatNumber(count)}
                    </span>
                  </div>
                </div>

                {percentage !== null && (
                  <div
                    role="progressbar"
                    aria-label={`${status.replaceAll("_", " ")} percentage`}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={percentage}
                    className="
                      h-2 overflow-hidden
                      rounded-full bg-muted
                    "
                  >
                    <div
                      className={`
                        h-full rounded-full
                        transition-all duration-500
                        motion-reduce:transition-none
                        ${color}
                      `}
                      style={{
                        width: `${percentage}%`,
                      }}
                    />
                  </div>
                )}
              </div>
            );
          }
        )}
      </div>

      {totalRequests === 0 && (
        <p className="mt-5 text-center text-xs text-muted-foreground">
          Your request distribution will appear
          as you submit collection requests.
        </p>
      )}
    </section>
  );
}