
import type {
  CollectionRequest,
} from "@/types/collection-request";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

import {
  isValidCustomerPaymentId,
  isValidCustomerPaymentAmount,
  isValidPaymentTimestamp,
} from "@/lib/payments/customer-payment-management";

// =====================================
// Approved Payment Gateway Origins
// =====================================

export const APPROVED_PAYMENT_GATEWAY_ORIGINS =
  Object.freeze([
    "https://sandbox.sslcommerz.com",

    "https://securepay.sslcommerz.com",
  ] as const);

// =====================================
// Payment Eligibility Failure Reasons
// =====================================

export type PaymentIneligibilityReason =
  | "INVALID_REQUEST"
  | "UNAUTHORIZED"
  | "ALREADY_PAID"
  | "PAYMENT_PENDING"
  | "NOT_AWAITING_PAYMENT"
  | "INVALID_PAYMENT_STATUS"
  | "COLLECTION_NOT_CONFIRMED"
  | "FINAL_FEE_NOT_CONFIRMED"
  | "INVALID_AMOUNT"
  | "UNSUPPORTED_CURRENCY";

// =====================================
// Customer Payment Eligibility
// =====================================

export type CustomerPaymentEligibility =
  | {
      eligible: true;

      requestId: string;

      requestNumber: string;

      amount: number;

      isRetry: boolean;
    }
  | {
      eligible: false;

      reason: PaymentIneligibilityReason;

      message: string;
    };

// =====================================
// Build Ineligible Payment Result
// =====================================

function ineligible(
  reason: PaymentIneligibilityReason,

  message: string
): CustomerPaymentEligibility {
  return {
    eligible: false,

    reason,

    message,
  };
}

// =====================================
// Evaluate Customer Payment Eligibility
// =====================================

export function getCustomerPaymentEligibility(
  request: CollectionRequest,

  scope: ProtectedQueryScope
): CustomerPaymentEligibility {
  // ===================================
  // Validate Collection Request
  // ===================================

  if (
    !request ||
    !isValidCustomerPaymentId(
      request._id
    ) ||
    typeof request.requestNumber !== "string" ||
    !request.requestNumber.trim() ||
    !request.pricing ||
    !request.collectionDetails
  ) {
    return ineligible(
      "INVALID_REQUEST",

      "The collection payment information could not be validated."
    );
  }

  // ===================================
  // Validate Customer Ownership
  // ===================================

  if (
    !scope.userId ||
    scope.role !== "customer" ||
    request.customerId !== scope.userId
  ) {
    return ineligible(
      "UNAUTHORIZED",

      "This collection payment is not accessible from your account."
    );
  }

  // ===================================
  // Prevent Duplicate Successful Payment
  // ===================================

  if (
    request.paymentStatus === "PAID" ||
    request.status === "PAID" ||
    request.status === "COMPLETED"
  ) {
    return ineligible(
      "ALREADY_PAID",

      "Another payment is not available for this request. Review its recorded payment history."
    );
  }

  // ===================================
  // Prevent Active Payment Duplication
  // ===================================

  if (
    request.paymentStatus === "PENDING"
  ) {
    return ineligible(
      "PAYMENT_PENDING",

      "A payment attempt is already pending. Review your payment history or refresh the request to check its latest outcome."
    );
  }

  // ===================================
  // Require Awaiting Payment Status
  // ===================================

  if (
    request.status !== "AWAITING_PAYMENT"
  ) {
    return ineligible(
      "NOT_AWAITING_PAYMENT",

      "Payment becomes available after waste collection and final fee confirmation."
    );
  }

  // ===================================
  // Validate Payment Status
  // ===================================

  if (
    request.paymentStatus !== "UNPAID" &&
    request.paymentStatus !== "FAILED"
  ) {
    return ineligible(
      "INVALID_PAYMENT_STATUS",

      "The current payment status does not permit a new payment attempt."
    );
  }

  // ===================================
  // Require Confirmed Collection
  // ===================================

  const actualWeight =
    request.pricing.totalActualWeight;

  if (
    !isValidPaymentTimestamp(
      request.collectionDetails.collectedAt
    ) ||
    typeof actualWeight !== "number" ||
    !Number.isFinite(actualWeight) ||
    actualWeight < 0
  ) {
    return ineligible(
      "COLLECTION_NOT_CONFIRMED",

      "Waste collection and actual weight must be recorded before payment."
    );
  }

  // ===================================
  // Require Confirmed Final Fee
  // ===================================

  const finalFee =
    request.pricing.finalFee;

  if (finalFee === null) {
    return ineligible(
      "FINAL_FEE_NOT_CONFIRMED",

      "The final collection fee has not been confirmed."
    );
  }

  // ===================================
  // Validate Currency
  // ===================================

  if (
    request.pricing.currency !== "BDT"
  ) {
    return ineligible(
      "UNSUPPORTED_CURRENCY",

      "The collection payment currency is not supported."
    );
  }

  // ===================================
  // Validate Payable Amount
  // ===================================

  if (
    !isValidCustomerPaymentAmount(
      finalFee
    )
  ) {
    return ineligible(
      "INVALID_AMOUNT",

      "The confirmed collection fee is not a valid payable amount. Contact EcoLoop support if this issue continues."
    );
  }

  // ===================================
  // Eligible Payment
  // ===================================

  return {
    eligible: true,

    requestId:
      request._id.toLowerCase(),

    requestNumber:
      request.requestNumber,

    amount:
      finalFee,

    isRetry:
      request.paymentStatus === "FAILED",
  };
}

// =====================================
// Payment Initiation Error Message
// =====================================

export function getPaymentInitiationErrorMessage(
  status?: number
): string {
  switch (status) {
    case 400:
    case 422:
      return (
        "The payment request could not be accepted. " +
        "Refresh your collection request and check its payment information."
      );

    case 401:
      return (
        "Your session is no longer authorized. " +
        "Sign in again before continuing."
      );

    case 403:
    case 404:
      return (
        "This collection payment is unavailable " +
        "or cannot be accessed from your account."
      );

    case 409:
      return (
        "A new payment attempt is currently unavailable. " +
        "An existing payment or previous attempt may require reconciliation. " +
        "Review your payment history before proceeding."
      );

    case 429:
      return (
        "Too many payment requests have been submitted. " +
        "Check your payment history before trying again."
      );

    default:
      return (
        "The payment session could not be confirmed. " +
        "A payment attempt may already have been recorded. " +
        "Review your payment history before starting another payment."
      );
  }
}
