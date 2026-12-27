
import type {
  CollectionRequest,
} from "@/types/collection-request";

import type {
  RequestStatus,
  PaymentStatus,
  ProcessingStatus,
} from "@/types/status";

// =====================================
// Administrator Collection Actions
// =====================================

export type AdminCollectionAction =
  | "approve"
  | "reject"
  | "reassign"
  | "cancel";

// =====================================
// Administrator Collection Limits
// =====================================

export const ADMIN_COLLECTION_LIMITS =
  Object.freeze({
    maxReasonLength: 1000,

    operatorPageSize: 10,

    requestPageSize: 10,
  });

// =====================================
// Request Status Options
// =====================================

export const ADMIN_REQUEST_STATUSES = [
  "REQUESTED",
  "APPROVED",
  "REJECTED",
  "SCHEDULED",
  "COLLECTED",
  "AWAITING_PAYMENT",
  "PAID",
  "COMPLETED",
  "CANCELLED",
] as const satisfies readonly RequestStatus[];

// =====================================
// Payment Status Options
// =====================================

export const ADMIN_PAYMENT_STATUSES = [
  "UNPAID",
  "PENDING",
  "PAID",
  "FAILED",
] as const satisfies readonly PaymentStatus[];

// =====================================
// Processing Status Options
// =====================================

export const ADMIN_PROCESSING_STATUSES = [
  "PENDING",
  "PROCESSED",
] as const satisfies readonly ProcessingStatus[];

// =====================================
// Reassignable Request Statuses
// =====================================

const REASSIGNABLE_STATUSES:
  readonly RequestStatus[] = [
    "APPROVED",
    "SCHEDULED",
  ];

// =====================================
// Cancellable Request Statuses
// =====================================

const CANCELLABLE_STATUSES:
  readonly RequestStatus[] = [
    "REQUESTED",
    "APPROVED",
    "SCHEDULED",
  ];

// =====================================
// Request Identifier Validation
// =====================================

export function isValidAdminRequestId(
  id: string
): boolean {
  return /^[a-fA-F0-9]{24}$/.test(id);
}

// =====================================
// Operator Identifier Validation
// =====================================

export function isValidAdminOperatorId(
  id: string
): boolean {
  return /^[A-Za-z0-9_-]{1,128}$/.test(id);
}

// =====================================
// Terminal Request Status
// =====================================

export function isTerminalRequestStatus(
  status: RequestStatus
): boolean {
  return (
    status === "COMPLETED" ||
    status === "REJECTED" ||
    status === "CANCELLED"
  );
}

// =====================================
// Existing Operator Assignment
// =====================================

export function hasAssignedOperator(
  request: CollectionRequest
): boolean {
  return (
    typeof request.operatorId === "string" &&
    isValidAdminOperatorId(request.operatorId)
  );
}

// =====================================
// Approve Request Eligibility
// =====================================

export function canApproveRequest(
  request: CollectionRequest
): boolean {
  return (
    request.status === "REQUESTED" &&
    request.paymentStatus === "UNPAID" &&
    request.operatorId === null
  );
}

// =====================================
// Reject Request Eligibility
// =====================================

export function canRejectRequest(
  request: CollectionRequest
): boolean {
  return (
    request.status === "REQUESTED" &&
    request.paymentStatus === "UNPAID"
  );
}

// =====================================
// Reassign Operator Eligibility
// =====================================

export function canReassignOperator(
  request: CollectionRequest
): boolean {
  return (
    REASSIGNABLE_STATUSES.includes(
      request.status
    ) &&
    request.paymentStatus === "UNPAID" &&
    hasAssignedOperator(request)
  );
}

// =====================================
// Cancel Request Eligibility
// =====================================

export function canAdminCancelRequest(
  request: CollectionRequest
): boolean {
  return (
    CANCELLABLE_STATUSES.includes(
      request.status
    ) &&
    request.paymentStatus === "UNPAID"
  );
}

// =====================================
// Resolve Available Administrator Actions
// =====================================

export function getAvailableAdminActions(
  request: CollectionRequest
): AdminCollectionAction[] {
  const actions: AdminCollectionAction[] = [];

  if (canApproveRequest(request)) {
    actions.push("approve");
  }

  if (canRejectRequest(request)) {
    actions.push("reject");
  }

  if (canReassignOperator(request)) {
    actions.push("reassign");
  }

  if (canAdminCancelRequest(request)) {
    actions.push("cancel");
  }

  return actions;
}

// =====================================
// Validate Specific Administrator Action
// =====================================

export function canPerformAdminAction(
  request: CollectionRequest,

  action: AdminCollectionAction
): boolean {
  switch (action) {
    case "approve":
      return canApproveRequest(request);

    case "reject":
      return canRejectRequest(request);

    case "reassign":
      return canReassignOperator(request);

    case "cancel":
      return canAdminCancelRequest(request);
  }
}

// =====================================
// Administrator Action Labels
// =====================================

export const ADMIN_COLLECTION_ACTION_LABELS =
  Object.freeze({
    approve: "Approve and Assign",

    reject: "Reject Request",

    reassign: "Reassign Operator",

    cancel: "Cancel Request",
  } satisfies Record<
    AdminCollectionAction,
    string
  >);

// =====================================
// Administrator Action Success Messages
// =====================================

export const ADMIN_COLLECTION_SUCCESS_MESSAGES =
  Object.freeze({
    approve:
      "Collection request approved and operator assigned successfully.",

    reject:
      "Collection request rejected successfully.",

    reassign:
      "Collection operator reassigned successfully.",

    cancel:
      "Collection request cancelled successfully.",
  } satisfies Record<
    AdminCollectionAction,
    string
  >);
