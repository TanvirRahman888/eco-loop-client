
import Link from "next/link";

import {
  ReceiptText,
  TriangleAlert,
  Clock3,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  StatusBadge,
} from "@/components/shared/status-badge";

import {
  AdminPaymentDetailDialog,
  PaymentVerificationBadge,
} from "@/components/dashboard/admin/payments/admin-payment-detail-dialog";

import {
  formatCurrency,
  formatDateTime,
} from "@/lib/formatters";

import {
  getPaymentConsistencyIssues,
  getPaymentGatewayLabel,
  getPaymentMethodLabel,
} from "@/lib/payments/admin-payment-management";

import type {
  AdminPayment,
} from "@/types/payment";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

// =====================================
// Payment Card Properties
// =====================================

interface AdminPaymentCardProps {
  payment: AdminPayment;

  scope: ProtectedQueryScope;

  disabled?: boolean;
}

// =====================================
// Administrator Payment Card
// =====================================

export function AdminPaymentCard({
  payment,

  scope,

  disabled = false,
}: AdminPaymentCardProps) {
  const issues =
    getPaymentConsistencyIssues(
      payment
    );

  const amountMismatch =
    Math.round(
      payment.amount * 100
    ) !== payment.amountInMinorUnits ||
    Math.abs(
      payment.amount * 100 -
      Math.round(payment.amount * 100)
    ) > 1e-7;

  return (
    <article
      className="
        flex min-w-0 flex-col
        gap-4 rounded-2xl
        border bg-card p-5
      "
    >
      {/* Transaction Header */}

      <div className="flex items-start justify-between gap-3">
        <div
          className="
            flex size-10 shrink-0
            items-center justify-center
            rounded-xl bg-primary/10
            text-primary
          "
        >
          <ReceiptText
            className="size-5"
            aria-hidden="true"
          />
        </div>

        <div className="flex flex-wrap justify-end gap-2">
          <StatusBadge
            kind="payment"
            status={payment.status}
          />

          <PaymentVerificationBadge
            isVerified={
              payment.isVerified
            }
          />
        </div>
      </div>

      {/* Transaction Identifier */}

      <div className="min-w-0 space-y-1">
        <p className="text-xs text-muted-foreground">
          Transaction ID
        </p>

        <p className="break-all text-sm font-semibold">
          {payment.transactionId}
        </p>
      </div>

      {/* Amount */}

      <div className="rounded-xl border bg-muted/30 p-4">
        <p className="text-xs text-muted-foreground">
          Transaction amount
        </p>

        {amountMismatch ? (
          <p className="mt-2 text-sm font-medium text-destructive">
            Amount requires review
          </p>
        ) : (
          <p className="mt-1 break-all text-2xl font-bold tabular-nums">
            {formatCurrency(
              payment.amount
            )}
          </p>
        )}

        <p className="mt-1 text-xs text-muted-foreground">
          {getPaymentGatewayLabel(
            payment.gateway
          )}{" "}
          ·{" "}
          {getPaymentMethodLabel(
            payment.paymentMethod
          )}
        </p>
      </div>

      {/* Related Request */}

      <div className="min-w-0 space-y-1">
        <p className="text-xs text-muted-foreground">
          Collection request
        </p>

        <p className="wrap-break-word text-sm font-medium">
          {payment.requestNumber}
        </p>
      </div>

      {/* Customer Reference */}

      <div className="min-w-0 space-y-1">
        <p className="text-xs text-muted-foreground">
          Customer ID
        </p>

        <p className="break-all font-mono text-xs">
          {payment.customerId}
        </p>
      </div>

      {/* Creation Date */}

      <div className="flex items-start gap-2 text-xs text-muted-foreground">
        <Clock3
          className="size-4 shrink-0"
          aria-hidden="true"
        />

        {formatDateTime(
          payment.createdAt
        )}
      </div>

      {/* Consistency Warning */}

      {issues.length > 0 && (
        <div className="flex items-start gap-2 rounded-lg bg-warning-muted p-3">
          <TriangleAlert
            className="size-4 shrink-0 text-warning"
            aria-hidden="true"
          />

          <p className="text-xs text-muted-foreground">
            Payment information requires
            review. Open details to inspect
            the recorded issues.
          </p>
        </div>
      )}

      {/* Card Actions */}

      <div className="mt-auto flex flex-wrap gap-2 border-t pt-4">
        <AdminPaymentDetailDialog
          id={payment.paymentId}
          scope={scope}
          disabled={disabled}
        />

        <Button
          asChild
          type="button"
          size="sm"
          variant="outline"
        >
          <Link
            href={`/admin/requests/${encodeURIComponent(payment.requestId)}`}
          >
            View Request
          </Link>
        </Button>
      </div>
    </article>
  );
}
