
// =====================================
// Application Roles
// =====================================

export type UserRole =
  | "admin"
  | "operator"
  | "customer";

// =====================================
// Account Status
// =====================================

export type AccountStatus =
  | "ACTIVE"
  | "INACTIVE";

// =====================================
// Collection Request Status
// =====================================

export type RequestStatus =
  | "REQUESTED"
  | "APPROVED"
  | "REJECTED"
  | "SCHEDULED"
  | "COLLECTED"
  | "AWAITING_PAYMENT"
  | "PAID"
  | "COMPLETED"
  | "CANCELLED";

// =====================================
// Payment Status
// =====================================

export type PaymentStatus =
  | "UNPAID"
  | "PENDING"
  | "PAID"
  | "FAILED";

// =====================================
// Payment Attempt Status
// =====================================

export type PaymentAttemptStatus = Exclude<
  PaymentStatus,
  "UNPAID"
>;

// =====================================
// Recycling Processing Status
// =====================================

export type ProcessingStatus =
  | "PENDING"
  | "PROCESSED";
