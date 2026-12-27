
"use client";

import {
  useState,
  type ReactNode,
} from "react";

import Link from "next/link";

import {
  Eye,
  ReceiptText,
  RefreshCw,
  ShieldCheck,
  ShieldAlert,
  TriangleAlert,
  ExternalLink,
  Clock3,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  StatusBadge,
} from "@/components/shared/status-badge";

import {
  ErrorState,
} from "@/components/shared/error-state";

import {
  AdminPaymentDetailSkeleton,
} from "@/components/dashboard/admin/payments/admin-payment-skeleton";

import {
  useAdminPayment,
} from "@/hooks/queries/use-payments";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import {
  formatCurrency,
  formatDateTime,
  formatNumber,
} from "@/lib/formatters";

import {
  buildPaymentLifecycle,
  getPaymentConsistencyIssues,
  getPaymentGatewayLabel,
  getPaymentMethodLabel,
  isValidAdminPayment,
  isValidPaymentResourceId,
} from "@/lib/payments/admin-payment-management";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

// =====================================
// Payment Verification Badge
// =====================================

export function PaymentVerificationBadge({
  isVerified,
}: {
  isVerified: boolean;
}) {
  const Icon =
    isVerified
      ? ShieldCheck
      : ShieldAlert;

  return (
    <Badge
      variant="outline"
      className={
        isVerified
          ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
          : "bg-muted text-muted-foreground"
      }
    >
      <Icon
        className="size-3.5"
        aria-hidden="true"
      />

      {isVerified
        ? "Verified"
        : "Unverified"}
    </Badge>
  );
}

// =====================================
// Payment Detail Field
// =====================================

function PaymentDetailField({
  label,

  children,
}: {
  label: string;

  children: ReactNode;
}) {
  return (
    <div className="min-w-0 space-y-2 rounded-xl border p-4">
      <p className="text-xs font-medium text-muted-foreground">
        {label}
      </p>

      <div className="wrap-break-word text-sm font-medium">
        {children}
      </div>
    </div>
  );
}

// =====================================
// Optional Payment Timestamp
// =====================================

function formatOptionalTimestamp(
  timestamp: string | null
): string {
  return timestamp
    ? formatDateTime(timestamp)
    : "Not recorded";
}

// =====================================
// Payment Detail Properties
// =====================================

interface AdminPaymentDetailProps {
  id: string;

  scope: ProtectedQueryScope;
}

// =====================================
// Protected Payment Details
// =====================================

