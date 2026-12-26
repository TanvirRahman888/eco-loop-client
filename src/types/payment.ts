
// =====================================
// Imports
// =====================================

import type {
  ApiSuccess,
  PaginatedApiSuccess,
  PaginationQuery,
  SortingQuery,
  SortOrder,
} from "@/types/api";

import type {
  PaymentAttemptStatus,
} from "@/types/status";

// =====================================
// Payment Gateway
// =====================================

export type PaymentGateway =
  "sslcommerz";

// =====================================
// Payment Currency
// =====================================

export type PaymentCurrency =
  "BDT";

// =====================================
// Initiate Payment Input
// =====================================

export interface InitiatePaymentInput {
  requestId: string;
}

// =====================================
// Payment Initiation Result
// =====================================

export interface PaymentInitiationResult {
  paymentId: string;

  requestId: string;

  requestNumber: string;

  transactionId: string;

  amount: number;

  currency: PaymentCurrency;

  gateway: PaymentGateway;

  status: PaymentAttemptStatus;

  gatewayPageUrl: string;
}

// =====================================
// Customer Payment
// =====================================

export interface CustomerPayment {
  paymentId: string;

  requestId: string;

  requestNumber: string;

  amount: number;

  currency: PaymentCurrency;

  gateway: PaymentGateway;

  paymentMethod: string;

  transactionId: string;

  status: PaymentAttemptStatus;

  isVerified: boolean;

  verifiedAt: string | null;

  paidAt: string | null;

  failedAt: string | null;

  cancelledAt: string | null;

  createdAt: string;

  updatedAt: string;
}

// =====================================
// Administrator Payment
// =====================================

export interface AdminPayment
  extends CustomerPayment {
  customerId: string;

  amountInMinorUnits: number;

  sslBankTransactionId: string | null;

  gatewayStatus: string | null;

  riskLevel: string | null;

  riskTitle: string | null;

  failureReason: string;
}

// =====================================
// Customer Payment Query
// =====================================

export interface CustomerPaymentListQuery
  extends PaginationQuery {
  status?: PaymentAttemptStatus;

  requestId?: string;

  sortOrder?: SortOrder;
}

// =====================================
// Administrator Payment Sorting Fields
// =====================================

export type PaymentSortField =
  | "createdAt"
  | "updatedAt"
  | "paidAt"
  | "amount"
  | "requestNumber"
  | "status";

// =====================================
// Administrator Payment Query
// =====================================

export interface AdminPaymentListQuery
  extends PaginationQuery,
    SortingQuery<PaymentSortField> {
  searchTerm?: string;

  status?: PaymentAttemptStatus;

  customerId?: string;

  requestId?: string;

  isVerified?: boolean;

  startDate?: string;

  endDate?: string;
}

// =====================================
// Browser Payment Result
// =====================================

export type BrowserPaymentResult =
  | "success"
  | "failed"
  | "pending"
  | "error";

// =====================================
// Temporary Payment Reference
// =====================================

export interface PendingPaymentReference {
  paymentId: string;

  requestId: string;

  userId: string;

  initiatedAt: number;
}

// =====================================
// Payment Initiation Response
// =====================================

export type InitiatePaymentResponse =
  ApiSuccess<PaymentInitiationResult>;

// =====================================
// Customer Payment List Response
// =====================================

export type CustomerPaymentListResponse =
  PaginatedApiSuccess<CustomerPayment>;

// =====================================
// Customer Payment Detail Response
// =====================================

export type CustomerPaymentDetailResponse =
  ApiSuccess<CustomerPayment>;

// =====================================
// Administrator Payment List Response
// =====================================

export type AdminPaymentListResponse =
  PaginatedApiSuccess<AdminPayment>;

// =====================================
// Administrator Payment Detail Response
// =====================================

export type AdminPaymentDetailResponse =
  ApiSuccess<AdminPayment>;
