import { z } from "zod";

import {
  BANGLADESH_PHONE_PATTERN,
  COLLECTION_LIMITS,
} from "@/lib/collection/collection-constants";

import {
  getPickupDateError,
  isValidCalendarDate,
} from "@/lib/collection/collection-date";

// =====================================
// MongoDB ObjectId
// =====================================

const objectIdSchema = z
  .string()
  .regex(
    /^[a-fA-F0-9]{24}$/,
    "Select a valid option."
  )
  .transform(
    (value) => value.toLowerCase()
  );

// =====================================
// Contact Phone
// =====================================

const contactPhoneSchema = z
  .string()
  .trim()
  .regex(
    BANGLADESH_PHONE_PATTERN,
    "Enter a valid Bangladesh mobile number."
  )
  .transform(
    (value) =>
      `+880${value.slice(-10)}`
  );

// =====================================
// Weight Precision
// =====================================

function hasValidWeightPrecision(
  value: number
): boolean {
  const scaled = value * 100;

  return (
    Math.abs(
      scaled - Math.round(scaled)
    ) < 1e-7
  );
}

// =====================================
// Estimated Weight
// =====================================

const estimatedWeightSchema = z
  .number()
  .finite()
  .min(
    COLLECTION_LIMITS.minEstimatedWeight,
    "Estimated weight must be at least 0.01 kg."
  )
  .max(
    COLLECTION_LIMITS.maxWeightPerItem,
    "Estimated weight cannot exceed 10,000 kg."
  )
  .refine(
    hasValidWeightPrecision,
    "Use no more than two decimal places."
  );

// =====================================
// Optional Image URL
// =====================================

export const collectionImageUrlSchema =
  z
    .string()
    .trim()
    .max(
      COLLECTION_LIMITS.maxImageUrlLength,
      "Image URL is too long."
    )
    .refine(
      (value) => {
        if (value === "") {
          return true;
        }

        try {
          const url = new URL(value);

          return (
            url.protocol === "https:" &&
            url.hostname.length > 0 &&
            url.username === "" &&
            url.password === ""
          );
        } catch {
          return false;
        }
      },
      "Enter a valid HTTPS image URL."
    );

// =====================================
// Waste Item
// =====================================

export const createWasteItemSchema = z
  .object({
    categoryId: objectIdSchema,

    estimatedWeight:
      estimatedWeightSchema,

    description: z
      .string()
      .trim()
      .max(
        COLLECTION_LIMITS.maxDescriptionLength,
        "Description cannot exceed 1000 characters."
      ),

    wasteImage:
      collectionImageUrlSchema,
  })
  .strict();

// =====================================
// Pickup Information
// =====================================

const pickupInformationSchema = z
  .object({
    address: z
      .string()
      .trim()
      .min(
        1,
        "Pickup address is required."
      )
      .max(
        COLLECTION_LIMITS.maxAddressLength,
        "Address cannot exceed 500 characters."
      ),

    areaId: objectIdSchema,

    preferredDate: z
      .string()
      .trim()
      .refine(
        isValidCalendarDate,
        "Select a valid pickup date."
      ),

    preferredTimeSlot: z.enum([
      "08:00-10:00",
      "10:00-12:00",
      "12:00-14:00",
      "14:00-16:00",
      "16:00-18:00",
    ]),

    instructions: z
      .string()
      .trim()
      .max(
        COLLECTION_LIMITS.maxInstructionsLength,
        "Instructions cannot exceed 1000 characters."
      ),
  })
  .strict()
  .superRefine((data, context) => {
    const error =
      getPickupDateError(
        data.preferredDate,
        data.preferredTimeSlot
      );

    if (error) {
      context.addIssue({
        code: "custom",

        path: ["preferredDate"],

        message: error,
      });
    }
  });

// =====================================
// Create Collection Request
// =====================================

export const createCollectionRequestSchema =
  z
    .object({
      contactPhone:
        contactPhoneSchema,

      items: z
        .array(createWasteItemSchema)
        .min(
          COLLECTION_LIMITS.minItems,
          "Select at least one waste category."
        )
        .max(
          COLLECTION_LIMITS.maxItems,
          "Cannot select more than 50 waste categories."
        )
        .refine(
          (items) =>
            new Set(
              items.map(
                (item) =>
                  item.categoryId
              )
            ).size === items.length,
          "Duplicate waste categories are not allowed."
        ),

      pickup:
        pickupInformationSchema,
    })
    .strict();

// =====================================
// Validated Request Type
// =====================================

export type ValidatedCollectionRequest =
  z.infer<
    typeof createCollectionRequestSchema
  >;

  // =====================================
// Cancel Collection Request Validation
// =====================================

export const cancelCollectionRequestSchema =
  z
    .object({
      reason: z
        .string()
        .trim()
        .min(
          1,
          "Cancellation reason is required."
        )
        .max(
          1000,
          "Cancellation reason cannot exceed 1000 characters."
        ),
    })
    .strict();

// =====================================
// Validated Cancellation Input
// =====================================

export type ValidatedCancellationInput =
  z.infer<
    typeof cancelCollectionRequestSchema
  >;