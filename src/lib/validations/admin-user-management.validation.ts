
import { z } from "zod";

import {
  PASSWORD_REQUIREMENTS,
  passwordSchema,
} from "@/lib/validations/auth.validation";

import {
  profileNameSchema,
} from "@/lib/validations/profile.validation";

// =====================================
// Operator Password Policy
// =====================================

export const OPERATOR_PASSWORD_MIN_LENGTH = 16;

export const OPERATOR_PASSWORD_MAX_LENGTH = 128;

// =====================================
// Operator Password Requirements
// =====================================

export const OPERATOR_PASSWORD_REQUIREMENTS = [
  {
    id: "minimum-length",

    label: "At least 16 characters",

    validate: (password: string) =>
      password.length >=
      OPERATOR_PASSWORD_MIN_LENGTH,
  },

  {
    id: "maximum-length",

    label: "No more than 128 characters",

    validate: (password: string) =>
      password.length <=
      OPERATOR_PASSWORD_MAX_LENGTH,
  },

  ...PASSWORD_REQUIREMENTS.filter(
    (requirement) =>
      requirement.id !== "length"
  ),
] as const;

// =====================================
// Evaluate Operator Password
// =====================================

export function getOperatorPasswordRequirements(
  password: string
) {
  return OPERATOR_PASSWORD_REQUIREMENTS.map(
    (requirement) => ({
      id: requirement.id,

      label: requirement.label,

      valid: requirement.validate(password),
    })
  );
}

// =====================================
// Managed User Identifier
// =====================================

export const managedUserIdSchema = z
  .string()
  .min(1, "User identifier is required.")
  .max(128, "Invalid user identifier.")
  .regex(
    /^[A-Za-z0-9_-]+$/,
    "Invalid user identifier."
  );

// =====================================
// Operator Email Validation
// =====================================

const operatorEmailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .min(1, "Email address is required.")
  .max(254, "Email address is too long.")
  .pipe(
    z.email("Enter a valid email address.")
  );

// =====================================
// Operator Password Validation
// =====================================

export const operatorPasswordSchema =
  passwordSchema.refine(
    (password) =>
      password.length >=
      OPERATOR_PASSWORD_MIN_LENGTH,

    "Operator passwords must contain at least 16 characters."
  );

// =====================================
// Operator Creation API Payload
// =====================================

export const createOperatorSchema = z
  .object({
    name: profileNameSchema,

    email: operatorEmailSchema,

    password: operatorPasswordSchema,
  })
  .strict();

// =====================================
// Operator Creation Form
// =====================================

export const createOperatorFormSchema = z
  .object({
    name: profileNameSchema,

    email: operatorEmailSchema,

    password: operatorPasswordSchema,

    confirmPassword: z
      .string()
      .min(
        1,
        "Please confirm the password."
      )
      .max(
        OPERATOR_PASSWORD_MAX_LENGTH,
        "Password is too long."
      ),
  })
  .strict()
  .superRefine((data, context) => {
    if (
      data.password !==
      data.confirmPassword
    ) {
      context.addIssue({
        code: "custom",

        path: ["confirmPassword"],

        message: "Passwords do not match.",
      });
    }
  });

// =====================================
// Account Status Validation
// =====================================

export const updateAccountStatusSchema = z
  .object({
    accountStatus: z.enum([
      "ACTIVE",
      "INACTIVE",
    ]),
  })
  .strict();

// =====================================
// Validation Types
// =====================================

export type CreateOperatorFormValues =
  z.infer<
    typeof createOperatorFormSchema
  >;

export type ValidatedCreateOperatorInput =
  z.infer<
    typeof createOperatorSchema
  >;

export type ValidatedAccountStatusInput =
  z.infer<
    typeof updateAccountStatusSchema
  >;
