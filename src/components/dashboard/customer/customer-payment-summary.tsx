import Link from "next/link";

import {
  Wallet,
  CircleCheck,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { ROUTES } from "@/config/routes";

import {
  formatCurrency,
  formatNumber,
} from "@/lib/formatters";

// =====================================
// Payment Summary Properties
// =====================================

interface CustomerPaymentSummaryProps {
  financial: {
    successfulPayments: number;

    totalPaidAmount: number;

    currency: string;
  };
}

// =====================================
// Customer Payment Summary
// =====================================

export function CustomerPaymentSummary({
  financial,
}: CustomerPaymentSummaryProps) {
  return (
    <section
      aria-labelledby="payment-summary-heading"
      className="
        flex h-full flex-col
        rounded-2xl border bg-card
        p-6 shadow-sm
      "
    >
      {/* Section Heading */}

      <div className="flex items-center gap-3">
        <div
          className="
            flex size-11 items-center
            justify-center rounded-xl
            bg-primary/10 text-primary
          "
        >
          <Wallet
            className="size-5"
            aria-hidden="true"
          />
        </div>

        <div>
          <h2
            id="payment-summary-heading"
            className="text-lg font-bold"
          >
            Payment summary
          </h2>

          <p className="text-xs text-muted-foreground">
            Your recorded collection payments
          </p>
        </div>
      </div>

      {/* Total Paid */}

      <div className="my-6 rounded-xl bg-primary/5 p-5">
        <p className="text-sm font-medium text-muted-foreground">
          Total amount paid
        </p>

        <p className="mt-2 wrap-break-word text-3xl font-bold tracking-tight text-primary tabular-nums">
          {financial.currency === "BDT"
            ? formatCurrency(financial.totalPaidAmount)
            : "—"}
        </p>

        <p className="mt-2 text-xs text-muted-foreground">
          Successfully recorded payments
        </p>
      </div>

      {/* Successful Payments */}

      <div className="flex items-center justify-between gap-3 border-b pb-5">
        <div className="flex items-center gap-2 text-sm">
          <CircleCheck
            className="size-4 text-success"
            aria-hidden="true"
          />

          Successful payments
        </div>

        <span className="font-semibold tabular-nums">
          {formatNumber(financial.successfulPayments)}
        </span>
      </div>

      {/* Payment Navigation */}

      <div className="mt-auto pt-6">
        <Button
          asChild
          variant="outline"
          className="w-full rounded-xl"
        >
          <Link href={ROUTES.customer.payments}>
            View My Payments

            <ArrowRight
              className="size-4"
              aria-hidden="true"
            />
          </Link>
        </Button>
      </div>
    </section>
  );
}