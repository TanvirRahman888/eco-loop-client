
import type {
  CustomerPayment,
  CustomerPaymentListQuery,
} from "@/types/payment";

import type {
  PaymentAttemptStatus,
} from "@/types/status";

import type {
  SortOrder,
} from "@/types/api";

// =====================================
// Customer Payment Limits
// =====================================

export const CUSTOMER_PAYMENT_LIMITS =
  Object.freeze({
    pageSize: 10,

    maxPage: 10000,

    maxPageSize: 100,

    searchDebounceMs: 350,
  });

// =====================================
// Payment Attempt Statuses
// =====================================

export const CUSTOMER_PAYMENT_STATUSES = [
  "PENDING",
  "PAID",
  "FAILED",
] as const satisfies readonly PaymentAttemptStatus[];

// =====================================
// Payment Status Labels
// =====================================

export const CUSTOMER_PAYMENT_STATUS_LABELS =
  Object.freeze({
    PENDING: "Pending",

    PAID: "Paid",

    FAILED: "Failed",
  } satisfies Record<
    PaymentAttemptStatus,
    string
  >);

// =====================================
// Payment Status Filter
// =====================================

export type CustomerPaymentStatusFilter =
  | "all"
  | PaymentAttemptStatus;

// =====================================
// Customer Payment Filters
// =====================================

export interface CustomerPaymentFilters {
  status: CustomerPaymentStatusFilter;

  requestId: string;

  sortOrder: SortOrder;

  page: number;

  limit: number;
}

// =====================================
// Default Filters
// =====================================

export const DEFAULT_CUSTOMER_PAYMENT_FILTERS:
  Readonly<CustomerPaymentFilters> =
  Object.freeze({
    status: "all",

    requestId: "",

    sortOrder: "desc",

    page: 1,

    limit:
      CUSTOMER_PAYMENT_LIMITS.pageSize,
  });

// =====================================
// Create Default Filters
// =====================================

export function createDefaultCustomerPaymentFilters():
  CustomerPaymentFilters {
  return {
    ...DEFAULT_CUSTOMER_PAYMENT_FILTERS,
  };
}

// =====================================
// Resource Identifier Validation
// =====================================

export function isValidCustomerPaymentId(
  value: unknown
): value is string {
  return (
    typeof value === "string" &&
    /^[a-fA-F0-9]{24}$/.test(value)
  );
}

// =====================================
// Payment Attempt Status Validation
// =====================================

export function isCustomerPaymentStatus(
  value: unknown
): value is PaymentAttemptStatus {
  return (
    value === "PENDING" ||
    value === "PAID" ||
    value === "FAILED"
  );
}

// =====================================
// Payment Timestamp Validation
// =====================================

export function isValidPaymentTimestamp(
  value: unknown
): value is string {
  return (
    typeof value === "string" &&
    value.length > 0 &&
    Number.isFinite(
      new Date(value).getTime()
    )
  );
}

// =====================================
// Customer Payment Amount Validation
// =====================================

export function isValidCustomerPaymentAmount(
  amount: unknown
): amount is number {
  if (
    typeof amount !== "number" ||
    !Number.isFinite(amount) ||
    amount <= 0
  ) {
    return false;
  }

  const scaledAmount =
    amount * 100;

  const roundedAmount =
    Math.round(scaledAmount);

  return (
    Number.isSafeInteger(roundedAmount) &&
    roundedAmount > 0 &&
    Math.abs(
      scaledAmount - roundedAmount
    ) <= 1e-7
  );
}

// =====================================
// Customer Payment Filter Errors
// =====================================

export interface CustomerPaymentFilterErrors {
  requestId?: string;
}

// =====================================
// Validate Customer Payment Filters
// =====================================

export function validateCustomerPaymentFilters(
  filters: CustomerPaymentFilters
): CustomerPaymentFilterErrors {
  const errors:
    CustomerPaymentFilterErrors = {};

  const requestId =
    filters.requestId.trim();

  if (
    requestId &&
    !isValidCustomerPaymentId(requestId)
  ) {
    errors.requestId =
      "Enter a valid 24-character collection request ID.";
  }

  return errors;
}

// =====================================
// Active Filter Detection
// =====================================

export function hasCustomerPaymentFilters(
  filters: CustomerPaymentFilters
): boolean {
  return (
    filters.status !== "all" ||
    Boolean(filters.requestId.trim()) ||
    filters.sortOrder !== "desc"
  );
}

// =====================================
// Build Customer Payment Query
// =====================================

export function buildCustomerPaymentQuery(
  filters: CustomerPaymentFilters
): CustomerPaymentListQuery {
  const errors =
    validateCustomerPaymentFilters(filters);

  if (errors.requestId) {
    throw new Error(errors.requestId);
  }

  const page =
    Number.isSafeInteger(filters.page) &&
    filters.page >= 1 &&
    filters.page <=
      CUSTOMER_PAYMENT_LIMITS.maxPage
      ? filters.page
      : 1;

  const limit =
    Number.isSafeInteger(filters.limit) &&
    filters.limit >= 1 &&
    filters.limit <=
      CUSTOMER_PAYMENT_LIMITS.maxPageSize
      ? filters.limit
      : CUSTOMER_PAYMENT_LIMITS.pageSize;

  return {
    page,

    limit,

    status:
      filters.status === "all"
        ? undefined
        : filters.status,

    requestId:
      filters.requestId
        .trim()
        .toLowerCase() ||
      undefined,

    sortOrder:
      filters.sortOrder,
  };
}

// =====================================
// Customer Payment Response Validation
// =====================================

