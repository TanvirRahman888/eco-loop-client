import { z } from "zod";

import {
  passwordSchema,
} from "@/lib/validations/auth.validation";

// =====================================
// Personal Name Validation
// =====================================

export const profileNameSchema = z
  .string()
  .trim()
  .min(
    2,
    "Name must contain at least 2 characters."
  )
  .max(
    100,
    "Name cannot exceed 100 characters."
  );

// =====================================
// Profile Name Update
// =====================================

export const updateProfileNameSchema =
  z
    .object({
      name: profileNameSchema,
    })
    .strict();

// =====================================
// Password Change Validation
// =====================================

export const changePasswordSchema =
  z
    .object({
      currentPassword: z
        .string()
        .min(
          1,
          "Current password is required."
        )
        .max(
          128,
          "Password is too long."
        ),

      newPassword: passwordSchema,

      confirmPassword: z
        .string()
        .min(
          1,
          "Confirm your new password."
        )
        .max(
          128,
          "Password is too long."
        ),

      revokeOtherSessions: z.boolean(),
    })
    .strict()
    .superRefine((data, context) => {
      if (
        data.newPassword !==
        data.confirmPassword
      ) {
        context.addIssue({
          code: "custom",

          path: ["confirmPassword"],

          message: "Passwords do not match.",
        });
      }

      if (
        data.currentPassword ===
        data.newPassword
      ) {
        context.addIssue({
          code: "custom",

          path: ["newPassword"],

          message:
            "Your new password must differ from your current password.",
        });
      }
    });

// =====================================
// Profile Validation Types
// =====================================

export type UpdateProfileNameInput =
  z.infer<
    typeof updateProfileNameSchema
  >;

export type ChangePasswordFormValues =
  z.infer<
    typeof changePasswordSchema
  >;