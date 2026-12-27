"use client";

import {
  Wallet,
  Info,
} from "lucide-react";

import {
  OperatorActionDialog,
} from "@/components/dashboard/operator/requests/operator-action-dialog";

import {
  formatCurrency,
  formatWeight,
} from "@/lib/formatters";

import type {
  CollectionRequest,
} from "@/types/collection-request";

// =====================================
// Final Fee Dialog Properties
// =====================================

interface ConfirmFinalFeeDialogProps {
  request: CollectionRequest;

  disabled?: boolean;

  onConfirm: () => Promise<void>;

  onFailure?: () => void;
}

// =====================================
// Final Fee Confirmation Dialog
// =====================================

export function ConfirmFinalFeeDialog({
  request,
  disabled = false,
  onConfirm,
  onFailure,
}: ConfirmFinalFeeDialogProps) {
  return (
    <OperatorActionDialog
      title="Confirm final collection fee"
      description={`Review the calculated collection fee for request ${request.requestNumber}.`}
      triggerText="Confirm Final Fee"
      confirmText="Confirm Fee"
      pendingText="Confirming..."
      icon={
        <Wallet
          className="size-4"
          aria-hidden="true"
        />
      }
      disabled={disabled}
      onConfirm={onConfirm}
      onFailure={onFailure}
    >
      {() => (
        <div className="space-y-5">

          {/* Individual Collection Fees */}

          <div className="space-y-3">
            {request.items.map(
              (item) => (
                <div
                  key={item._id}
                  className="flex flex-wrap items-start justify-between gap-3 rounded-xl border p-4"
                >
                  <div className="min-w-0 space-y-1">
                    <p className="wrap-break-word text-sm font-medium">
                      {item.categoryName}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      {formatWeight(
                        item.actualWeight
                      )}

                      {" × "}

                      {formatCurrency(
                        item.pricePerKg
                      )}

                      {" / kg"}
                    </p>
                  </div>

                  <p className="font-semibold tabular-nums">
                    {formatCurrency(
                      item.finalFee
                    )}
                  </p>
                </div>
              )
            )}
          </div>

          {/* Final Fee Summary */}

          <div className="space-y-4 rounded-xl border bg-muted/30 p-4">
            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-muted-foreground">
                Actual collected weight
              </span>

              <span className="font-medium">
                {formatWeight(
                  request.pricing.totalActualWeight
                )}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3 text-sm">
              <span className="text-muted-foreground">
                Estimated fee
              </span>

              <span className="font-medium">
                {formatCurrency(
                  request.pricing.estimatedFee
                )}
              </span>
            </div>

            <div className="border-t pt-4">
              <p className="text-sm text-muted-foreground">
                Final collection fee
              </p>

              <p className="mt-2 text-3xl font-bold text-primary tabular-nums">
                {formatCurrency(
                  request.pricing.finalFee
                )}
              </p>
            </div>
          </div>

          {/* Payment Information */}

          <div className="flex items-start gap-3 rounded-xl bg-primary/5 p-4">
            <Info
              className="mt-0.5 size-4 shrink-0 text-primary"
              aria-hidden="true"
            />

            <p className="text-xs leading-relaxed text-muted-foreground">
              The final fee is calculated
              by the server and cannot
              be manually changed.
              Confirming this fee will
              move the request to the
              awaiting-payment stage
              and notify the customer.
            </p>
          </div>

        </div>
      )}
    </OperatorActionDialog>
  );
}