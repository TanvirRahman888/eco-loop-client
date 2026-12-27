
import { z } from "zod";

// =====================================
// Recycling Center Validation Limits
// =====================================

export const RECYCLING_CENTER_LIMITS =
  Object.freeze({
    nameMinLength: 2,

    nameMaxLength: 150,

    addressMaxLength: 500,

    cityMinLength: 2,

    cityMaxLength: 100,

    phoneMaxLength: 30,

    emailMaxLength: 254,

    descriptionMaxLength: 1000,

    categoryPageSize: 10,

    categorySearchMaxLength: 100,
  });

// =====================================
// Waste Category Identifier
// =====================================

export const recyclingCategoryIdSchema = z
  .string()
  .regex(
    /^[a-fA-F0-9]{24}$/,
    "Invalid waste category identifier."
  )
  .transform((value) =>
    value.toLowerCase()
  );

// =====================================
// Accepted Categories
// =====================================

export const acceptedCategoriesSchema = z
  .array(recyclingCategoryIdSchema)
  .refine(
    (categories) =>
      new Set(categories).size ===
      categories.length,

    "Accepted categories cannot contain duplicate IDs."
  );

// =====================================
// Recycling Center Fields
// =====================================

const recyclingCenterFields = z.object({
  name: z
    .string()
    .trim()
    .min(
      RECYCLING_CENTER_LIMITS.nameMinLength,
      "Center name must contain at least 2 characters."
    )
    .max(
      RECYCLING_CENTER_LIMITS.nameMaxLength,
      "Center name cannot exceed 150 characters."
    ),

  address: z
    .string()
    .trim()
    .min(
      1,
      "Address is required."
    )
    .max(
      RECYCLING_CENTER_LIMITS.addressMaxLength,
      "Address cannot exceed 500 characters."
    ),

  city: z
    .string()
    .trim()
    .min(
      RECYCLING_CENTER_LIMITS.cityMinLength,
      "City or district must contain at least 2 characters."
    )
    .max(
      RECYCLING_CENTER_LIMITS.cityMaxLength,
      "City or district cannot exceed 100 characters."
    ),

  phone: z
    .string()
    .trim()
    .max(
      RECYCLING_CENTER_LIMITS.phoneMaxLength,
      "Phone number cannot exceed 30 characters."
    )
    .refine(
      (value) =>
        value === "" ||
        (
          /^\+?[0-9\s().-]+$/.test(value) &&
          /\d/.test(value)
        ),

      "Enter a valid phone number."
    ),

  email: z
    .string()
    .trim()
    .toLowerCase()
    .max(
      RECYCLING_CENTER_LIMITS.emailMaxLength,
      "Email cannot exceed 254 characters."
    )
    .refine(
      (value) =>
        value === "" ||
        z.email().safeParse(value).success,

      "Enter a valid email address."
    ),

  description: z
    .string()
    .trim()
    .max(
      RECYCLING_CENTER_LIMITS.descriptionMaxLength,
      "Description cannot exceed 1000 characters."
    ),

  acceptedCategories:
    acceptedCategoriesSchema,

  isActive: z.boolean(),
});

// =====================================
// Recycling Center Creation
// =====================================

export const createRecyclingCenterSchema =
  recyclingCenterFields
    .extend({
      phone:
        recyclingCenterFields.shape.phone
          .default(""),

      email:
        recyclingCenterFields.shape.email
          .default(""),

      description:
        recyclingCenterFields.shape.description
          .default(""),

      acceptedCategories:
        acceptedCategoriesSchema.default([]),

      isActive:
        z.boolean().default(true),
    })
    .strict();

// =====================================
// Recycling Center Update
// =====================================

export const updateRecyclingCenterSchema =
  recyclingCenterFields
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
// Recycling Center Form
// =====================================

export const recyclingCenterFormSchema =
  recyclingCenterFields.strict();

// =====================================
// Validation Types
// =====================================

export type RecyclingCenterFormValues =
  z.input<
    typeof recyclingCenterFormSchema
  >;

export type ValidatedRecyclingCenterForm =
  z.output<
    typeof recyclingCenterFormSchema
  >;

export type ValidatedCreateRecyclingCenter =
  z.infer<
    typeof createRecyclingCenterSchema
  >;

export type ValidatedUpdateRecyclingCenter =
  z.infer<
    typeof updateRecyclingCenterSchema
  >;
