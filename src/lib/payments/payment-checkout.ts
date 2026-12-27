
import type {
  PaymentInitiationResult,
  PendingPaymentReference,
} from "@/types/payment";

import {
  isValidCustomerPaymentAmount,
  isValidCustomerPaymentId,
} from "@/lib/payments/customer-payment-management";

// =====================================
// Checkout Validation Limits
// =====================================

export const PAYMENT_CHECKOUT_LIMITS =
  Object.freeze({
    maximumUrlLength: 2048,
  });

// =====================================
// Expected Checkout Information
// =====================================

export interface ExpectedPaymentCheckout {
  requestId: string;

  requestNumber: string;

  amount: number;

  userId: string;
}

// =====================================
// Checkout Validation Result
// =====================================

export type PaymentCheckoutValidationResult =
  | {
      success: true;

      gatewayPageUrl: string;

      reference: PendingPaymentReference;
    }
  | {
      success: false;

      message: string;
    };

// =====================================
// Validate Approved Gateway Origin
// =====================================

export function normalizePaymentGatewayOrigin(
  value: string
): string | null {
  if (
    typeof value !== "string" ||
    !value.trim()
  ) {
    return null;
  }

  try {
    const url =
      new URL(value.trim());

    if (
      url.protocol !== "https:" ||
      url.username ||
      url.password ||
      url.hash ||
      url.search ||
      url.pathname !== "/"
    ) {
      return null;
    }

    return url.origin;
  } catch {
    return null;
  }
}

// =====================================
// Validate Payment Gateway URL
// =====================================

export function validatePaymentGatewayUrl(
  value: unknown,

  allowedOrigins: readonly string[]
): string | null {
  if (
    typeof value !== "string" ||
    !value.trim() ||
    value.length >
      PAYMENT_CHECKOUT_LIMITS.maximumUrlLength
  ) {
    return null;
  }

  const approvedOrigins =
    new Set(
      allowedOrigins
        .map(
          normalizePaymentGatewayOrigin
        )
        .filter(
          (origin): origin is string =>
            origin !== null
        )
    );

  if (approvedOrigins.size === 0) {
    return null;
  }

  try {
    const url =
      new URL(value.trim());

    if (
      url.protocol !== "https:" ||
      !approvedOrigins.has(url.origin) ||
      url.username ||
      url.password ||
      url.hash ||
      url.href.length >
        PAYMENT_CHECKOUT_LIMITS.maximumUrlLength
    ) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}

// =====================================
// Compare Monetary Values
// =====================================

export function hasMatchingPaymentAmount(
  actual: unknown,

  expected: unknown
): boolean {
  if (
    !isValidCustomerPaymentAmount(actual) ||
    !isValidCustomerPaymentAmount(expected)
  ) {
    return false;
  }

  return (
    Math.round(actual * 100) ===
    Math.round(expected * 100)
  );
}

// =====================================
// Validate Expected Checkout Information
// =====================================

export function isValidExpectedPaymentCheckout(
  expected: ExpectedPaymentCheckout
): boolean {
  return Boolean(
    expected &&
    isValidCustomerPaymentId(
      expected.requestId
    ) &&
    typeof expected.requestNumber === "string" &&
    expected.requestNumber.trim() &&
    isValidCustomerPaymentAmount(
      expected.amount
    ) &&
    typeof expected.userId === "string" &&
    expected.userId.trim() &&
    expected.userId.length <= 255
  );
}

// =====================================
// Validate Initiation Response
// =====================================

export function validatePaymentCheckout(
  result: PaymentInitiationResult,

  expected: ExpectedPaymentCheckout,

  allowedOrigins: readonly string[]
): PaymentCheckoutValidationResult {
  // ===================================
  // Validate Expected Request
  // ===================================

  if (
    !isValidExpectedPaymentCheckout(
      expected
    )
  ) {
    return {
      success: false,

      message:
        "The collection payment information is invalid. Refresh the request before continuing.",
    };
  }

  // ===================================
  // Validate Returned Identifiers
  // ===================================

  if (
    !result ||
    !isValidCustomerPaymentId(
      result.paymentId
    ) ||
    !isValidCustomerPaymentId(
      result.requestId
    ) ||
    typeof result.transactionId !== "string" ||
    !result.transactionId.trim()
  ) {
    return {
      success: false,

      message:
        "The payment service returned incomplete transaction information.",
    };
  }

  // ===================================
  // Match Collection Request
  // ===================================

  if (
    result.requestId.toLowerCase() !==
      expected.requestId.toLowerCase() ||
    result.requestNumber !==
      expected.requestNumber
  ) {
    return {
      success: false,

      message:
        "The payment response does not match the selected collection request.",
    };
  }

  // ===================================
  // Match Confirmed Amount
  // ===================================

  if (
    result.currency !== "BDT" ||
    !hasMatchingPaymentAmount(
      result.amount,
      expected.amount
    )
  ) {
    return {
      success: false,

      message:
        "The returned payment amount does not match the confirmed collection fee.",
    };
  }

  // ===================================
  // Validate Gateway And Payment Status
  // ===================================

  if (
    result.gateway !== "sslcommerz" ||
    result.status !== "PENDING"
  ) {
    return {
      success: false,

      message:
        "The payment service returned an unexpected checkout state.",
    };
  }

  // ===================================
  // Validate Gateway Destination
  // ===================================

  const gatewayPageUrl =
    validatePaymentGatewayUrl(
      result.gatewayPageUrl,

      allowedOrigins
    );

  if (!gatewayPageUrl) {
    return {
      success: false,

      message:
        "The returned checkout destination could not be safely validated.",
    };
  }

  // ===================================
  // Build Temporary Payment Reference
  // ===================================

  return {
    success: true,

    gatewayPageUrl,

    reference: {
      paymentId:
        result.paymentId.toLowerCase(),

      requestId:
        result.requestId.toLowerCase(),

      userId:
        expected.userId,

      initiatedAt:
        Date.now(),
    },
  };
}
