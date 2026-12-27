import {
  Calculator,
  Info,
  LoaderCircle,
  Send,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  formatCurrency,
  formatWeight,
} from "@/lib/formatters";

import type {
  CollectionEstimateResult,
} from "@/lib/collection/collection-estimate";

// =====================================
// Collection Estimate Props
// =====================================

interface CollectionEstimateProps {
  estimate: CollectionEstimateResult;

  isSubmitting?: boolean;

  disabled?: boolean;
}

// =====================================
// Collection Estimate
// =====================================

export function CollectionEstimate({
  estimate,
  isSubmitting = false,
  disabled = false,
}: CollectionEstimateProps) {
  return (
    <aside
      aria-labelledby="collection-estimate-heading"
      className="space-y-6 rounded-2xl border bg-card p-5 shadow-sm sm:p-6 xl:sticky xl:top-24"
    >
      <div className="flex items-center gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Calculator
            className="size-5"
            aria-hidden="true"
          />
        </div>

        <div>
          <h2
            id="collection-estimate-heading"
            className="text-lg font-bold"
          >
            Collection estimate
          </h2>

          <p className="text-xs text-muted-foreground">
            Based on current category rates
          </p>
        </div>
      </div>

      {/* Individual Item Estimates */}

      {estimate.items.length > 0 ? (
        <div className="space-y-4">
          {estimate.items.map((item) => (
            <div
              key={item.key}
              className="flex items-start justify-between gap-3"
            >
              <div className="min-w-0 space-y-1">
                <p className="wrap-break-word text-sm font-medium">
                  {item.categoryName}
                </p>

                <p className="text-xs text-muted-foreground">
                  {formatWeight(
                    item.estimatedWeight
                  )}{" "}
                  ×{" "}
                  {formatCurrency(
                    item.pricePerKg
                  )}
                </p>
              </div>

              <p className="shrink-0 text-sm font-semibold tabular-nums">
                {formatCurrency(
                  item.estimatedFee
                )}
              </p>
            </div>
          ))}
        </div>
      ) : (
        <div className="rounded-xl border border-dashed bg-muted/30 p-4 text-center text-sm text-muted-foreground">
          Select a waste category and
          enter an estimated weight.
        </div>
      )}

      {/* Totals */}

      <div
        aria-live="polite"
        className="space-y-4 border-t pt-5"
      >
        <div className="flex items-center justify-between gap-3 text-sm">
          <span className="text-muted-foreground">
            Total estimated weight
          </span>

          <span className="font-semibold tabular-nums">
            {formatWeight(
              estimate.totalEstimatedWeight
            )}
          </span>
        </div>

        <div className="rounded-xl bg-primary/10 p-4">
          <p className="text-sm text-muted-foreground">
            Estimated collection fee
          </p>

          <p className="mt-2 wrap-break-word text-3xl font-bold text-primary tabular-nums">
            {formatCurrency(
              estimate.totalEstimatedFee
            )}
          </p>

          {!estimate.isComplete && (
            <p className="mt-2 text-xs text-muted-foreground">
              Estimate is incomplete.
            </p>
          )}
        </div>
      </div>

      {/* Pricing Information */}

      <div className="flex items-start gap-3 rounded-xl border bg-muted/30 p-4">
        <Info
          className="mt-0.5 size-4 shrink-0 text-primary"
          aria-hidden="true"
        />

        <p className="text-xs leading-relaxed text-muted-foreground">
          This amount is an estimate.
          The server calculates the official
          request estimate, and the final
          collection fee is confirmed after
          collection and weighing.
        </p>
      </div>

      {/* Submission */}

      <Button
        type="submit"
        disabled={
          disabled ||
          isSubmitting
        }
        className="h-auto min-h-12 w-full whitespace-normal rounded-xl px-4 py-3 font-semibold"
      >
        {isSubmitting ? (
          <LoaderCircle
            className="size-4 motion-safe:animate-spin"
            aria-hidden="true"
          />
        ) : (
          <Send
            className="size-4"
            aria-hidden="true"
          />
        )}

        {isSubmitting
          ? "Submitting Request..."
          : "Submit Collection Request"}
      </Button>
    </aside>
  );
}