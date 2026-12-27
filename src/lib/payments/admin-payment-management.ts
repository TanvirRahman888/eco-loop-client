
import type {
  AdminPayment,
  AdminPaymentListQuery,
  PaymentSortField,
} from "@/types/payment";

import type {
  PaymentAttemptStatus,
} from "@/types/status";

import type {
  SortOrder,
} from "@/types/api";

// =====================================
// Payment Management Limits
// =====================================

export const ADMIN_PAYMENT_LIMITS =
  Object.freeze({
    pageSize: 10,

    maxPage: 10000,

    maxPageSize: 100,

    searchMaxLength: 100,

    customerIdMaxLength: 255,

    searchDebounceMs: 350,
  });

// =====================================
// Payment Attempt Statuses
// =====================================

export const PAYMENT_ATTEMPT_STATUSES = [
  "PENDING",

  "PAID",

  "FAILED",
] as const satisfies readonly PaymentAttemptStatus[];

// =====================================
// Payment Sorting Options
// =====================================

export const PAYMENT_SORT_OPTIONS = [
  {
    value: "createdAt",

    label: "Date created",
  },

  {
    value: "updatedAt",

    label: "Last updated",
  },

  {
    value: "paidAt",

    label: "Payment date",
  },

  {
    value: "amount",

    label: "Payment amount",
  },

  {
    value: "requestNumber",

    label: "Request number",
  },

  {
    value: "status",

    label: "Payment status",
  },
] as const satisfies readonly {
  value: PaymentSortField;

  label: string;
}[];

// =====================================
// Payment Filter Types
// =====================================

export type PaymentStatusFilter =
  | "all"
  | PaymentAttemptStatus;

export type PaymentVerificationFilter =
  | "all"
  | "verified"
  | "unverified";

// =====================================
// Administrator Payment Filters
// =====================================

export interface AdminPaymentFilters {
  searchTerm: string;

  status: PaymentStatusFilter;

  verification: PaymentVerificationFilter;

  customerId: string;

  requestId: string;

  startDate: string;

  endDate: string;

  sortBy: PaymentSortField;

  sortOrder: SortOrder;

  page: number;

  limit: number;
}

// =====================================
// Default Payment Filters
// =====================================

export const DEFAULT_ADMIN_PAYMENT_FILTERS:
  Readonly<AdminPaymentFilters> =
  Object.freeze({
    searchTerm: "",

    status: "all",

    verification: "all",

    customerId: "",

    requestId: "",

    startDate: "",

    endDate: "",

    sortBy: "createdAt",

    sortOrder: "desc",

    page: 1,

    limit:
      ADMIN_PAYMENT_LIMITS.pageSize,
  });

// =====================================
// Create Default Filters
// =====================================

export function createDefaultPaymentFilters():
  AdminPaymentFilters {
  return {
    ...DEFAULT_ADMIN_PAYMENT_FILTERS,
  };
}

// =====================================
// Validate MongoDB Identifier
// =====================================

export function isValidPaymentResourceId(
  value: string
): boolean {
  return (
    typeof value === "string" &&
    /^[a-fA-F0-9]{24}$/.test(value)
  );
}

// =====================================
// Validate Payment Attempt Status
// =====================================

export function isPaymentAttemptStatus(
  value: unknown
): value is PaymentAttemptStatus {
  return (
    value === "PENDING" ||
    value === "PAID" ||
    value === "FAILED"
  );
}

// =====================================
// Validate Calendar Date
// =====================================

export function isValidPaymentDate(
  value: string
): boolean {
  if (
    !/^\d{4}-\d{2}-\d{2}$/.test(value)
  ) {
    return false;
  }

  const date = new Date(
    `${value}T00:00:00.000Z`
  );

  if (
    Number.isNaN(date.getTime())
  ) {
    return false;
  }

  return (
    date.toISOString().slice(0, 10) ===
    value
  );
}

// =====================================
// Payment Filter Validation Result
// =====================================

export type PaymentFilterErrors = Partial<
  Record<
    | "searchTerm"
    | "customerId"
    | "requestId"
    | "startDate"
    | "endDate",
    string
  >
>;

// =====================================
// Validate Payment Filters
// =====================================

