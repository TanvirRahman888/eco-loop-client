import { z } from "zod";

import { passwordSchema } from "@/lib/validations/auth.validation";

// =====================================
// Personal Name Validation
// =====================================

export const profileNameSchema = z
  .string()
  .trim()
  .min(2, "Name must contain at least 2 characters.")
  .max(100, "Name cannot exceed 100 characters.");

// =====================================
// Profile Name Update
// =====================================

export const updateProfileNameSchema = z
  .object({
    name: profileNameSchema,
  })
  .strict();

// =====================================
// Profile Phone Validation
// =====================================

export const profilePhoneSchema = z
  .string()
  .trim()
  .max(14, "Phone number is too long.")
  .refine(
    (value) => value === "" || /^(?:\+880|880|0)1[3-9]\d{8}$/.test(value),
    {
      message: "Enter a valid Bangladesh mobile number.",
    },
  );

// =====================================
// Profile Image URL Validation
// =====================================

export const profileImageSchema = z
  .string()
  .trim()
  .max(2048, "Image URL is too long.")
  .refine(
    (value) => {
      if (!value) {
        return true;
      }

      try {
        const url = new URL(value);

        return (
          url.protocol === "https:" &&
          Boolean(url.hostname) &&
          !url.username &&
          !url.password
        );
      } catch {
        return false;
      }
    },
    {
      message: "Enter a valid HTTPS image URL.",
    },
  );

// =====================================
// Personal Profile Update
// =====================================

export const updateProfileSchema = z
  .object({
    name: profileNameSchema,

    phone: profilePhoneSchema,

    image: profileImageSchema,
  })
  .strict();

// =====================================
// Personal Profile Input Type
// =====================================

export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;

// =====================================
// Password Change Validation
// =====================================

export const changePasswordSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, "Current password is required.")
      .max(128, "Password is too long."),

    newPassword: passwordSchema,

    confirmPassword: z
      .string()
      .min(1, "Confirm your new password.")
      .max(128, "Password is too long."),

    revokeOtherSessions: z.boolean(),
  })
  .strict()
  .superRefine((data, context) => {
    if (data.newPassword !== data.confirmPassword) {
      context.addIssue({
        code: "custom",

        path: ["confirmPassword"],

        message: "Passwords do not match.",
      });
    }

    if (data.currentPassword === data.newPassword) {
      context.addIssue({
        code: "custom",

        path: ["newPassword"],

        message: "Your new password must differ from your current password.",
      });
    }
  });

// =====================================
// Profile Validation Types
// =====================================

export type UpdateProfileNameInput = z.infer<typeof updateProfileNameSchema>;

export type ChangePasswordFormValues = z.infer<typeof changePasswordSchema>;
