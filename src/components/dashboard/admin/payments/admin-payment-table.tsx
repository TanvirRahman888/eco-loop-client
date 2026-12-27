
import Link from "next/link";

import {
  TriangleAlert,
} from "lucide-react";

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
  AdminPaymentDetailDialog,
  PaymentVerificationBadge,
} from "@/components/dashboard/admin/payments/admin-payment-detail-dialog";

import {
  formatCurrency,
  formatDateTime,
} from "@/lib/formatters";

import {
  getPaymentConsistencyIssues,
  getPaymentMethodLabel,
} from "@/lib/payments/admin-payment-management";

import type {
  AdminPayment,
} from "@/types/payment";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

// =====================================
// Payment Table Properties
// =====================================

interface AdminPaymentTableProps {
  payments: AdminPayment[];

  scope: ProtectedQueryScope;

  disabled?: boolean;
}

// =====================================
// Administrator Payment Table
// =====================================

export function AdminPaymentTable({
  payments,

  scope,

  disabled = false,
}: AdminPaymentTableProps) {
  return (
    <div className="hidden overflow-hidden rounded-2xl border bg-card lg:block">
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
              Status
            </TableHead>

            <TableHead>
              Created
            </TableHead>

            <TableHead className="text-right">
              Actions
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {payments.map(
            (payment) => {
              const issues =
                getPaymentConsistencyIssues(
                  payment
                );

              const amountMismatch =
                Math.round(
                  payment.amount * 100
                ) !==
                  payment.amountInMinorUnits ||
                Math.abs(
                  payment.amount * 100 -
                  Math.round(
                    payment.amount * 100
                  )
                ) > 1e-7;

              return (
                <TableRow
                  key={payment.paymentId}
                >
                  {/* Transaction */}

                  <TableCell className="min-w-48 whitespace-normal">
                    <div className="space-y-2">
                      <p className="break-all text-sm font-medium">
                        {payment.transactionId}
                      </p>

                      <p className="wrap-break-word text-xs text-muted-foreground">
                        {getPaymentMethodLabel(
                          payment.paymentMethod
                        )}
                      </p>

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

                  {/* Request Reference */}

                  <TableCell className="min-w-40 whitespace-normal">
                    <Link
                      href={`/admin/requests/${encodeURIComponent(payment.requestId)}`}
                      className="wrap-break-word text-sm font-medium text-primary hover:underline"
                    >
                      {payment.requestNumber}
                    </Link>

                    <p className="mt-1 break-all text-xs text-muted-foreground">
                      {payment.customerId}
                    </p>
                  </TableCell>

                  {/* Transaction Amount */}

                  <TableCell>
                    {amountMismatch ? (
                      <span className="text-xs text-destructive">
                        Review amount
                      </span>
                    ) : (
                      <span className="font-semibold tabular-nums">
                        {formatCurrency(
                          payment.amount
                        )}
                      </span>
                    )}

                    <p className="mt-1 text-xs text-muted-foreground">
                      {payment.currency}
                    </p>
                  </TableCell>

                  {/* Payment Status */}

                  <TableCell>
                    <div className="flex flex-col items-start gap-2">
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
                  </TableCell>

                  {/* Record Creation Date */}

                  <TableCell className="min-w-32 whitespace-normal">
                    <p className="text-xs">
                      {formatDateTime(
                        payment.createdAt
                      )}
                    </p>
                  </TableCell>

                  {/* Payment Details */}

                  <TableCell className="text-right">
                    <AdminPaymentDetailDialog
                      id={payment.paymentId}
                      scope={scope}
                      disabled={disabled}
                    />
                  </TableCell>
                </TableRow>
              );
            }
          )}
        </TableBody>
      </Table>
    </div>
  );
}