export function validatePaymentFilters(
  filters: AdminPaymentFilters
): PaymentFilterErrors {
  const errors: PaymentFilterErrors = {};

  if (
    filters.searchTerm.trim().length >
    ADMIN_PAYMENT_LIMITS.searchMaxLength
  ) {
    errors.searchTerm =
      "Search cannot exceed 100 characters.";
  }

  if (
    filters.customerId.trim().length >
    ADMIN_PAYMENT_LIMITS.customerIdMaxLength
  ) {
    errors.customerId =
      "Customer ID cannot exceed 255 characters.";
  }

  if (
    filters.requestId.trim() &&
    !isValidPaymentResourceId(
      filters.requestId.trim()
    )
  ) {
    errors.requestId =
      "Enter a valid 24-character collection request ID.";
  }

  if (
    filters.startDate &&
    !isValidPaymentDate(
      filters.startDate
    )
  ) {
    errors.startDate =
      "Enter a valid start date.";
  }

  if (
    filters.endDate &&
    !isValidPaymentDate(
      filters.endDate
    )
  ) {
    errors.endDate =
      "Enter a valid end date.";
  }

  if (
    !errors.startDate &&
    !errors.endDate &&
    filters.startDate &&
    filters.endDate &&
    filters.startDate >
      filters.endDate
  ) {
    errors.endDate =
      "End date cannot be earlier than start date.";
  }

  return errors;
}

// =====================================
// Detect Active Payment Filters
// =====================================

export function hasActivePaymentFilters(
  filters: AdminPaymentFilters
): boolean {
  return (
    Boolean(filters.searchTerm.trim()) ||
    filters.status !== "all" ||
    filters.verification !== "all" ||
    Boolean(filters.customerId.trim()) ||
    Boolean(filters.requestId.trim()) ||
    Boolean(filters.startDate) ||
    Boolean(filters.endDate) ||
    filters.sortBy !== "createdAt" ||
    filters.sortOrder !== "desc"
  );
}

// =====================================
// Build Administrator Payment Query
// =====================================

export function buildAdminPaymentQuery(
  filters: AdminPaymentFilters
): AdminPaymentListQuery {
  const errors =
    validatePaymentFilters(filters);

  if (
    Object.keys(errors).length > 0
  ) {
    throw new Error(
      "Invalid administrator payment filters."
    );
  }

  const page =
    Number.isSafeInteger(filters.page) &&
    filters.page >= 1 &&
    filters.page <=
      ADMIN_PAYMENT_LIMITS.maxPage
      ? filters.page
      : 1;

  const limit =
    Number.isSafeInteger(filters.limit) &&
    filters.limit >= 1 &&
    filters.limit <=
      ADMIN_PAYMENT_LIMITS.maxPageSize
      ? filters.limit
      : ADMIN_PAYMENT_LIMITS.pageSize;

  return {
    page,

    limit,

    searchTerm:
      filters.searchTerm.trim() ||
      undefined,

    status:
      filters.status === "all"
        ? undefined
        : filters.status,

    customerId:
      filters.customerId.trim() ||
      undefined,

    requestId:
      filters.requestId
        .trim()
        .toLowerCase() ||
      undefined,

    isVerified:
      filters.verification === "all"
        ? undefined
        : filters.verification ===
          "verified",

    startDate:
      filters.startDate ||
      undefined,

    endDate:
      filters.endDate ||
      undefined,

    sortBy:
      filters.sortBy,

    sortOrder:
      filters.sortOrder,
  };
}

// =====================================
// Payment Response Integrity
// =====================================

export function isValidAdminPayment(
  payment: AdminPayment
): boolean {
  return Boolean(
    payment &&
    isValidPaymentResourceId(
      payment.paymentId
    ) &&
    isValidPaymentResourceId(
      payment.requestId
    ) &&
    typeof payment.requestNumber ===
      "string" &&
    payment.requestNumber.trim() &&
    typeof payment.transactionId ===
      "string" &&
    payment.transactionId.trim() &&
    typeof payment.customerId ===
      "string" &&
    payment.customerId.trim() &&
    isPaymentAttemptStatus(
      payment.status
    ) &&
    payment.currency === "BDT" &&
    payment.gateway === "sslcommerz" &&
    typeof payment.isVerified ===
      "boolean" &&
    typeof payment.amount === "number" &&
    Number.isFinite(payment.amount) &&
    payment.amount > 0 &&
    Number.isSafeInteger(
      payment.amountInMinorUnits
    ) &&
    payment.amountInMinorUnits > 0
  );
}

