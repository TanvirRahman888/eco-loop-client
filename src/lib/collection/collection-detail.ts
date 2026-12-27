import {
  PICKUP_TIME_SLOTS,
  REQUEST_STATUS_OPTIONS,
} from "@/lib/collection/collection-constants";

import type {
  CollectionRequest,
  PickupTimeSlot,
  RequestStatusHistory,
} from "@/types/collection-request";

import type {
  RequestStatus,
} from "@/types/status";

// =====================================
// MongoDB ObjectId Validation
// =====================================

export function isValidCollectionRequestId(
  value: unknown
): value is string {
  return (
    typeof value === "string" &&
    /^[a-fA-F0-9]{24}$/.test(value)
  );
}

// =====================================
// Request Status Label
// =====================================

export function getRequestStatusLabel(
  status: RequestStatus
): string {
  return (
    REQUEST_STATUS_OPTIONS.find(
      (option) => option.value === status
    )?.label ?? status
  );
}

// =====================================
// Pickup Time Slot Label
// =====================================

export function formatPickupTimeSlot(
  timeSlot:
    | PickupTimeSlot
    | null
    | undefined
): string {
  if (!timeSlot) {
    return "—";
  }

  return (
    PICKUP_TIME_SLOTS.find(
      (option) =>
        option.value === timeSlot
    )?.label ?? timeSlot
  );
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
// Chronological Status History
// =====================================

export function sortRequestStatusHistory(
  history: readonly RequestStatusHistory[]
): RequestStatusHistory[] {
  return [...history].sort(
    (first, second) => {
      const firstTime =
        Date.parse(first.changedAt);

      const secondTime =
        Date.parse(second.changedAt);

      if (
        !Number.isFinite(firstTime) &&
        !Number.isFinite(secondTime)
      ) {
        return 0;
      }

      if (!Number.isFinite(firstTime)) {
        return 1;
      }

      if (!Number.isFinite(secondTime)) {
        return -1;
      }

      return firstTime - secondTime;
    }
  );
}

// =====================================
// Confirmed Pickup Availability
// =====================================

export function hasConfirmedPickup(
  request: CollectionRequest
): boolean {
  return Boolean(
    request.schedule.confirmedDate &&
    request.schedule.confirmedTimeSlot
  );
}

// =====================================
// Total Display Weight
// =====================================

export function getRequestDisplayWeight(
  request: CollectionRequest
): number {
  return (
    request.pricing.totalActualWeight ??
    request.pricing.totalEstimatedWeight
  );
}

// =====================================
// Total Display Fee
// =====================================

export function getRequestDisplayFee(
  request: CollectionRequest
): number {
  return (
    request.pricing.finalFee ??
    request.pricing.estimatedFee
  );
}

// =====================================
// Cancellable Request Statuses
// =====================================

export const CANCELLABLE_REQUEST_STATUSES:
  readonly RequestStatus[] = Object.freeze([
    "REQUESTED",

    "APPROVED",

    "SCHEDULED",
  ]);

// =====================================
// Request Cancellation Eligibility
// =====================================

export function canCancelCollectionRequest(
  request: CollectionRequest
): boolean {
  return (
    CANCELLABLE_REQUEST_STATUSES.includes(
      request.status
    ) &&
    request.paymentStatus === "UNPAID"
  );
}