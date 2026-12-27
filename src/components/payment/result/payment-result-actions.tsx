import Link from "next/link";

import {
  ReceiptText,
  ClipboardList,
  RefreshCw,
  LayoutDashboard,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { ROUTES } from "@/config/routes";

import { isValidCustomerPaymentId } from "@/lib/payments/customer-payment-management";

// =====================================
// Payment Result Action Properties
// =====================================

interface PaymentResultActionsProps {
  requestId?: string;

  canRefresh?: boolean;

  isRefreshing?: boolean;

  isCoolingDown?: boolean;

  onRefresh?: () => void;
}

// =====================================
// Payment Result Actions
// =====================================

export function PaymentResultActions({
  requestId,

  canRefresh = false,

  isRefreshing = false,

  isCoolingDown = false,

  onRefresh,
}: PaymentResultActionsProps) {
  const validRequestId = isValidCustomerPaymentId(requestId)
    ? requestId.toLowerCase()
    : null;

  return (
    <div className="space-y-3">
      {/* Refresh Payment Status */}

      {canRefresh && onRefresh && (
        <Button
          type="button"
          variant="outline"
          className="min-h-11 w-full rounded-xl"
          disabled={isRefreshing || isCoolingDown}
          onClick={onRefresh}
        >
          <RefreshCw
            className={
              isRefreshing ? "size-4 motion-safe:animate-spin" : "size-4"
            }
            aria-hidden="true"
          />

          {isRefreshing
            ? "Checking Payment..."
            : isCoolingDown
              ? "Refresh Temporarily Unavailable"
              : "Refresh Payment Status"}
        </Button>
      )}

      {/* Payment History */}

      <Button asChild className="min-h-11 w-full rounded-xl">
        <Link href={ROUTES.customer.payments}>
          <ReceiptText className="size-4" aria-hidden="true" />
          View Payment History
        </Link>
      </Button>

      {/* Collection Request */}

      {validRequestId && (
        <Button
          asChild
          variant="outline"
          className="min-h-11 w-full rounded-xl"
        >
          <Link href={ROUTES.customer.requestDetail(validRequestId)}>
            <ClipboardList className="size-4" aria-hidden="true" />
            View Collection Request
          </Link>
        </Button>
      )}

      {/* Customer Dashboard */}

      <Button asChild variant="ghost" className="min-h-11 w-full rounded-xl">
        <Link href={ROUTES.customer.dashboard}>
          <LayoutDashboard className="size-4" aria-hidden="true" />
          Back to Dashboard
        </Link>
      </Button>
    </div>
  );
}
