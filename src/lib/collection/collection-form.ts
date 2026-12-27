import type {
  PickupTimeSlot,
} from "@/types/collection-request";

import {
  getAvailablePickupSlots,
  getPickupDateRange,
  addCalendarDays,
} from "@/lib/collection/collection-date";

// =====================================
// Waste Item Form State
// =====================================

export interface WasteItemFormValue {
  key: string;

  categoryId: string;

  estimatedWeight: string;

  description: string;

  wasteImage: string;
}

// =====================================
// Pickup Form State
// =====================================

export interface PickupFormValue {
  areaId: string;

  address: string;

  preferredDate: string;

  preferredTimeSlot:
    | PickupTimeSlot
    | "";

  instructions: string;
}

// =====================================
// Complete Form State
// =====================================

export interface CollectionFormValue {
  contactPhone: string;

  items: WasteItemFormValue[];

  pickup: PickupFormValue;
}

// =====================================
// Form Error Map
// =====================================

export type CollectionFormErrors =
  Record<string, string>;

// =====================================
// Empty Waste Item
// =====================================

export function createEmptyWasteItem(
  key: string
): WasteItemFormValue {
  return {
    key,

    categoryId: "",

    estimatedWeight: "",

    description: "",

    wasteImage: "",
  };
}

// =====================================
// Initial Form State
// =====================================

export function createInitialCollectionForm():
  CollectionFormValue {
  const range =
    getPickupDateRange();

  const todaySlots =
    getAvailablePickupSlots(range.min);

  const preferredDate =
    todaySlots.length > 0
      ? range.min
      : addCalendarDays(range.min, 1);

  return {
    contactPhone: "",

    items: [
      createEmptyWasteItem("initial-item"),
    ],

    pickup: {
      areaId: "",

      address: "",

      preferredDate,

      preferredTimeSlot: "",

      instructions: "",
    },
  };
}

// =====================================
// Convert Form Into API Payload
// =====================================

export function createCollectionPayload(
  form: CollectionFormValue
) {
  return {
    contactPhone:
      form.contactPhone,

    items: form.items.map(
      (item) => ({
        categoryId:
          item.categoryId,

        estimatedWeight:
          item.estimatedWeight.trim() ===
          ""
            ? Number.NaN
            : Number(
                item.estimatedWeight
              ),

        description:
          item.description,

        wasteImage:
          item.wasteImage,
      })
    ),

    pickup: {
      ...form.pickup,
    },
  };
}

// =====================================
// Validation Issue Mapping
// =====================================

export function mapCollectionIssues(
  issues: readonly {
    path: readonly PropertyKey[];

    message: string;
  }[]
): CollectionFormErrors {
  const errors: CollectionFormErrors = {};

  for (const issue of issues) {
    const path =
      issue.path.map(String).join(".") ||
      "form";

    if (!errors[path]) {
      errors[path] =
        issue.message;
    }
  }

  return errors;
}