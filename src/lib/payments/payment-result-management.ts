
import type {
  CustomerPayment,
  PendingPaymentReference,
} from "@/types/payment";

import {
  isValidCustomerPayment,
  isConfirmedCustomerPayment,
  getCustomerPaymentIssues,
} from "@/lib/payments/customer-payment-management";

import {
  isValidPendingPaymentReference,
  isPendingPaymentReferenceExpired,
} from "@/lib/payments/pending-payment-storage";

// =====================================
// Browser Payment Result Status
// =====================================

export type BrowserPaymentResultStatus =
  | "success"
  | "failed"
  | "pending"
  | "error";

// =====================================
// Payment Result Outcome
// =====================================

export type PaymentResultOutcome =
  | "success"
  | "pending"
  | "failed"
  | "cancelled"
  | "review-required"
  | "unavailable";

// =====================================
// Browser Return Information
// =====================================

export type PaymentReturnInformation =
  | {
      valid: true;

      status: BrowserPaymentResultStatus;
    }
  | {
      valid: false;

      status: null;
    };

// =====================================
// Payment Result Presentation
// =====================================

export interface PaymentResultPresentation {
  title: string;

  description: string;
}

// =====================================
// Manual Refresh Interval
// =====================================

export const PAYMENT_RESULT_REFRESH_COOLDOWN =
  5000;

// =====================================
// Validate Browser Result Status
// =====================================

export function isBrowserPaymentResultStatus(
  value: unknown
): value is BrowserPaymentResultStatus {
  return (
    value === "success" ||
    value === "failed" ||
    value === "pending" ||
    value === "error"
  );
}

// =====================================
// Parse Browser Return Parameters
// =====================================

export function parsePaymentReturnInformation(
  search: string
): PaymentReturnInformation {
  const params =
    new URLSearchParams(search);

  const statuses =
    params.getAll("status");

  if (
    statuses.length !== 1 ||
    !isBrowserPaymentResultStatus(
      statuses[0]
    )
  ) {
    return {
      valid: false,

      status: null,
    };
  }

  const hasUnexpectedParameters =
    Array.from(params.keys()).some(
      (key) => key !== "status"
    );

  if (hasUnexpectedParameters) {
    return {
      valid: false,

      status: null,
    };
  }

  return {
    valid: true,

    status: statuses[0],
  };
}

// =====================================
// Validate Recovered Payment Reference
// =====================================

export function isUsablePaymentResultReference(
  reference: unknown,

  userId: string
): reference is PendingPaymentReference {
  return (
    typeof userId === "string" &&
    userId.trim().length > 0 &&
    isValidPendingPaymentReference(
      reference
    ) &&
    reference.userId === userId &&
    !isPendingPaymentReferenceExpired(
      reference
    )
  );
}

// =====================================
// Match Payment To Recovered Reference
// =====================================

export function matchesPaymentResultReference(
  payment: CustomerPayment,

  reference: PendingPaymentReference
): boolean {
  if (
    !isValidCustomerPayment(payment) ||
    !isValidPendingPaymentReference(
      reference
    )
  ) {
    return false;
  }

  return (
    payment.paymentId.toLowerCase() ===
      reference.paymentId.toLowerCase() &&
    payment.requestId.toLowerCase() ===
      reference.requestId.toLowerCase()
  );
}

// =====================================
// Resolve Server-Recorded Payment Outcome
// =====================================

export function resolvePaymentResultOutcome(
  payment: CustomerPayment,

  reference: PendingPaymentReference
): PaymentResultOutcome {
  if (
    !isValidCustomerPayment(payment) ||
    !matchesPaymentResultReference(
      payment,

      reference
    )
  ) {
    return "unavailable";
  }

  if (
    getCustomerPaymentIssues(payment).length > 0
  ) {
    return "review-required";
  }

  if (
    isConfirmedCustomerPayment(payment)
  ) {
    return "success";
  }

  if (
    payment.status === "PENDING"
  ) {
    return "pending";
  }

  if (
    payment.status === "FAILED"
  ) {
    return payment.cancelledAt
      ? "cancelled"
      : "failed";
  }

  return "review-required";
}

// =====================================
// Terminal Payment Result
// =====================================

export function isTerminalPaymentResult(
  outcome: PaymentResultOutcome
): boolean {
  return (
    outcome === "success" ||
    outcome === "failed" ||
    outcome === "cancelled"
  );
}

// =====================================
// Compare Browser Hint With Backend
// =====================================

export function hasPaymentReturnMismatch(
  browserStatus:
    BrowserPaymentResultStatus | null,

  outcome: PaymentResultOutcome
): boolean {
  if (
    !browserStatus ||
    browserStatus === "error" ||
    outcome === "review-required" ||
    outcome === "unavailable"
  ) {
    return false;
  }

  switch (browserStatus) {
    case "success":
      return outcome !== "success";

    case "failed":
      return (
        outcome !== "failed" &&
        outcome !== "cancelled"
      );

    case "pending":
      return outcome !== "pending";
  }
}

// =====================================
// Payment Result Presentation
// =====================================

export const PAYMENT_RESULT_PRESENTATION =
  Object.freeze({
    success: {
      title: "Payment verified",

      description:
        "The recovered payment record has been successfully verified by EcoLoop.",
    },

    pending: {
      title: "Payment verification pending",

      description:
        "The final outcome of this payment has not yet been confirmed. Check its latest status before attempting another payment.",
    },

    failed: {
      title: "Payment unsuccessful",

      description:
        "EcoLoop has recorded this payment attempt as unsuccessful. Review the associated collection request before attempting another payment.",
    },

    cancelled: {
      title: "Payment cancelled",

      description:
        "The recovered payment record contains a recorded cancellation. Any further payment attempt remains subject to backend eligibility checks.",
    },

    "review-required": {
      title: "Payment requires review",

      description:
        "The recorded payment information contains inconsistencies. Review your payment history or contact EcoLoop support before proceeding.",
    },

    unavailable: {
      title: "Payment information unavailable",

      description:
        "The associated payment could not be safely identified or verified. Open your payment history to locate the transaction.",
    },
  } satisfies Record<
    PaymentResultOutcome,
    PaymentResultPresentation
  >);

// =====================================
// Safe Verification Error Message
// =====================================

export function getPaymentResultErrorMessage(
  status?: number
): string {
  switch (status) {
    case 401:
      return (
        "Your session could not be authorized. " +
        "Sign in again to review your payment."
      );

    case 403:
    case 404:
      return (
        "This payment record is unavailable " +
        "or cannot be accessed from your account."
      );

    case 429:
      return (
        "Too many verification requests have been submitted. " +
        "Allow some time before checking again."
      );

    default:
      return (
        "The latest payment information could not be retrieved. " +
        "This does not establish whether the payment succeeded or failed."
      );
  }
}
