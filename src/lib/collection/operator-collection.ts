
import {
  COLLECTION_LIMITS,
} from "@/lib/collection/collection-constants";

import {
  getDhakaDateTime,
  getPickupDateError,
} from "@/lib/collection/collection-date";

import type {
  CollectionRequest,
  PickupTimeSlot,
} from "@/types/collection-request";

// =====================================
// Operator Collection Limits
// =====================================

export const OPERATOR_COLLECTION_LIMITS =
  Object.freeze({
    minActualWeight: 0,

    maxActualWeight:
      COLLECTION_LIMITS.maxWeightPerItem,

    maxCollectionNotesLength: 2000,

    weightDecimalPlaces: 2,
  });

// =====================================
// Operator Request Ownership
// =====================================

export function isAssignedOperator(
  request: CollectionRequest,
  operatorId: string
): boolean {
  return (
    Boolean(operatorId) &&
    request.operatorId === operatorId
  );
}

// =====================================
// Pickup Scheduling Eligibility
// =====================================

export function canSchedulePickup(
  request: CollectionRequest,
  operatorId: string
): boolean {
  return (
    isAssignedOperator(
      request,
      operatorId
    ) &&
    request.status === "APPROVED" &&
    request.paymentStatus === "UNPAID"
  );
}

// =====================================
// Waste Collection Eligibility
// =====================================

export function canRecordCollection(
  request: CollectionRequest,
  operatorId: string
): boolean {
  return (
    isAssignedOperator(
      request,
      operatorId
    ) &&
    request.status === "SCHEDULED" &&
    request.paymentStatus === "UNPAID" &&
    Boolean(
      request.schedule.confirmedDate &&
      request.schedule.confirmedTimeSlot &&
      request.schedule.scheduledAt
    ) &&
    request.items.length > 0
  );
}

// =====================================
// Convert Stored Date To Dhaka Date
// =====================================

export function toDhakaCalendarDate(
  value: string | null | undefined
): string {
  if (!value) {
    return "";
  }

  const date = new Date(value);

  if (!Number.isFinite(date.getTime())) {
    return "";
  }

  return getDhakaDateTime(date).date;
}

// =====================================
// Schedule Form State
// =====================================

export interface SchedulePickupFormValue {
  confirmedDate: string;

  confirmedTimeSlot:
    | PickupTimeSlot
    | "";
}

// =====================================
// Initial Pickup Scheduling Form
// =====================================

export function createSchedulePickupForm(
  request: CollectionRequest
): SchedulePickupFormValue {
  const preferredDate =
    toDhakaCalendarDate(
      request.pickup.preferredDate
    );

  const preferredTimeSlot =
    request.pickup.preferredTimeSlot;

  const preferredScheduleError =
    getPickupDateError(
      preferredDate,
      preferredTimeSlot
    );

  if (!preferredScheduleError) {
    return {
      confirmedDate: preferredDate,

      confirmedTimeSlot:
        preferredTimeSlot,
    };
  }

  return {
    confirmedDate: "",

    confirmedTimeSlot: "",
  };
}

// =====================================
// Actual Waste Weight Form
// =====================================

export interface ActualWasteWeightFormValue {
  categoryId: string;

  actualWeight: string;
}

export interface CollectWasteFormValue {
  items: ActualWasteWeightFormValue[];

  proofImage: string;

  notes: string;
}

// =====================================
// Initial Collection Form
// =====================================

export function createCollectWasteForm(
  request: CollectionRequest
): CollectWasteFormValue {
  return {
    items: request.items.map((item) => ({
      categoryId: item.categoryId,

      actualWeight:
        item.actualWeight === null
          ? ""
          : String(item.actualWeight),
    })),

    proofImage: "",

    notes: "",
  };
}

// =====================================
// Parse Actual Waste Weight
// =====================================

export function parseActualWeight(
  value: string
): number {
  const normalized = value.trim();

  if (
    !/^\d+(?:\.\d{1,2})?$/.test(
      normalized
    )
  ) {
    return Number.NaN;
  }

  return Number(normalized);
}

// =====================================
// Validate Actual Waste Weight
// =====================================

export function isValidActualWeight(
  value: number
): boolean {
  return (
    Number.isFinite(value) &&
    value >=
      OPERATOR_COLLECTION_LIMITS.minActualWeight &&
    value <=
      OPERATOR_COLLECTION_LIMITS.maxActualWeight &&
    Math.abs(
      value * 100 -
      Math.round(value * 100)
    ) < 1e-7
  );
}

// =====================================
// Collection Form API Payload
// =====================================

export function createCollectWastePayload(
  form: CollectWasteFormValue
) {
  return {
    items: form.items.map((item) => ({
      categoryId: item.categoryId,

      actualWeight: parseActualWeight(
        item.actualWeight
      ),
    })),

    proofImage: form.proofImage.trim(),

    notes: form.notes.trim(),
  };
}

// =====================================
// Actual Collection Weight Summary
// =====================================

export function calculateActualWeightSummary(
  items: readonly ActualWasteWeightFormValue[]
) {
  let totalWeightUnits = 0;

  let validItemCount = 0;

  for (const item of items) {
    const weight =
      parseActualWeight(
        item.actualWeight
      );

    if (!isValidActualWeight(weight)) {
      continue;
    }

    totalWeightUnits +=
      Math.round(weight * 100);

    validItemCount++;
  }

  return {
    totalWeight: totalWeightUnits / 100,

    validItemCount,

    isComplete:
      items.length > 0 &&
      validItemCount === items.length,
  };
}
