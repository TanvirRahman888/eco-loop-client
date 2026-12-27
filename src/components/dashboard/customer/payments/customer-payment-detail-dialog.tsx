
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
  CustomerPaymentDetailSkeleton,
} from "@/components/dashboard/customer/payments/customer-payment-skeleton";

import {
  useCustomerPayment,
} from "@/hooks/queries/use-payments";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import {
  isApiError,
} from "@/lib/api/errors";

import {
  formatCurrency,
  formatDateTime,
} from "@/lib/formatters";

import { ROUTES } from "@/config/routes";

import {
  buildCustomerPaymentLifecycle,
  getCustomerPaymentIssues,
  getCustomerPaymentDescription,
  getCustomerPaymentGatewayLabel,
  getCustomerPaymentMethodLabel,
  isConfirmedCustomerPayment,
  isValidCustomerPayment,
  isValidCustomerPaymentId,
} from "@/lib/payments/customer-payment-management";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

// =====================================
// Customer Payment Verification Badge
// =====================================

export function CustomerPaymentVerificationBadge({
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
// Optional Timestamp Formatter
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

interface CustomerPaymentDetailProps {
  id: string;

  scope: ProtectedQueryScope;
}

// =====================================
// Protected Customer Payment Details
// =====================================

function CustomerPaymentDetailContent({
  id,

  scope,
}: CustomerPaymentDetailProps) {
  const query =
    useCustomerPayment(scope, id);

  const state =
    resolveQueryState(query);

  // ===================================
  // Refresh Payment Details
  // ===================================

  function refreshPayment() {
    if (query.isFetching) {
      return;
    }

    void query.refetch();
  }

  // ===================================
  // Authorization Errors
  // ===================================

  if (
    query.isError &&
    isApiError(query.error) &&
    (
      query.error.status === 401 ||
      query.error.status === 403 ||
      query.error.status === 404
    )
  ) {
    return (
      <ErrorState
        title="Payment unavailable"
        description="This payment is unavailable or cannot be accessed using your current account."
      />
    );
  }

  // ===================================
  // Loading State
  // ===================================

  if (state.status === "loading") {
    return (
      <CustomerPaymentDetailSkeleton />
    );
  }

  // ===================================
  // Connection Pending
  // ===================================

  if (state.status === "pending") {
    return (
      <ErrorState
        title="Waiting for connection"
        description="Payment details will load when a connection becomes available."
        action={
          <Button
            type="button"
            variant="outline"
            disabled={query.isFetching}
            onClick={refreshPayment}
          >
            Try Again
          </Button>
        }
      />
    );
  }

  // ===================================
  // Error State
  // ===================================

  if (state.status !== "success") {
    return (
      <ErrorState
        title="Unable to load payment details"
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
            onClick={refreshPayment}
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
    !isValidCustomerPayment(payment) ||
    payment.paymentId !== id
  ) {
    return (
      <ErrorState
        title="Invalid payment information"
        description="The returned payment information could not be safely displayed. Refresh the record or contact support."
        action={
          <Button
            type="button"
            variant="outline"
            disabled={query.isFetching}
            onClick={refreshPayment}
          >
            Refresh Details
          </Button>
        }
      />
    );
  }

  const issues =
    getCustomerPaymentIssues(payment);

  const confirmed =
    isConfirmedCustomerPayment(payment);

  const timeline =
    buildCustomerPaymentLifecycle(payment);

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

      {/* Payment Summary */}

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

        <p className="break-all text-3xl font-bold tracking-tight tabular-nums">
          {formatCurrency(payment.amount)}
        </p>

        <div className="flex flex-wrap gap-2">
          <Badge variant="outline">
            {payment.currency}
          </Badge>

          <CustomerPaymentVerificationBadge
            isVerified={payment.isVerified}
          />

          <Badge variant="outline">
            {getCustomerPaymentGatewayLabel(
              payment.gateway
            )}
          </Badge>
        </div>

        <div
          className={`
            flex items-start gap-3
            rounded-xl p-3
            ${
              confirmed
                ? "bg-emerald-500/10"
                : "bg-background"
            }
          `}
        >
          {confirmed ? (
            <ShieldCheck
              className="mt-0.5 size-5 shrink-0 text-success"
              aria-hidden="true"
            />
          ) : (
            <Clock3
              className="mt-0.5 size-5 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
          )}

          <p className="text-xs leading-relaxed text-muted-foreground">
            {getCustomerPaymentDescription(
              payment
            )}
          </p>
        </div>
      </section>

      {/* Consistency Warning */}

      {issues.length > 0 && (
        <section
          role="alert"
          className="
            space-y-3 rounded-xl
            border border-amber-500/25
            bg-warning-muted p-4
          "
        >
          <div className="flex items-start gap-2">
            <TriangleAlert
              className="mt-0.5 size-5 shrink-0 text-warning"
              aria-hidden="true"
            />

            <div className="space-y-1">
              <h3 className="text-sm font-semibold">
                Payment information requires review
              </h3>

              <p className="text-xs text-muted-foreground">
                Please check the associated
                collection request before
                attempting another payment.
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

      {/* Transaction References */}

      <section className="space-y-3">
        <h3 className="font-semibold">
          Transaction information
        </h3>

        <div className="grid gap-3 sm:grid-cols-2">
          <PaymentDetailField label="Transaction ID">
            <span className="break-all font-mono text-xs">
              {payment.transactionId}
            </span>
          </PaymentDetailField>

          <PaymentDetailField label="Request number">
            {payment.requestNumber}
          </PaymentDetailField>

          <PaymentDetailField label="Payment ID">
            <span className="break-all font-mono text-xs">
              {payment.paymentId}
            </span>
          </PaymentDetailField>

          <PaymentDetailField label="Collection request ID">
            <span className="break-all font-mono text-xs">
              {payment.requestId}
            </span>
          </PaymentDetailField>

          <PaymentDetailField label="Payment gateway">
            {getCustomerPaymentGatewayLabel(
              payment.gateway
            )}
          </PaymentDetailField>

          <PaymentDetailField label="Payment method">
            {getCustomerPaymentMethodLabel(
              payment.paymentMethod
            )}
          </PaymentDetailField>
        </div>
      </section>

      {/* Payment Timeline */}

      <section className="space-y-3">
        <h3 className="font-semibold">
          Payment activity
        </h3>

        <div className="rounded-xl border p-4">
          {timeline.length > 0 ? (
            <ol className="space-y-4">
              {timeline.map((event) => (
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
              ))}
            </ol>
          ) : (
            <p className="text-sm text-muted-foreground">
              No recorded payment activity
              is available.
            </p>
          )}
        </div>
      </section>

      {/* Recorded Timestamps */}

      <section className="space-y-3">
        <h3 className="font-semibold">
          Transaction timestamps
        </h3>

        <div className="grid gap-3 sm:grid-cols-2">
          <PaymentDetailField label="Created">
            {formatDateTime(
              payment.createdAt
            )}
          </PaymentDetailField>

          <PaymentDetailField label="Last updated">
            {formatDateTime(
              payment.updatedAt
            )}
          </PaymentDetailField>

          <PaymentDetailField label="Verified">
            {formatOptionalTimestamp(
              payment.verifiedAt
            )}
          </PaymentDetailField>

          <PaymentDetailField label="Paid">
            {formatOptionalTimestamp(
              payment.paidAt
            )}
          </PaymentDetailField>

          <PaymentDetailField label="Failed">
            {formatOptionalTimestamp(
              payment.failedAt
            )}
          </PaymentDetailField>

          <PaymentDetailField label="Cancelled">
            {formatOptionalTimestamp(
              payment.cancelledAt
            )}
          </PaymentDetailField>
        </div>
      </section>

      {/* Footer Actions */}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t pt-4">
        <Button
          asChild
          variant="default"
        >
          <Link
            href={ROUTES.customer.requestDetail(
              payment.requestId
            )}
          >
            View Collection Request

            <ExternalLink
              className="size-4"
              aria-hidden="true"
            />
          </Link>
        </Button>

        <Button
          type="button"
          variant="outline"
          disabled={query.isFetching}
          onClick={refreshPayment}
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
// Customer Payment Detail Dialog
// =====================================

export function CustomerPaymentDetailDialog({
  id,

  scope,

  disabled = false,
}: CustomerPaymentDetailProps & {
  disabled?: boolean;
}) {
  const [open, setOpen] =
    useState(false);

  const normalizedId =
    id.trim().toLowerCase();

  const validId =
    isValidCustomerPaymentId(
      normalizedId
    );

  const validScope =
    Boolean(scope.userId) &&
    scope.role === "customer";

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
          variant="outline"
          size="sm"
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
          sm:max-w-2xl
        "
      >
        <DialogHeader>
          <DialogTitle>
            Payment details
          </DialogTitle>

          <DialogDescription>
            Review your recorded transaction,
            verification status and payment
            activity.
          </DialogDescription>
        </DialogHeader>

        {open &&
          validId &&
          validScope && (
            <CustomerPaymentDetailContent
              id={normalizedId}
              scope={scope}
            />
          )}
      </DialogContent>
    </Dialog>
  );
}
