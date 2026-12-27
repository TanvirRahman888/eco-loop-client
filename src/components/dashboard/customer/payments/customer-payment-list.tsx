
import Link from "next/link";

import {
  ReceiptText,
  Clock3,
  TriangleAlert,
  ExternalLink,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import {
  StatusBadge,
} from "@/components/shared/status-badge";

import {
  CustomerPaymentDetailDialog,
  CustomerPaymentVerificationBadge,
} from "@/components/dashboard/customer/payments/customer-payment-detail-dialog";

import {
  formatCurrency,
  formatDateTime,
} from "@/lib/formatters";

import { ROUTES } from "@/config/routes";

import {
  getCustomerPaymentIssues,
  getCustomerPaymentMethodLabel,
  getCustomerPaymentGatewayLabel,
} from "@/lib/payments/customer-payment-management";

import type {
  CustomerPayment,
} from "@/types/payment";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

// =====================================
// Payment Listing Properties
// =====================================

interface CustomerPaymentListProps {
  payments: CustomerPayment[];

  scope: ProtectedQueryScope;

  disabled?: boolean;
}

// =====================================
// Customer Payment Card Properties
// =====================================

interface CustomerPaymentCardProps {
  payment: CustomerPayment;

  scope: ProtectedQueryScope;

  disabled?: boolean;
}

// =====================================
// Payment Status Indicators
// =====================================

function PaymentStatusIndicators({
  payment,
}: {
  payment: CustomerPayment;
}) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <StatusBadge
        kind="payment"
        status={payment.status}
      />

      <CustomerPaymentVerificationBadge
        isVerified={payment.isVerified}
      />
    </div>
  );
}

// =====================================
// Payment Consistency Warning
// =====================================

function PaymentReviewWarning({
  payment,
}: {
  payment: CustomerPayment;
}) {
  const issues =
    getCustomerPaymentIssues(payment);

  if (issues.length === 0) {
    return null;
  }

  return (
    <div className="flex items-start gap-2 rounded-lg bg-warning-muted p-3">
      <TriangleAlert
        className="size-4 shrink-0 text-warning"
        aria-hidden="true"
      />

      <p className="text-xs leading-relaxed text-muted-foreground">
        Payment information requires review.
        Open details for more information.
      </p>
    </div>
  );
}

// =====================================
// Customer Payment Card
// =====================================

function CustomerPaymentCard({
  payment,

  scope,

  disabled = false,
}: CustomerPaymentCardProps) {
  return (
    <article
      className="
        flex min-w-0 flex-col gap-4
        rounded-2xl border bg-card
        p-5 shadow-sm
      "
    >
      {/* Header */}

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

        <PaymentStatusIndicators
          payment={payment}
        />
      </div>

      {/* Collection Request */}

      <div className="min-w-0 space-y-1">
        <p className="text-xs text-muted-foreground">
          Collection request
        </p>

        <Link
          href={ROUTES.customer.requestDetail(
            payment.requestId
          )}
          className="wrap-break-word text-base font-semibold text-primary hover:underline"
        >
          {payment.requestNumber}
        </Link>
      </div>

      {/* Payment Amount */}

      <div className="rounded-xl border bg-muted/30 p-4">
        <p className="text-xs text-muted-foreground">
          Transaction amount
        </p>

        <p className="mt-1 break-all text-2xl font-bold tracking-tight tabular-nums">
          {formatCurrency(payment.amount)}
        </p>

        <p className="mt-2 text-xs text-muted-foreground">
          {getCustomerPaymentGatewayLabel(
            payment.gateway
          )}{" "}
          ·{" "}
          {getCustomerPaymentMethodLabel(
            payment.paymentMethod
          )}
        </p>
      </div>

      {/* Transaction Reference */}

      <div className="min-w-0 space-y-1">
        <p className="text-xs text-muted-foreground">
          Transaction ID
        </p>

        <p className="break-all font-mono text-xs">
          {payment.transactionId}
        </p>
      </div>

      {/* Record Date */}

      <div className="flex items-start gap-2 text-xs text-muted-foreground">
        <Clock3
          className="size-4 shrink-0"
          aria-hidden="true"
        />

        <span>
          {formatDateTime(payment.createdAt)}
        </span>
      </div>

      <PaymentReviewWarning
        payment={payment}
      />

      {/* Card Actions */}

      <div className="mt-auto flex flex-wrap gap-2 border-t pt-4">
        <CustomerPaymentDetailDialog
          id={payment.paymentId}
          scope={scope}
          disabled={disabled}
        />

        <Button
          asChild
          size="sm"
          variant="outline"
        >
          <Link
            href={ROUTES.customer.requestDetail(
              payment.requestId
            )}
          >
            View Request

            <ExternalLink
              className="size-3.5"
              aria-hidden="true"
            />
          </Link>
        </Button>
      </div>
    </article>
  );
}

