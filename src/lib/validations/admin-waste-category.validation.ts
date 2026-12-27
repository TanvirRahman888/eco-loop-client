
import { z } from "zod";

// =====================================
// Waste Category Validation Limits
// =====================================

export const WASTE_CATEGORY_LIMITS = Object.freeze({
  nameMinLength: 2,

  nameMaxLength: 100,

  descriptionMaxLength: 2000,

  maxExamples: 30,

  exampleMaxLength: 200,
});

// =====================================
// Waste Category Name Validation
// =====================================

const categoryNameSchema = z
  .string()
  .trim()
  .min(
    WASTE_CATEGORY_LIMITS.nameMinLength,
    "Category name must contain at least 2 characters."
  )
  .max(
    WASTE_CATEGORY_LIMITS.nameMaxLength,
    "Category name cannot exceed 100 characters."
  )
  .refine(
    (name) =>
      /[\p{L}\p{N}\p{M}]/u.test(
        name.normalize("NFKC")
      ),
    "Category name must generate a valid slug."
  );

// =====================================
// Waste Category Description
// =====================================

const categoryDescriptionSchema = z
  .string()
  .trim()
  .min(
    1,
    "Category description is required."
  )
  .max(
    WASTE_CATEGORY_LIMITS.descriptionMaxLength,
    "Description cannot exceed 2000 characters."
  );

// =====================================
// Waste Category Image
// =====================================

export const categoryImageSchema = z
  .string()
  .trim()
  .url("Enter a valid image URL.")
  .refine(
    (value) => /^https?:\/\//i.test(value),
    "Image URL must use HTTP or HTTPS."
  );

// =====================================
// Waste Category Examples
// =====================================

const categoryExamplesSchema = z
  .array(
    z
      .string()
      .trim()
      .min(
        1,
        "Waste example cannot be empty."
      )
      .max(
        WASTE_CATEGORY_LIMITS.exampleMaxLength,
        "Each example cannot exceed 200 characters."
      )
  )
  .max(
    WASTE_CATEGORY_LIMITS.maxExamples,
    "A maximum of 30 examples is allowed."
  );

// =====================================
// Waste Category Price
// =====================================

const categoryPriceSchema = z
  .number()
  .finite(
    "Price must be a finite number."
  )
  .nonnegative(
    "Price per kg cannot be negative."
  );

// =====================================
// Shared Waste Category Fields
// =====================================

const categoryFields = z.object({
  name: categoryNameSchema,

  description: categoryDescriptionSchema,

  image: categoryImageSchema,

  imagePublicId: z
    .string()
    .trim()
    .min(
      1,
      "Image public ID cannot be empty."
    )
    .nullable(),

  examples: categoryExamplesSchema,

  pricePerKg: categoryPriceSchema,

  isActive: z.boolean(),
});

// =====================================
// Create Waste Category Schema
// =====================================

export const createWasteCategorySchema =
  categoryFields
    .extend({
      imagePublicId:
        categoryFields.shape.imagePublicId
          .default(null),

      examples:
        categoryExamplesSchema.default([]),

      isActive:
        z.boolean().default(true),
    })
    .strict();

// =====================================
// Update Waste Category Schema
// =====================================

export const updateWasteCategorySchema =
  categoryFields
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
// Parse Waste Example Text
// =====================================

export function parseWasteExamples(
  value: string
): string[] {
  return value
    .split(/\r?\n/)
    .map((example) => example.trim())
    .filter(Boolean);
}

// =====================================
// Waste Category Form Schema
// =====================================

export const wasteCategoryFormSchema = z
  .object({
    name: categoryNameSchema,

    description: categoryDescriptionSchema,

    image: categoryImageSchema,

    examples: z
      .string()
      .transform(parseWasteExamples)
      .pipe(categoryExamplesSchema),

    pricePerKg: z
      .string()
      .trim()
      .min(
        1,
        "Price per kg is required."
      )
      .regex(
        /^(?:\d+(?:\.\d*)?|\.\d+)$/,
        "Enter a valid nonnegative price."
      )
      .transform(Number)
      .pipe(categoryPriceSchema),

    isActive: z.boolean(),
  })
  .strict();

// =====================================
// Validation Types
// =====================================

export type WasteCategoryFormValues =
  z.input<
    typeof wasteCategoryFormSchema
  >;

export type ValidatedWasteCategoryForm =
  z.output<
    typeof wasteCategoryFormSchema
  >;

export type ValidatedCreateWasteCategory =
  z.infer<
    typeof createWasteCategorySchema
  >;

export type ValidatedUpdateWasteCategory =
  z.infer<
    typeof updateWasteCategorySchema
  >;
