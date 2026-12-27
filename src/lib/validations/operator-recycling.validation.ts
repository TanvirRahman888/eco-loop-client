import { z } from "zod";

import {
  actualWeightSchema,
} from "@/lib/validations/operator-collection.validation";

import {
  RECYCLING_LIMITS,
  hasValidRecyclingBalance,
} from "@/lib/collection/operator-recycling";

import type {
  CollectionRequest,
} from "@/types/collection-request";

// =====================================
// MongoDB ObjectId Validation
// =====================================

const objectIdSchema = z
  .string()
  .trim()
  .regex(
    /^[a-fA-F0-9]{24}$/,
    "Invalid identifier."
  )
  .transform(
    (value) => value.toLowerCase()
  );

// =====================================
// Recycling Notes
// =====================================

const notesSchema = z
  .string()
  .trim()
  .max(
    RECYCLING_LIMITS.maxNotesLength,
    "Notes cannot exceed 1000 characters."
  )
  .default("");

// =====================================
// Individual Recycling Item
// =====================================

export const recyclingItemSchema =
  z
    .object({
      itemId: objectIdSchema,

      recyclableWeight:
        actualWeightSchema,

      nonRecyclableWeight:
        actualWeightSchema,

      recyclingCenterId:
        objectIdSchema
          .nullable()
          .optional(),

      notes: notesSchema,
    })
    .strict()
    .superRefine((item, context) => {
      if (
        item.recyclableWeight > 0 &&
        !item.recyclingCenterId
      ) {
        context.addIssue({
          code: "custom",

          path: ["recyclingCenterId"],

          message:
            "Select a recycling center for recyclable waste.",
        });
      }

      if (
        item.recyclableWeight === 0 &&
        item.recyclingCenterId
      ) {
        context.addIssue({
          code: "custom",

          path: ["recyclingCenterId"],

          message:
            "A recycling center must not be selected when recyclable weight is zero.",
        });
      }
    });

// =====================================
// Recycling Submission
// =====================================

export const processRecyclingSchema =
  z
    .object({
      items: z
        .array(recyclingItemSchema)
        .min(
          1,
          "Provide at least one waste item."
        )
        .max(
          RECYCLING_LIMITS.maxItems,
          "Cannot process more than 50 waste items."
        ),
    })
    .strict()
    .superRefine((payload, context) => {
      const itemIds =
        new Set<string>();

      payload.items.forEach(
        (item, index) => {
          if (
            itemIds.has(item.itemId)
          ) {
            context.addIssue({
              code: "custom",

              path: [
                "items",
                index,
                "itemId",
              ],

              message:
                "Duplicate waste item.",
            });
          }

          itemIds.add(
            item.itemId
          );
        }
      );
    });

// =====================================
// Request-Specific Recycling Validation
// =====================================

export function createProcessRecyclingSchema(
  request: CollectionRequest
) {
  const expectedItems = new Map(
    request.items.map(
      (item) => [
        item._id.toLowerCase(),
        item,
      ]
    )
  );

  return processRecyclingSchema.superRefine(
    (payload, context) => {
      if (
        payload.items.length !==
        request.items.length
      ) {
        context.addIssue({
          code: "custom",

          path: ["items"],

          message:
            "Provide recycling information for every waste item.",
        });
      }

      payload.items.forEach(
        (item, index) => {
          const originalItem =
            expectedItems.get(
              item.itemId
            );

          if (!originalItem) {
            context.addIssue({
              code: "custom",

              path: [
                "items",
                index,
                "itemId",
              ],

              message:
                "Waste item does not belong to this request.",
            });

            return;
          }

          if (
            originalItem.recycling.status !==
            "PENDING"
          ) {
            context.addIssue({
              code: "custom",

              path: [
                "items",
                index,
                "itemId",
              ],

              message:
                "This waste item has already been processed.",
            });
          }

          if (
            originalItem.actualWeight === null ||
            !hasValidRecyclingBalance(
              originalItem.actualWeight,
              item.recyclableWeight,
              item.nonRecyclableWeight
            )
          ) {
            context.addIssue({
              code: "custom",

              path: [
                "items",
                index,
                "balance",
              ],

              message:
                "Recyclable and non-recyclable weights must equal the actual collected weight.",
            });
          }
        }
      );
    }
  );
}

// =====================================
// Collection Completion
// =====================================

export const completeCollectionRequestSchema =
  z
    .object({
      notes: notesSchema,
    })
    .strict();

// =====================================
// Validated Input Types
// =====================================

export type ValidatedRecyclingInput =
  z.infer<
    typeof processRecyclingSchema
  >;

export type ValidatedCompletionInput =
  z.infer<
    typeof completeCollectionRequestSchema
  >;