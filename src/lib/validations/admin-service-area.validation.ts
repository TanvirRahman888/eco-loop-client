
import { z } from "zod";

// =====================================
// Service Area Validation Limits
// =====================================

export const SERVICE_AREA_LIMITS =
  Object.freeze({
    nameMinLength: 2,

    nameMaxLength: 100,

    cityMinLength: 2,

    cityMaxLength: 100,

    descriptionMaxLength: 1000,
  });

// =====================================
// Service Area Fields
// =====================================

const serviceAreaFields = z.object({
  name: z
    .string()
    .trim()
    .min(
      SERVICE_AREA_LIMITS.nameMinLength,
      "Area name must contain at least 2 characters."
    )
    .max(
      SERVICE_AREA_LIMITS.nameMaxLength,
      "Area name cannot exceed 100 characters."
    ),

  city: z
    .string()
    .trim()
    .min(
      SERVICE_AREA_LIMITS.cityMinLength,
      "City or district must contain at least 2 characters."
    )
    .max(
      SERVICE_AREA_LIMITS.cityMaxLength,
      "City or district cannot exceed 100 characters."
    ),

  description: z
    .string()
    .trim()
    .min(
      1,
      "Description is required."
    )
    .max(
      SERVICE_AREA_LIMITS.descriptionMaxLength,
      "Description cannot exceed 1000 characters."
    ),

  isActive: z.boolean(),
});

// =====================================
// Service Area Creation
// =====================================

export const createServiceAreaSchema =
  serviceAreaFields
    .extend({
      isActive:
        z.boolean().default(true),
    })
    .strict();

// =====================================
// Service Area Update
// =====================================

export const updateServiceAreaSchema =
  serviceAreaFields
    .partial()
    .strict()
    .refine(
      (data) =>
        Object.values(data).some(
          (value) => value !== undefined
        ),
      "At least one field must be provided."
    );

// =====================================
// Service Area Form
// =====================================

export const serviceAreaFormSchema =
  serviceAreaFields.strict();

// =====================================
// Validation Types
// =====================================

export type ServiceAreaFormValues =
  z.infer<
    typeof serviceAreaFormSchema
  >;

export type ValidatedCreateServiceArea =
  z.infer<
    typeof createServiceAreaSchema
  >;

export type ValidatedUpdateServiceArea =
  z.infer<
    typeof updateServiceAreaSchema
  >;
