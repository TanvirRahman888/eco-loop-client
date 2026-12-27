import {
  CircleCheck,
  CircleX,
} from "lucide-react";

import {
  formatDateTime,
} from "@/lib/formatters";

import type {
  CollectionRequest,
} from "@/types/collection-request";

// =====================================
// Request Outcome Properties
// =====================================

interface RequestOutcomeProps {
  request: CollectionRequest;
}

// =====================================
// Request Outcome
// =====================================

export function RequestOutcome({
  request,
}: RequestOutcomeProps) {
  if (
    request.status === "CANCELLED" ||
    request.status === "REJECTED"
  ) {
    const cancelled =
      request.status === "CANCELLED";

    const reason = cancelled
      ? request.cancellationReason
      : request.rejectionReason;

    const timestamp = cancelled
      ? request.cancelledAt
      : request.rejectedAt;

    return (
      <section
        aria-labelledby="request-outcome-heading"
        className="space-y-4 rounded-2xl border border-destructive/20 bg-danger-muted p-5 sm:p-6"
      >
        <div className="flex items-start gap-3">
          <CircleX
            className="mt-0.5 size-6 shrink-0 text-destructive"
            aria-hidden="true"
          />

          <div className="min-w-0 space-y-2">
            <h2
              id="request-outcome-heading"
              className="font-bold text-destructive"
            >
              {cancelled
                ? "Request cancelled"
                : "Request rejected"}
            </h2>

            <p className="text-xs text-muted-foreground">
              {formatDateTime(timestamp)}
            </p>

            <p className="text-sm font-medium">
              {cancelled
                ? "Cancellation reason"
                : "Rejection reason"}
            </p>

            <p className="wrap-break-word whitespace-pre-wrap text-sm leading-relaxed">
              {reason?.trim() ||
                "No reason was recorded."}
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (request.status === "COMPLETED") {
    return (
      <section
        aria-labelledby="request-outcome-heading"
        className="flex items-start gap-3 rounded-2xl border border-primary/20 bg-success-muted p-5 sm:p-6"
      >
        <CircleCheck
          className="mt-0.5 size-6 shrink-0 text-success"
          aria-hidden="true"
        />

        <div className="space-y-2">
          <h2
            id="request-outcome-heading"
            className="font-bold text-success"
          >
            Collection completed
          </h2>

          <p className="text-sm text-muted-foreground">
            This collection request has
            been marked as completed.
          </p>

          <p className="text-xs text-muted-foreground">
            Completed at:{" "}
            {formatDateTime(
              request.completedAt
            )}
          </p>
        </div>
      </section>
    );
  }

  return null;
}