export function isValidCustomerPayment(
  payment: CustomerPayment
): boolean {
  if (!payment) {
    return false;
  }

  const optionalTimestamps = [
    payment.verifiedAt,
    payment.paidAt,
    payment.failedAt,
    payment.cancelledAt,
  ];

  return (
    isValidCustomerPaymentId(
      payment.paymentId
    ) &&
    isValidCustomerPaymentId(
      payment.requestId
    ) &&
    typeof payment.requestNumber === "string" &&
    payment.requestNumber.trim().length > 0 &&
    typeof payment.transactionId === "string" &&
    payment.transactionId.trim().length > 0 &&
    typeof payment.paymentMethod === "string" &&
    payment.currency === "BDT" &&
    payment.gateway === "sslcommerz" &&
    isCustomerPaymentStatus(payment.status) &&
    typeof payment.isVerified === "boolean" &&
    isValidCustomerPaymentAmount(payment.amount) &&
    isValidPaymentTimestamp(payment.createdAt) &&
    isValidPaymentTimestamp(payment.updatedAt) &&
    optionalTimestamps.every(
      (timestamp) =>
        timestamp === null ||
        isValidPaymentTimestamp(timestamp)
    )
  );
}

// =====================================
// Payment State Consistency Checks
// =====================================

export function getCustomerPaymentIssues(
  payment: CustomerPayment
): string[] {
  const issues: string[] = [];

  if (
    payment.isVerified &&
    payment.status !== "PAID"
  ) {
    issues.push(
      "The payment verification status does not match the recorded payment outcome."
    );
  }

  if (
    payment.status === "PAID" &&
    (
      !payment.isVerified ||
      !payment.verifiedAt ||
      !payment.paidAt
    )
  ) {
    issues.push(
      "The payment is recorded as paid but its verification information is incomplete."
    );
  }

  if (
    !payment.isVerified &&
    payment.verifiedAt
  ) {
    issues.push(
      "An unverified payment contains a verification timestamp."
    );
  }

  if (
    payment.status !== "PAID" &&
    payment.paidAt
  ) {
    issues.push(
      "The recorded payment timestamp does not match the payment status."
    );
  }

  if (
    payment.status === "PAID" &&
    (
      payment.failedAt ||
      payment.cancelledAt
    )
  ) {
    issues.push(
      "The successful payment contains conflicting outcome information."
    );
  }

  if (
    payment.status === "PENDING" &&
    (
      payment.failedAt ||
      payment.cancelledAt
    )
  ) {
    issues.push(
      "The pending payment contains terminal outcome timestamps."
    );
  }

  if (
    payment.status === "FAILED" &&
    !payment.failedAt
  ) {
    issues.push(
      "The failed payment is missing its recorded failure timestamp."
    );
  }

  return issues;
}

// =====================================
// Confirmed Customer Payment
// =====================================

export function isConfirmedCustomerPayment(
  payment: CustomerPayment
): boolean {
  return (
    isValidCustomerPayment(payment) &&
    payment.status === "PAID" &&
    payment.isVerified &&
    getCustomerPaymentIssues(payment).length === 0
  );
}

// =====================================
// Payment Gateway Label
// =====================================

export function getCustomerPaymentGatewayLabel(
  gateway: string
): string {
  return gateway === "sslcommerz"
    ? "SSLCOMMERZ"
    : "Payment gateway";
}

// =====================================
// Payment Method Label
// =====================================

export function getCustomerPaymentMethodLabel(
  method: string
): string {
  return method?.trim() ||
    "Not recorded";
}

// =====================================
// Payment Outcome Description
// =====================================

export function getCustomerPaymentDescription(
  payment: CustomerPayment
): string {
  if (
    getCustomerPaymentIssues(payment).length > 0
  ) {
    return "This payment requires review. Check the associated collection request or contact support.";
  }

  if (isConfirmedCustomerPayment(payment)) {
    return "Your payment has been successfully verified.";
  }

  if (payment.status === "PENDING") {
    return "The final payment outcome has not been confirmed. Refresh the record to check for updates.";
  }

  if (payment.cancelledAt) {
    return "This payment attempt was cancelled.";
  }

  if (payment.status === "FAILED") {
    return "This payment attempt was unsuccessful. Review the associated collection request for available actions.";
  }

  return "Payment information is awaiting confirmation.";
}

// =====================================
// Payment Lifecycle Event
// =====================================

export interface CustomerPaymentLifecycleEvent {
  key: string;

  label: string;

  timestamp: string;
}

// =====================================
// Build Recorded Payment Lifecycle
// =====================================

export function buildCustomerPaymentLifecycle(
  payment: CustomerPayment
): CustomerPaymentLifecycleEvent[] {
  const events = [
    {
      key: "created",

      label: "Payment attempt created",

      timestamp: payment.createdAt,
    },

    {
      key: "verified",

      label: "Payment verified",

      timestamp: payment.verifiedAt,
    },

    {
      key: "paid",

      label: "Payment recorded as paid",

      timestamp: payment.paidAt,
    },

    {
      key: "failed",

      label: "Payment failure recorded",

      timestamp: payment.failedAt,
    },

    {
      key: "cancelled",

      label: "Cancellation recorded",

      timestamp: payment.cancelledAt,
    },
  ];

  return events
    .filter(
      (
        event
      ): event is CustomerPaymentLifecycleEvent =>
        isValidPaymentTimestamp(
          event.timestamp
        )
    )
    .sort(
      (first, second) =>
        new Date(first.timestamp).getTime() -
        new Date(second.timestamp).getTime()
    );
}
