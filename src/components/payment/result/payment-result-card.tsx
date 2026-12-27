import type { ReactNode } from "react";

import {
  CircleCheck,
  CircleX,
  CircleAlert,
  Clock3,
  Ban,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";

import { StatusBadge } from "@/components/shared/status-badge";

import { CustomerPaymentVerificationBadge } from "@/components/dashboard/customer/payments/customer-payment-detail-dialog";

import { formatCurrency, formatDateTime } from "@/lib/formatters";

import {
  getCustomerPaymentGatewayLabel,
  getCustomerPaymentMethodLabel,
  buildCustomerPaymentLifecycle,
  getCustomerPaymentIssues,
} from "@/lib/payments/customer-payment-management";

import {
  PAYMENT_RESULT_PRESENTATION,
  type PaymentResultOutcome,
} from "@/lib/payments/payment-result-management";

import type { CustomerPayment } from "@/types/payment";

// =====================================
// Payment Result Visual Configuration
// =====================================

const RESULT_VISUALS = {
  success: {
    icon: CircleCheck,

    className: "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
  },

  pending: {
    icon: Clock3,

    className: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  },

  failed: {
    icon: CircleX,

    className: "bg-destructive/10 text-destructive",
  },

  cancelled: {
    icon: Ban,

    className: "bg-muted text-muted-foreground",
  },

  "review-required": {
    icon: ShieldAlert,

    className: "bg-amber-500/10 text-amber-700 dark:text-amber-400",
  },

  unavailable: {
    icon: CircleAlert,

    className: "bg-muted text-muted-foreground",
  },
} as const;

// =====================================
// Payment Result Card Properties
// =====================================

interface PaymentResultCardProps {
  outcome: PaymentResultOutcome;

  payment?: CustomerPayment;

  description?: string;

  warning?: string;

  isRefreshing?: boolean;

  children?: ReactNode;
}

// =====================================
// Payment Information Field
// =====================================

function PaymentInformationField({
  label,

  children,
}: {
  label: string;

  children: ReactNode;
}) {
  return (
    <div className="flex min-w-0 flex-col gap-1 py-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
      <dt className="shrink-0 text-xs text-muted-foreground">{label}</dt>

      <dd className="min-w-0 wrap-break-word text-sm font-medium sm:text-right">
        {children}
      </dd>
    </div>
  );
}

// =====================================
// Payment Result Card
// =====================================

export function PaymentResultCard({
  outcome,

  payment,

  description,

  warning,

  isRefreshing = false,

  children,
}: PaymentResultCardProps) {
  const presentation = PAYMENT_RESULT_PRESENTATION[outcome];

  const visual = RESULT_VISUALS[outcome];

  const Icon = visual.icon;

  const timeline = payment ? buildCustomerPaymentLifecycle(payment) : [];

  const issues = payment ? getCustomerPaymentIssues(payment) : [];

  return (
    <main
      id="main-content"
      className="
        flex min-h-svh items-center
        justify-center px-4 py-10
        sm:px-6 sm:py-14
      "
    >
      <section
        aria-labelledby="payment-result-heading"
        aria-busy={isRefreshing}
        className="
          w-full max-w-xl space-y-6
          rounded-3xl border bg-card
          p-5 shadow-sm sm:p-8
        "
      >
        {/* EcoLoop Brand */}

        <div className="text-center">
          <p className="text-xl font-bold tracking-tight text-primary">
            EcoLoop
          </p>

          <p className="mt-1 text-xs text-muted-foreground">
            Collection payment status
          </p>
        </div>

        {/* Result Heading */}

        <div
          aria-live="polite"
          className="flex flex-col items-center gap-4 text-center"
        >
          <div
            className={`
              flex size-20 shrink-0
              items-center justify-center
              rounded-full
              ${visual.className}
            `}
          >
            <Icon className="size-10" aria-hidden="true" />
          </div>

          <div className="space-y-3">
            <h1
              id="payment-result-heading"
              className="text-2xl font-bold tracking-tight sm:text-3xl"
            >
              {presentation.title}
            </h1>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {description || presentation.description}
            </p>
          </div>
        </div>

        {/* Verification Progress */}

        {isRefreshing && (
          <p
            role="status"
            className="rounded-xl bg-muted/40 p-3 text-center text-xs text-muted-foreground"
          >
            Checking the latest backend payment record...
          </p>
        )}

        {/* Payment Warning */}

        {warning && (
          <div
            role="alert"
            className="
              flex items-start gap-3
              rounded-xl border
              border-amber-500/25
              bg-warning-muted p-4
            "
          >
            <CircleAlert
              className="mt-0.5 size-5 shrink-0 text-warning"
              aria-hidden="true"
            />

            <p className="text-xs leading-relaxed">{warning}</p>
          </div>
        )}

        {/* Verified Backend Record */}

        {payment && (
          <>
            {/* Amount */}

            <div className="space-y-3 rounded-2xl border bg-muted/30 p-5 text-center">
              <p className="text-sm text-muted-foreground">
                Recorded transaction amount
              </p>

              <p className="break-all text-3xl font-bold tracking-tight tabular-nums sm:text-4xl">
                {formatCurrency(payment.amount)}
              </p>

              <p className="text-xs text-muted-foreground">
                Bangladeshi Taka (BDT)
              </p>

              <div className="flex flex-wrap justify-center gap-2">
                <StatusBadge kind="payment" status={payment.status} />

                <CustomerPaymentVerificationBadge
                  isVerified={payment.isVerified}
                />
              </div>
            </div>

            {/* Transaction Details */}

            <div className="space-y-3">
              <h2 className="font-semibold">Transaction information</h2>

              <dl className="divide-y rounded-xl border px-4">
                <PaymentInformationField label="Collection request">
                  {payment.requestNumber}
                </PaymentInformationField>

                <PaymentInformationField label="Payment ID">
                  <span className="break-all font-mono text-xs">
                    {payment.paymentId}
                  </span>
                </PaymentInformationField>

                <PaymentInformationField label="Transaction ID">
                  <span className="break-all font-mono text-xs">
                    {payment.transactionId}
                  </span>
                </PaymentInformationField>

                <PaymentInformationField label="Payment gateway">
                  {getCustomerPaymentGatewayLabel(payment.gateway)}
                </PaymentInformationField>

                <PaymentInformationField label="Payment method">
                  {getCustomerPaymentMethodLabel(payment.paymentMethod)}
                </PaymentInformationField>

                <PaymentInformationField label="Recorded status">
                  <StatusBadge kind="payment" status={payment.status} />
                </PaymentInformationField>

                <PaymentInformationField label="Last updated">
                  {formatDateTime(payment.updatedAt)}
                </PaymentInformationField>

                {payment.paidAt && (
                  <PaymentInformationField label="Paid at">
                    {formatDateTime(payment.paidAt)}
                  </PaymentInformationField>
                )}

                {payment.cancelledAt && (
                  <PaymentInformationField label="Cancelled at">
                    {formatDateTime(payment.cancelledAt)}
                  </PaymentInformationField>
                )}
              </dl>
            </div>

            {/* Consistency Issues */}

            {issues.length > 0 && (
              <div
                role="alert"
                className="space-y-3 rounded-xl border border-amber-500/25 bg-warning-muted p-4"
              >
                <div className="flex items-center gap-2">
                  <ShieldAlert
                    className="size-5 shrink-0 text-warning"
                    aria-hidden="true"
                  />

                  <h2 className="text-sm font-semibold">
                    Recorded inconsistencies
                  </h2>
                </div>

                <ul className="list-disc space-y-2 pl-5 text-xs leading-relaxed text-muted-foreground">
                  {issues.map((issue) => (
                    <li key={issue}>{issue}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Payment Activity */}

            {timeline.length > 0 && (
              <div className="space-y-3">
                <h2 className="font-semibold">Payment activity</h2>

                <ol className="space-y-4 rounded-xl border p-4">
                  {timeline.map((event) => (
                    <li key={event.key} className="flex items-start gap-3">
                      <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-muted">
                        <Clock3
                          className="size-4 text-muted-foreground"
                          aria-hidden="true"
                        />
                      </div>

                      <div className="min-w-0 space-y-1">
                        <p className="text-sm font-medium">{event.label}</p>

                        <p className="text-xs text-muted-foreground">
                          {formatDateTime(event.timestamp)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </>
        )}

        {/* Page Actions */}

        {children && <div className="border-t pt-5">{children}</div>}

        {/* Security Footer */}

        <div className="flex flex-col items-center gap-2 text-center">
          <Badge variant="outline" className="gap-1">
            <ShieldCheck className="size-3.5" aria-hidden="true" />
            Server-recorded payment information
          </Badge>

          <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
            Payment outcomes are determined from authenticated backend records,
            not from browser redirect parameters.
          </p>

          {payment && (
            <p className="max-w-sm text-xs leading-relaxed text-muted-foreground">
              This page displays a payment recovered from your browser checkout
              reference. Confirm the collection request number and transaction
              ID match the payment you intended to review.
            </p>
          )}
        </div>
      </section>
    </main>
  );
}