function AdminPaymentDetailContent({
  id,

  scope,
}: AdminPaymentDetailProps) {
  const query =
    useAdminPayment(
      scope,
      id
    );

  const state =
    resolveQueryState(query);

  // ===================================
  // Loading State
  // ===================================

  if (
    state.status === "loading" ||
    state.status === "pending"
  ) {
    return (
      <AdminPaymentDetailSkeleton />
    );
  }

  // ===================================
  // Error State
  // ===================================

  if (state.status !== "success") {
    return (
      <ErrorState
        title="Payment details unavailable"
        description={
          state.status === "error"
            ? state.message
            : "No payment information was returned."
        }
        action={
          <Button
            type="button"
            variant="outline"
            disabled={
              query.isFetching ||
              (
                state.status === "error" &&
                !state.canRetry
              )
            }
            onClick={() => {
              void query.refetch();
            }}
          >
            <RefreshCw className="size-4" />

            Try Again
          </Button>
        }
      />
    );
  }

  const payment =
    state.data;

  // ===================================
  // Validate Payment Response
  // ===================================

  if (
    !isValidAdminPayment(payment) ||
    payment.paymentId !== id
  ) {
    return (
      <ErrorState
        title="Invalid payment information"
        description="The returned record could not be safely matched to the selected payment."
      />
    );
  }

  const issues =
    getPaymentConsistencyIssues(
      payment
    );

  const timeline =
    buildPaymentLifecycle(
      payment
    );

  const hasAmountIssue =
    Math.round(
      payment.amount * 100
    ) !== payment.amountInMinorUnits ||
    Math.abs(
      payment.amount * 100 -
      Math.round(payment.amount * 100)
    ) > 1e-7;

  // ===================================
  // Payment Details Interface
  // ===================================

  return (
    <div className="min-w-0 space-y-6">
      {/* Background Refresh Warning */}

      {Boolean(state.refreshError) && (
        <p
          role="alert"
          className="rounded-xl bg-warning-muted p-3 text-xs text-muted-foreground"
        >
          Unable to refresh payment details.
          Previously loaded information
          is displayed.
        </p>
      )}

      {/* Payment Consistency Warning */}

      {issues.length > 0 && (
        <section
          role="alert"
          className="space-y-3 rounded-xl border border-amber-500/25 bg-warning-muted p-4"
        >
          <div className="flex items-start gap-2">
            <TriangleAlert
              className="mt-0.5 size-5 shrink-0 text-warning"
              aria-hidden="true"
            />

            <div className="space-y-1">
              <h3 className="text-sm font-semibold">
                Payment consistency warning
              </h3>

              <p className="text-xs text-muted-foreground">
                This record contains information
                that requires investigation.
                No payment state has been changed.
              </p>
            </div>
          </div>

          <ul className="list-disc space-y-1 pl-5 text-xs text-muted-foreground">
            {issues.map((issue) => (
              <li key={issue}>
                {issue}
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Payment Amount Summary */}

      <section className="space-y-4 rounded-2xl border bg-muted/30 p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-muted-foreground">
            <ReceiptText
              className="size-5"
              aria-hidden="true"
            />

            <span className="text-sm">
              Transaction amount
            </span>
          </div>

          <StatusBadge
            kind="payment"
            status={payment.status}
          />
        </div>

        {hasAmountIssue ? (
          <p className="text-sm font-medium text-destructive">
            Amount requires investigation
          </p>
        ) : (
          <p className="break-all text-3xl font-bold tracking-tight tabular-nums">
            {formatCurrency(
              payment.amount
            )}
          </p>
        )}

        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="outline">
            {payment.currency}
          </Badge>

          <PaymentVerificationBadge
            isVerified={payment.isVerified}
          />

          <Badge variant="outline">
            {getPaymentGatewayLabel(
              payment.gateway
            )}
          </Badge>
        </div>

        <div className="space-y-1 border-t pt-3">
          <p className="text-xs text-muted-foreground">
            Merchant transaction ID
          </p>

          <p className="break-all font-mono text-sm">
            {payment.transactionId}
          </p>
        </div>
      </section>

      {/* Transaction References */}

      <section className="space-y-3">
        <h3 className="font-semibold">
          Transaction references
        </h3>

        <div className="grid gap-3 sm:grid-cols-2">
          <PaymentDetailField label="Payment ID">
            <span className="break-all font-mono text-xs">
              {payment.paymentId}
            </span>
          </PaymentDetailField>

          <PaymentDetailField label="Request number">
            {payment.requestNumber}
          </PaymentDetailField>

          <PaymentDetailField label="Collection request ID">
            <span className="break-all font-mono text-xs">
              {payment.requestId}
            </span>
          </PaymentDetailField>

          <PaymentDetailField label="Customer ID">
            <span className="break-all font-mono text-xs">
              {payment.customerId}
            </span>
          </PaymentDetailField>

          <PaymentDetailField label="Recorded amount (BDT)">
            {formatCurrency(
              payment.amount
            )}
          </PaymentDetailField>

          <PaymentDetailField label="Recorded minor units">
            {formatNumber(
              payment.amountInMinorUnits
            )}
          </PaymentDetailField>
        </div>

        <Button
          asChild
          variant="outline"
          className="w-full sm:w-auto"
        >
          <Link
            href={`/admin/requests/${encodeURIComponent(payment.requestId)}`}
          >
            View Collection Request

            <ExternalLink
              className="size-4"
              aria-hidden="true"
            />
          </Link>
        </Button>
      </section>

      {/* Gateway Information */}

      <section className="space-y-3">
        <h3 className="font-semibold">
          Payment gateway information
        </h3>

        <div className="grid gap-3 sm:grid-cols-2">
          <PaymentDetailField label="Gateway">
            {getPaymentGatewayLabel(
              payment.gateway
            )}
          </PaymentDetailField>

          <PaymentDetailField label="Payment method">
            {getPaymentMethodLabel(
              payment.paymentMethod
            )}
          </PaymentDetailField>

          <PaymentDetailField label="Gateway status">
            {payment.gatewayStatus ||
              "Not recorded"}
          </PaymentDetailField>

          <PaymentDetailField label="Bank transaction reference">
            <span className="break-all font-mono text-xs">
              {payment.sslBankTransactionId ||
                "Not recorded"}
            </span>
          </PaymentDetailField>

          <PaymentDetailField label="Gateway risk level">
            {payment.riskLevel ||
              "Not recorded"}
          </PaymentDetailField>

          <PaymentDetailField label="Gateway risk description">
            {payment.riskTitle ||
              "Not recorded"}
          </PaymentDetailField>
        </div>

        <p className="text-xs leading-relaxed text-muted-foreground">
          Gateway status and risk information
          are recorded gateway values. They
          do not independently establish
          successful payment.
        </p>
      </section>

      {/* Payment Failure Information */}

      {(payment.status === "FAILED" ||
        Boolean(payment.failureReason)) && (
        <section className="space-y-3">
          <h3 className="font-semibold">
            Failure information
          </h3>

          <div className="space-y-2 rounded-xl border border-destructive/20 bg-danger-muted p-4">
            <p className="text-xs text-muted-foreground">
              Recorded failure reason
            </p>

            <p className="whitespace-pre-wrap wrap-break-word text-sm">
              {payment.failureReason ||
                "No failure reason recorded."}
            </p>
          </div>
        </section>
      )}

      {/* Recorded Payment Timeline */}

      <section className="space-y-3">
        <h3 className="font-semibold">
          Recorded payment lifecycle
        </h3>

        <div className="space-y-4 rounded-xl border p-4">
          {timeline.length > 0 ? (
            <ol className="space-y-4">
              {timeline.map(
                (event) => (
                  <li
                    key={event.key}
                    className="flex items-start gap-3"
                  >
                    <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted">
                      <Clock3
                        className="size-4 text-muted-foreground"
                        aria-hidden="true"
                      />
                    </div>

                    <div className="min-w-0 space-y-1">
                      <p className="text-sm font-medium">
                        {event.label}
                      </p>

                      <p className="text-xs text-muted-foreground">
                        {formatDateTime(
                          event.timestamp
                        )}
                      </p>
                    </div>
                  </li>
                )
              )}
            </ol>
          ) : (
            <p className="text-sm text-muted-foreground">
              No valid lifecycle timestamps
              are available.
            </p>
          )}
        </div>
      </section>

      {/* Timestamp Details */}

      <section className="space-y-3">
        <h3 className="font-semibold">
          Transaction timestamps
        </h3>

        <div className="grid gap-3 sm:grid-cols-2">
          <PaymentDetailField label="Created at">
            {formatDateTime(
              payment.createdAt
            )}
          </PaymentDetailField>

          <PaymentDetailField label="Last updated">
            {formatDateTime(
              payment.updatedAt
            )}
          </PaymentDetailField>

          <PaymentDetailField label="Verified at">
            {formatOptionalTimestamp(
              payment.verifiedAt
            )}
          </PaymentDetailField>

          <PaymentDetailField label="Paid at">
            {formatOptionalTimestamp(
              payment.paidAt
            )}
          </PaymentDetailField>

          <PaymentDetailField label="Failed at">
            {formatOptionalTimestamp(
              payment.failedAt
            )}
          </PaymentDetailField>

          <PaymentDetailField label="Cancelled at">
            {formatOptionalTimestamp(
              payment.cancelledAt
            )}
          </PaymentDetailField>
        </div>
      </section>

      {/* Detail Footer */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <p className="text-xs text-muted-foreground">
          Read-only transaction record
        </p>

        <Button
          type="button"
          variant="outline"
          disabled={query.isFetching}
          onClick={() => {
            void query.refetch();
          }}
        >
          <RefreshCw
            className={
              query.isFetching
                ? "size-4 motion-safe:animate-spin"
                : "size-4"
            }
            aria-hidden="true"
          />

          Refresh Details
        </Button>
      </div>
    </div>
  );
}

// =====================================
// Administrator Payment Detail Dialog
// =====================================

export function AdminPaymentDetailDialog({
  id,

  scope,

  disabled = false,
}: AdminPaymentDetailProps & {
  disabled?: boolean;
}) {
  const [open, setOpen] =
    useState(false);

  const normalizedId =
    id.trim().toLowerCase();

  const validId =
    isValidPaymentResourceId(
      normalizedId
    );

  const validScope =
    Boolean(scope.userId) &&
    scope.role === "admin";

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (
          nextOpen &&
          (
            disabled ||
            !validId ||
            !validScope
          )
        ) {
          return;
        }

        setOpen(nextOpen);
      }}
    >
      <DialogTrigger asChild>
        <Button
          type="button"
          size="sm"
          variant="outline"
          disabled={
            disabled ||
            !validId ||
            !validScope
          }
        >
          <Eye
            className="size-4"
            aria-hidden="true"
          />

          Details
        </Button>
      </DialogTrigger>

      <DialogContent
        className="
          max-h-[90dvh]
          max-w-[calc(100%-2rem)]
          overflow-y-auto
          sm:max-w-3xl
        "
      >
        <DialogHeader>
          <DialogTitle>
            Payment transaction details
          </DialogTitle>

          <DialogDescription>
            Review payment information,
            gateway references, verification
            and recorded lifecycle events.
          </DialogDescription>
        </DialogHeader>

        {open &&
          validId &&
          validScope && (
            <AdminPaymentDetailContent
              id={normalizedId}
              scope={scope}
            />
          )}
      </DialogContent>
    </Dialog>
  );
}
