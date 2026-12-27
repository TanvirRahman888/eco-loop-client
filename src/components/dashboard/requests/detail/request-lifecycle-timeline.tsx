import {
  History,
  ClipboardList,
  CircleCheck,
  CalendarDays,
  Truck,
  Wallet,
  PackageCheck,
  CircleX,
} from "lucide-react";

import {
  StatusBadge,
} from "@/components/shared/status-badge";

import {
  formatDateTime,
} from "@/lib/formatters";

import {
  sortRequestStatusHistory,
} from "@/lib/collection/collection-detail";

import type {
  RequestStatusHistory,
} from "@/types/collection-request";

import type {
  RequestStatus,
} from "@/types/status";

// =====================================
// Timeline Icons
// =====================================

const STATUS_ICONS = {
  REQUESTED: ClipboardList,

  APPROVED: CircleCheck,

  SCHEDULED: CalendarDays,

  COLLECTED: Truck,

  AWAITING_PAYMENT: Wallet,

  PAID: CircleCheck,

  COMPLETED: PackageCheck,

  REJECTED: CircleX,

  CANCELLED: CircleX,
} as const;

// =====================================
// Lifecycle Timeline Properties
// =====================================

interface RequestLifecycleTimelineProps {
  history: readonly RequestStatusHistory[];

  currentStatus: RequestStatus;
}

// =====================================
// Request Lifecycle Timeline
// =====================================

export function RequestLifecycleTimeline({
  history,
  currentStatus,
}: RequestLifecycleTimelineProps) {
  const events =
    sortRequestStatusHistory(history);

  return (
    <section
      aria-labelledby="request-timeline-heading"
      className="space-y-6 rounded-2xl border bg-card p-5 shadow-sm sm:p-6"
    >
      {/* Section Header */}

      <div className="flex items-start gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <History
            className="size-5"
            aria-hidden="true"
          />
        </div>

        <div className="space-y-1">
          <h2
            id="request-timeline-heading"
            className="text-lg font-bold"
          >
            Request timeline
          </h2>

          <p className="text-sm text-muted-foreground">
            Recorded collection lifecycle updates.
          </p>
        </div>
      </div>

      {/* Current Status */}

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-muted/40 p-4">
        <span className="text-sm font-medium">
          Current status
        </span>

        <StatusBadge
          kind="request"
          status={currentStatus}
        />
      </div>

      {/* Timeline Events */}

      {events.length === 0 ? (
        <div className="rounded-xl border border-dashed p-5 text-center">
          <p className="text-sm text-muted-foreground">
            No status history has been
            recorded for this request.
          </p>
        </div>
      ) : (
        <ol className="space-y-0">
          {events.map((event, index) => {
            const Icon =
              STATUS_ICONS[event.status] ??
              ClipboardList;

            const isLast =
              index === events.length - 1;

            const isNegative =
              event.status === "REJECTED" ||
              event.status === "CANCELLED";

            return (
              <li
                key={`${event.status}-${event.changedAt}-${index}`}
                className="relative flex gap-4"
              >
                {/* Connecting Line */}

                {!isLast && (
                  <div
                    aria-hidden="true"
                    className="absolute bottom-0 left-5 top-10 w-px bg-border"
                  />
                )}

                {/* Event Icon */}

                <div
                  className={`
                    relative z-10 flex size-10
                    shrink-0 items-center
                    justify-center rounded-full
                    ${
                      isNegative
                        ? "bg-danger-muted text-destructive"
                        : isLast
                          ? "bg-primary text-primary-foreground"
                          : "bg-primary/10 text-primary"
                    }
                  `}
                >
                  <Icon
                    className="size-5"
                    aria-hidden="true"
                  />
                </div>

                {/* Event Information */}

                <div
                  className={`
                    min-w-0 flex-1 space-y-2
                    ${isLast ? "pb-0" : "pb-7"}
                  `}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <StatusBadge
                      kind="request"
                      status={event.status}
                    />

                    {isLast && (
                      <span className="text-xs font-medium text-muted-foreground">
                        Latest recorded event
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-muted-foreground">
                    {formatDateTime(
                      event.changedAt
                    )}
                  </p>

                  {event.note?.trim() && (
                    <p className="wrap-break-word whitespace-pre-wrap rounded-lg bg-muted/40 p-3 text-sm leading-relaxed text-muted-foreground">
                      {event.note}
                    </p>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
      )}
    </section>
  );
}