// =====================================
// Customer Payment Desktop Table
// =====================================

function CustomerPaymentTable({
  payments,

  scope,

  disabled = false,
}: CustomerPaymentListProps) {
  return (
    <div className="hidden overflow-hidden rounded-2xl border bg-card shadow-sm lg:block">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/30">
            <TableHead>
              Transaction
            </TableHead>

            <TableHead>
              Collection request
            </TableHead>

            <TableHead>
              Amount
            </TableHead>

            <TableHead>
              Payment status
            </TableHead>

            <TableHead className="text-right">
              Details
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {payments.map((payment) => {
            const issues =
              getCustomerPaymentIssues(payment);

            return (
              <TableRow key={payment.paymentId}>
                {/* Transaction */}

                <TableCell className="min-w-44 whitespace-normal py-4">
                  <div className="space-y-2">
                    <p className="break-all text-sm font-medium">
                      {payment.transactionId}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      {formatDateTime(
                        payment.createdAt
                      )}
                    </p>

                    <p className="text-xs text-muted-foreground">
                      {getCustomerPaymentMethodLabel(
                        payment.paymentMethod
                      )}
                    </p>
                  </div>
                </TableCell>

                {/* Collection Request */}

                <TableCell className="min-w-36 whitespace-normal">
                  <Link
                    href={ROUTES.customer.requestDetail(
                      payment.requestId
                    )}
                    className="wrap-break-word text-sm font-medium text-primary hover:underline"
                  >
                    {payment.requestNumber}
                  </Link>
                </TableCell>

                {/* Amount */}

                <TableCell>
                  <p className="font-semibold tabular-nums">
                    {formatCurrency(
                      payment.amount
                    )}
                  </p>

                  <p className="mt-1 text-xs text-muted-foreground">
                    {payment.currency}
                  </p>
                </TableCell>

                {/* Payment Status */}

                <TableCell className="whitespace-normal">
                  <div className="space-y-2">
                    <PaymentStatusIndicators
                      payment={payment}
                    />

                    {issues.length > 0 && (
                      <div className="flex items-center gap-1 text-xs text-warning">
                        <TriangleAlert
                          className="size-3.5 shrink-0"
                          aria-hidden="true"
                        />

                        Review required
                      </div>
                    )}
                  </div>
                </TableCell>

                {/* Detail Action */}

                <TableCell className="text-right">
                  <CustomerPaymentDetailDialog
                    id={payment.paymentId}
                    scope={scope}
                    disabled={disabled}
                  />
                </TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </div>
  );
}

// =====================================
// Responsive Customer Payment Listing
// =====================================

export function CustomerPaymentList({
  payments,

  scope,

  disabled = false,
}: CustomerPaymentListProps) {
  return (
    <>
      <CustomerPaymentTable
        payments={payments}
        scope={scope}
        disabled={disabled}
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
        {payments.map((payment) => (
          <CustomerPaymentCard
            key={payment.paymentId}
            payment={payment}
            scope={scope}
            disabled={disabled}
          />
        ))}
      </div>
    </>
  );
}
