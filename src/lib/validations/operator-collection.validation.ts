
import { z } from "zod";

import {
  COLLECTION_LIMITS,
} from "@/lib/collection/collection-constants";

import {
  getPickupDateError,
  isValidCalendarDate,
} from "@/lib/collection/collection-date";

import {
  OPERATOR_COLLECTION_LIMITS,
  isValidActualWeight,
} from "@/lib/collection/operator-collection";

import {
  collectionImageUrlSchema,
} from "@/lib/validations/collection-request.validation";

import type {
  CollectionRequest,
} from "@/types/collection-request";

// =====================================
// MongoDB ObjectId Validation
// =====================================

const objectIdSchema = z
  .string()
  .regex(
    /^[a-fA-F0-9]{24}$/,
    "Invalid waste category identifier."
  )
  .transform(
    (value) => value.toLowerCase()
  );

// =====================================
// Schedule Collection Request
// =====================================

export const scheduleCollectionRequestSchema =
  z
    .object({
      confirmedDate: z
        .string()
        .trim()
        .refine(
          isValidCalendarDate,
          "Select a valid pickup date."
        ),

      confirmedTimeSlot: z.enum([
        "08:00-10:00",
        "10:00-12:00",
        "12:00-14:00",
        "14:00-16:00",
        "16:00-18:00",
      ]),
    })
    .strict()
    .superRefine((data, context) => {
      const error =
        getPickupDateError(
          data.confirmedDate,
          data.confirmedTimeSlot
        );

      if (error) {
        context.addIssue({
          code: "custom",

          path: ["confirmedDate"],

          message: error,
        });
      }
    });

// =====================================
// Actual Waste Weight
// =====================================

export const actualWeightSchema = z
  .number()
  .finite()
  .min(
    OPERATOR_COLLECTION_LIMITS.minActualWeight,
    "Actual weight cannot be negative."
  )
  .max(
    OPERATOR_COLLECTION_LIMITS.maxActualWeight,
    "Actual weight cannot exceed 10,000 kg."
  )
  .refine(
    isValidActualWeight,
    "Use a valid weight with no more than two decimal places."
  );

// =====================================
// Actual Waste Item
// =====================================

const actualWasteItemSchema = z
  .object({
    categoryId: objectIdSchema,

    actualWeight: actualWeightSchema,
  })
  .strict();

// =====================================
// Collect Waste Validation
// =====================================

export const collectWasteSchema = z
  .object({
    items: z
      .array(actualWasteItemSchema)
      .min(
        COLLECTION_LIMITS.minItems,
        "Provide actual waste collection information."
      )
      .max(
        COLLECTION_LIMITS.maxItems,
        "Cannot submit more than 50 waste categories."
      )
      .refine(
        (items) =>
          new Set(
            items.map(
              (item) => item.categoryId
            )
          ).size === items.length,
        "Duplicate waste categories are not allowed."
      ),

    proofImage:
      collectionImageUrlSchema,

    notes: z
      .string()
      .trim()
      .max(
        OPERATOR_COLLECTION_LIMITS.maxCollectionNotesLength,
        "Collection notes cannot exceed 2000 characters."
      ),
  })
  .strict();

// =====================================
// Validate Exact Request Categories
// =====================================

export function createCollectWasteSchema(
  request: CollectionRequest
) {
  const expectedCategories = new Set(
    request.items.map(
      (item) =>
        item.categoryId.toLowerCase()
    )
  );

  return collectWasteSchema.superRefine(
    (data, context) => {
      const submittedCategories =
        new Set(
          data.items.map(
            (item) => item.categoryId
          )
        );

      if (
        data.items.length !==
          request.items.length ||
        submittedCategories.size !==
          expectedCategories.size
      ) {
        context.addIssue({
          code: "custom",

          path: ["items"],

          message:
            "Provide actual weight for every requested waste category.",
        });

        return;
      }

      for (
        const categoryId
        of expectedCategories
      ) {
        if (
          !submittedCategories.has(
            categoryId
          )
        ) {
          context.addIssue({
            code: "custom",

            path: ["items"],

            message:
              "Submitted waste categories must match the original request.",
          });

          return;
        }
      }
    }
  );
}

// =====================================
// Validated Operator Input Types
// =====================================

export type ValidatedScheduleInput =
  z.infer<
    typeof scheduleCollectionRequestSchema
  >;

export type ValidatedCollectionInput =
  z.infer<typeof collectWasteSchema>;