// =====================================
// Payment Consistency Issues
// =====================================

export function getPaymentConsistencyIssues(
  payment: AdminPayment
): string[] {
  const issues: string[] = [];

  const scaledAmount =
    payment.amount * 100;

  if (
    Math.round(scaledAmount) !==
      payment.amountInMinorUnits ||
    Math.abs(
      scaledAmount -
        Math.round(scaledAmount)
    ) > 1e-7
  ) {
    issues.push(
      "Payment amount does not match its minor-unit value."
    );
  }

  if (
    payment.isVerified &&
    payment.status !== "PAID"
  ) {
    issues.push(
      "A non-paid payment is marked as verified."
    );
  }

  if (
    !payment.isVerified &&
    payment.verifiedAt
  ) {
    issues.push(
      "An unverified payment has a verification timestamp."
    );
  }

  if (
    payment.status === "PAID"
  ) {
    if (!payment.isVerified) {
      issues.push(
        "A paid payment is not verified."
      );
    }

    if (
      !payment.paidAt ||
      !payment.verifiedAt
    ) {
      issues.push(
        "A successful payment is missing required timestamps."
      );
    }

    if (
      payment.failedAt ||
      payment.cancelledAt ||
      payment.failureReason
    ) {
      issues.push(
        "A successful payment contains failure or cancellation information."
      );
    }
  }

  if (
    payment.status !== "PAID" &&
    payment.paidAt
  ) {
    issues.push(
      "A non-paid payment contains a payment timestamp."
    );
  }

  if (
    payment.status === "FAILED" &&
    (
      !payment.failedAt ||
      !payment.failureReason
    )
  ) {
    issues.push(
      "A failed payment is missing failure information."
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
      "A pending payment contains terminal outcome timestamps."
    );
  }

  return issues;
}

// =====================================
// Payment Status Display Labels
// =====================================

export const PAYMENT_STATUS_LABELS =
  Object.freeze({
    PENDING: "Pending",

    PAID: "Paid",

    FAILED: "Failed",
  } satisfies Record<
    PaymentAttemptStatus,
    string
  >);

// =====================================
// Payment Gateway Display
// =====================================

export function getPaymentGatewayLabel(
  gateway: string
): string {
  return gateway === "sslcommerz"
    ? "SSLCOMMERZ"
    : gateway || "Not available";
}

// =====================================
// Payment Method Display
// =====================================

export function getPaymentMethodLabel(
  method: string
): string {
  return method?.trim() ||
    "Not available";
}

// =====================================
// Payment Lifecycle Events
// =====================================

export interface PaymentLifecycleEvent {
  key: string;

  label: string;

  timestamp: string;
}

// =====================================
// Build Recorded Payment Timeline
// =====================================

export function buildPaymentLifecycle(
  payment: AdminPayment
): PaymentLifecycleEvent[] {
  const candidates = [
    {
      key: "created",

      label: "Payment record created",

      timestamp:
        payment.createdAt,
    },

    {
      key: "verified",

      label: "Payment verified",

      timestamp:
        payment.verifiedAt,
    },

    {
      key: "paid",

      label: "Payment recorded as paid",

      timestamp:
        payment.paidAt,
    },

    {
      key: "failed",

      label: "Payment failure recorded",

      timestamp:
        payment.failedAt,
    },

    {
      key: "cancelled",

      label: "Cancellation recorded",

      timestamp:
        payment.cancelledAt,
    },
  ];

  return candidates
    .filter(
      (
        event
      ): event is PaymentLifecycleEvent =>
        typeof event.timestamp ===
          "string" &&
        Number.isFinite(
          new Date(
            event.timestamp
          ).getTime()
        )
    )
    .sort(
      (first, second) =>
        new Date(
          first.timestamp
        ).getTime() -
        new Date(
          second.timestamp
        ).getTime()
    );
}
