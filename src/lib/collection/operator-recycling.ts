import {
  isAssignedOperator,
  isValidActualWeight,
  parseActualWeight,
} from "@/lib/collection/operator-collection";

import type {
  CollectionRequest,
} from "@/types/collection-request";

import type {
  ProcessRecyclingInput,
} from "@/types/recycling";

// =====================================
// Recycling Configuration
// =====================================

export const RECYCLING_LIMITS =
  Object.freeze({
    maxItems: 50,

    maxWeightPerItem: 10000,

    maxNotesLength: 1000,

    weightScale: 100,
  });

// =====================================
// Valid Recorded Collection
// =====================================

function hasRecordedCollection(
  request: CollectionRequest
): boolean {
  return (
    Boolean(
      request.collectionDetails.collectedAt
    ) &&
    request.items.length > 0 &&
    request.items.every(
      (item) =>
        item.actualWeight !== null &&
        isValidActualWeight(
          item.actualWeight
        )
    )
  );
}

// =====================================
// Final Fee Confirmation Eligibility
// =====================================

export function canConfirmFinalFee(
  request: CollectionRequest,
  operatorId: string
): boolean {
  return (
    isAssignedOperator(
      request,
      operatorId
    ) &&
    request.status === "COLLECTED" &&
    request.paymentStatus === "UNPAID" &&
    hasRecordedCollection(request) &&
    request.pricing.totalActualWeight !== null &&
    request.pricing.finalFee !== null &&
    Number.isFinite(
      request.pricing.finalFee
    ) &&
    request.pricing.finalFee >= 0 &&
    request.items.every(
      (item) =>
        item.finalFee !== null &&
        Number.isFinite(item.finalFee) &&
        item.finalFee >= 0
    )
  );
}

// =====================================
// Paid Request Eligibility
// =====================================

function isPaidOperatorRequest(
  request: CollectionRequest,
  operatorId: string
): boolean {
  return (
    isAssignedOperator(
      request,
      operatorId
    ) &&
    request.status === "PAID" &&
    request.paymentStatus === "PAID" &&
    hasRecordedCollection(request)
  );
}

// =====================================
// Recycling Processing Eligibility
// =====================================

export function canProcessRecycling(
  request: CollectionRequest,
  operatorId: string
): boolean {
  return (
    isPaidOperatorRequest(
      request,
      operatorId
    ) &&
    request.processingStatus === "PENDING" &&
    request.items.every(
      (item) =>
        Boolean(item._id) &&
        item.recycling.status === "PENDING"
    ) &&
    new Set(
      request.items.map(
        (item) => item._id
      )
    ).size === request.items.length
  );
}

// =====================================
// Integer Weight Conversion
// =====================================

export function toRecyclingWeightUnits(
  weight: number
): number {
  if (!isValidActualWeight(weight)) {
    return Number.NaN;
  }

  return Math.round(
    weight *
      RECYCLING_LIMITS.weightScale
  );
}

// =====================================
// Exact Weight Balance
// =====================================

export function hasValidRecyclingBalance(
  actualWeight: number,
  recyclableWeight: number,
  nonRecyclableWeight: number
): boolean {
  const actual =
    toRecyclingWeightUnits(
      actualWeight
    );

  const recyclable =
    toRecyclingWeightUnits(
      recyclableWeight
    );

  const nonRecyclable =
    toRecyclingWeightUnits(
      nonRecyclableWeight
    );

  return (
    Number.isFinite(actual) &&
    Number.isFinite(recyclable) &&
    Number.isFinite(nonRecyclable) &&
    recyclable + nonRecyclable === actual
  );
}

// =====================================
// Collection Completion Eligibility
// =====================================

export function canCompleteRequest(
  request: CollectionRequest,
  operatorId: string
): boolean {
  return (
    isPaidOperatorRequest(
      request,
      operatorId
    ) &&
    request.processingStatus === "PROCESSED" &&
    request.completedAt === null &&
    new Set(
      request.items.map(
        (item) => item._id
      )
    ).size === request.items.length &&
    request.items.every((item) => {
      const recycling =
        item.recycling;

      return (
        Boolean(item._id) &&
        item.actualWeight !== null &&
        recycling.status === "PROCESSED" &&
        Boolean(recycling.processedAt) &&
        Number.isFinite(
          Date.parse(
            recycling.processedAt ?? ""
          )
        ) &&
        hasValidRecyclingBalance(
          item.actualWeight,
          recycling.recyclableWeight,
          recycling.nonRecyclableWeight
        ) &&
        (
          recycling.recyclableWeight > 0
            ? Boolean(
                recycling.recyclingCenterId &&
                recycling.recyclingCenterName.trim()
              )
            : recycling.recyclingCenterId === null &&
              recycling.recyclingCenterName === ""
        )
      );
    })
  );
}

// =====================================
// Recycling Form State
// =====================================

export interface RecyclingItemFormValue {
  itemId: string;

  recyclableWeight: string;

  nonRecyclableWeight: string;

  recyclingCenterId: string;

  notes: string;
}

export interface RecyclingFormValue {
  items: RecyclingItemFormValue[];
}

// =====================================
// Initial Recycling Form
// =====================================

export function createRecyclingForm(
  request: CollectionRequest
): RecyclingFormValue {
  return {
    items: request.items.map(
      (item) => ({
        itemId: item._id,

        recyclableWeight:
          item.actualWeight === 0
            ? "0"
            : "",

        nonRecyclableWeight:
          item.actualWeight === 0
            ? "0"
            : "",

        recyclingCenterId: "",

        notes: "",
      })
    ),
  };
}

// =====================================
// Recycling API Payload
// =====================================

export function createRecyclingPayload(
  form: RecyclingFormValue
): ProcessRecyclingInput {
  return {
    items: form.items.map((item) => {
      const recyclableWeight =
        parseActualWeight(
          item.recyclableWeight
        );

      return {
        itemId: item.itemId,

        recyclableWeight,

        nonRecyclableWeight:
          parseActualWeight(
            item.nonRecyclableWeight
          ),

        recyclingCenterId:
          recyclableWeight === 0
            ? null
            : item.recyclingCenterId || null,

        notes: item.notes.trim(),
      };
    }),
  };
}

// =====================================
// Individual Recycling Summary
// =====================================

export function calculateRecyclingBalance(
  actualWeight: number | null,
  item: RecyclingItemFormValue
) {
  const recyclable =
    parseActualWeight(
      item.recyclableWeight
    );

  const nonRecyclable =
    parseActualWeight(
      item.nonRecyclableWeight
    );

  const valid =
    actualWeight !== null &&
    isValidActualWeight(actualWeight) &&
    isValidActualWeight(recyclable) &&
    isValidActualWeight(nonRecyclable);

  if (!valid || actualWeight === null) {
    return {
      valid: false,

      balanced: false,

      totalWeight: 0,

      remainingWeight: null,
    };
  }

  const actualUnits =
    toRecyclingWeightUnits(
      actualWeight
    );

  const processedUnits =
    toRecyclingWeightUnits(
      recyclable
    ) +
    toRecyclingWeightUnits(
      nonRecyclable
    );

  return {
    valid: true,

    balanced:
      actualUnits === processedUnits,

    totalWeight:
      processedUnits / 100,

    remainingWeight:
      (actualUnits - processedUnits) / 100,
  };
}