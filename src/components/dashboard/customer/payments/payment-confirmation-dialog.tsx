
"use client";

import {
  CreditCard,
  ShieldCheck,
  LoaderCircle,
  CircleAlert,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

import {
  formatCurrency,
} from "@/lib/formatters";

import {
  isValidCustomerPaymentAmount,
} from "@/lib/payments/customer-payment-management";

// =====================================
// Payment Confirmation Properties
// =====================================

interface PaymentConfirmationDialogProps {
  open: boolean;

  requestNumber: string;

  amount: number;

  isSubmitting?: boolean;

  disabled?: boolean;

  errorMessage?: string;

  onOpenChange: (
    open: boolean
  ) => void;

  onConfirm: () => void;
}

// =====================================
// Payment Confirmation Dialog
// =====================================

export function PaymentConfirmationDialog({
  open,

  requestNumber,

  amount,

  isSubmitting = false,

  disabled = false,

  errorMessage,

  onOpenChange,

  onConfirm,
}: PaymentConfirmationDialogProps) {
  const validAmount =
    isValidCustomerPaymentAmount(amount);

  const canConfirm =
    validAmount &&
    Boolean(requestNumber.trim()) &&
    !isSubmitting &&
    !disabled;

  // ===================================
  // Protect Active Submission
  // ===================================

  function handleOpenChange(
    nextOpen: boolean
  ) {
    if (isSubmitting) {
      return;
    }

    onOpenChange(nextOpen);
  }

  // ===================================
  // Confirmation Interface
  // ===================================

  return (
    <Dialog
      open={open}
      onOpenChange={handleOpenChange}
    >
      <DialogContent
        className="
          max-h-[90dvh]
          max-w-[calc(100%-2rem)]
          overflow-y-auto
          sm:max-w-lg
        "
        onEscapeKeyDown={(event) => {
          if (isSubmitting) {
            event.preventDefault();
          }
        }}
        onPointerDownOutside={(event) => {
          if (isSubmitting) {
            event.preventDefault();
          }
        }}
      >
        {/* Dialog Header */}

        <DialogHeader>
          <div
            className="
              mb-2 flex size-12
              items-center justify-center
              rounded-xl bg-primary/10
              text-primary
            "
          >
            <ShieldCheck
              className="size-6"
              aria-hidden="true"
            />
          </div>

          <DialogTitle>
            Confirm collection payment
          </DialogTitle>

          <DialogDescription>
            Review your collection request
            and final payable amount before
            continuing to the payment gateway.
          </DialogDescription>
        </DialogHeader>

        {/* Payment Information */}

        <div className="space-y-5">

          <div className="space-y-2 rounded-2xl border bg-primary/5 p-5 text-center">
            <p className="text-sm text-muted-foreground">
              Amount payable
            </p>

            {validAmount ? (
              <p className="break-all text-3xl font-bold tracking-tight text-primary tabular-nums">
                {formatCurrency(amount)}
              </p>
            ) : (
              <p className="text-sm font-medium text-destructive">
                Invalid payment amount
              </p>
            )}

            <p className="text-xs text-muted-foreground">
              Bangladeshi Taka (BDT)
            </p>
          </div>

          {/* Transaction References */}

          <dl className="space-y-4 rounded-xl border p-4">
            <div className="flex items-start justify-between gap-4 text-sm">
              <dt className="text-muted-foreground">
                Collection request
              </dt>

              <dd className="wrap-break-word text-right font-medium">
                {requestNumber}
              </dd>
            </div>

            <div className="flex items-center justify-between gap-4 text-sm">
              <dt className="text-muted-foreground">
                Payment gateway
              </dt>

              <dd className="font-semibold">
                SSLCOMMERZ
              </dd>
            </div>

            <div className="flex items-center justify-between gap-4 text-sm">
              <dt className="text-muted-foreground">
                Currency
              </dt>

              <dd className="font-medium">
                BDT
              </dd>
            </div>
          </dl>

          {/* Checkout Explanation */}

          <div className="flex items-start gap-3 rounded-xl bg-muted/40 p-4">
            <ShieldCheck
              className="mt-0.5 size-5 shrink-0 text-primary"
              aria-hidden="true"
            />

            <div className="space-y-1">
              <p className="text-sm font-medium">
                Hosted payment checkout
              </p>

              <p className="text-xs leading-relaxed text-muted-foreground">
                You will be redirected to
                SSLCOMMERZ to complete your
                payment. EcoLoop will verify
                the outcome through its
                backend payment workflow.
              </p>
            </div>
          </div>

          {/* Initiation Error */}

          {errorMessage && (
            <div
              role="alert"
              className="
                flex items-start gap-3
                rounded-xl border
                border-destructive/20
                bg-danger-muted p-4
              "
            >
              <CircleAlert
                className="mt-0.5 size-5 shrink-0 text-destructive"
                aria-hidden="true"
              />

              <p className="wrap-break-word text-sm">
                {errorMessage}
              </p>
            </div>
          )}

          {/* Submission Status */}

          {isSubmitting && (
            <p
              role="status"
              aria-live="polite"
              className="text-xs leading-relaxed text-muted-foreground"
            >
              Preparing your payment session.
              Avoid refreshing the page or
              starting another payment.
            </p>
          )}
        </div>

        {/* Confirmation Actions */}

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            disabled={isSubmitting}
            onClick={() =>
              handleOpenChange(false)
            }
          >
            Cancel
          </Button>

          <Button
            type="button"
            disabled={!canConfirm}
            onClick={() => {
              if (canConfirm) {
                onConfirm();
              }
            }}
          >
            {isSubmitting ? (
              <LoaderCircle
                className="size-4 motion-safe:animate-spin"
                aria-hidden="true"
              />
            ) : (
              <CreditCard
                className="size-4"
                aria-hidden="true"
              />
            )}

            {isSubmitting
              ? "Preparing Payment..."
              : "Continue to Payment"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
