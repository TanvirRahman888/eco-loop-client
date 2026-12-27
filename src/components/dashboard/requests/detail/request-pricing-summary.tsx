import {
  Wallet,
  Scale,
  Info,
} from "lucide-react";

import {
  StatusBadge,
} from "@/components/shared/status-badge";

import {
  formatCurrency,
  formatWeight,
} from "@/lib/formatters";

import type {
  CollectionRequest,
} from "@/types/collection-request";

// =====================================
// Pricing Summary Properties
// =====================================

interface RequestPricingSummaryProps {
  request: CollectionRequest;
}

// =====================================
// Request Pricing Summary
// =====================================

export function RequestPricingSummary({
  request,
}: RequestPricingSummaryProps) {
  const { pricing } = request;

  const hasFinalFee =
    pricing.finalFee !== null;

  const hasActualWeight =
    pricing.totalActualWeight !== null;

  return (
    <section
      aria-labelledby="request-pricing-heading"
      className="space-y-6 rounded-2xl border bg-card p-5 shadow-sm sm:p-6"
    >
      <div className="flex items-center gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Wallet
            className="size-5"
            aria-hidden="true"
          />
        </div>

        <div>
          <h2
            id="request-pricing-heading"
            className="text-lg font-bold"
          >
            Collection pricing
          </h2>

          <p className="text-xs text-muted-foreground">
            Server-calculated collection fees
          </p>
        </div>
      </div>

      {/* Weight Summary */}

      <div className="space-y-4 rounded-xl border p-4">
        <div className="flex items-center gap-2 font-medium">
          <Scale
            className="size-4 text-primary"
            aria-hidden="true"
          />

          Waste weight
        </div>

        <dl className="space-y-3">
          <div className="flex items-center justify-between gap-3 text-sm">
            <dt className="text-muted-foreground">
              Estimated weight
            </dt>

            <dd className="font-medium tabular-nums">
              {formatWeight(
                pricing.totalEstimatedWeight
              )}
            </dd>
          </div>

          <div className="flex items-center justify-between gap-3 text-sm">
            <dt className="text-muted-foreground">
              Actual weight
            </dt>

            <dd className="font-medium tabular-nums">
              {hasActualWeight
                ? formatWeight(
                    pricing.totalActualWeight
                  )
                : "Not recorded"}
            </dd>
          </div>
        </dl>
      </div>

      {/* Fee Summary */}

      <dl className="space-y-4">
        <div className="flex items-center justify-between gap-3 text-sm">
          <dt className="text-muted-foreground">
            Estimated collection fee
          </dt>

          <dd className="font-semibold tabular-nums">
            {formatCurrency(
              pricing.estimatedFee
            )}
          </dd>
        </div>

        <div className="rounded-xl bg-primary/10 p-5">
          <dt className="text-sm text-muted-foreground">
            Final collection fee
          </dt>

          <dd className="mt-2 wrap-break-word text-3xl font-bold tracking-tight text-primary tabular-nums">
            {hasFinalFee
              ? formatCurrency(
                  pricing.finalFee
                )
              : "Pending"}
          </dd>
        </div>
      </dl>

      {/* Payment Status */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-5">
        <span className="text-sm font-medium">
          Payment status
        </span>

        <StatusBadge
          kind="payment"
          status={request.paymentStatus}
        />
      </div>

      {/* Pricing Explanation */}

      <div className="flex items-start gap-3 rounded-xl bg-muted/40 p-4">
        <Info
          className="mt-0.5 size-4 shrink-0 text-primary"
          aria-hidden="true"
        />

        <p className="text-xs leading-relaxed text-muted-foreground">
          {hasFinalFee
            ? "The final collection fee has been recorded. Payment status indicates whether the collection payment has been completed."
            : "The displayed estimate is based on the original request. The final fee will be confirmed after the waste has been collected and weighed."}
        </p>
      </div>
    </section>
  );
}