
import { z } from "zod";

// =====================================
// Email Validation
// =====================================

const emailSchema = z
  .string()
  .trim()
  .min(1, "Email address is required.")
  .max(254, "Email address is too long.")
  .email("Enter a valid email address.");

// =====================================
// Password Requirements
// =====================================

export const PASSWORD_REQUIREMENTS = [
  {
    id: "length",
    label: "At least 8 characters",
    validate: (password: string) =>
      password.length >= 8,
  },
  {
    id: "uppercase",
    label: "At least one uppercase letter",
    validate: (password: string) =>
      /[A-Z]/.test(password),
  },
  {
    id: "lowercase",
    label: "At least one lowercase letter",
    validate: (password: string) =>
      /[a-z]/.test(password),
  },
  {
    id: "number",
    label: "At least one number",
    validate: (password: string) =>
      /[0-9]/.test(password),
  },
  {
    id: "special",
    label: "At least one special character",
    validate: (password: string) =>
      /[^A-Za-z0-9\s]/.test(password),
  },
] as const;

// =====================================
// Password Requirement Evaluation
// =====================================

export function getPasswordRequirements(
  password: string
) {
  return PASSWORD_REQUIREMENTS.map(
    (requirement) => ({
      id: requirement.id,

      label: requirement.label,

      valid: requirement.validate(password),
    })
  );
}

// =====================================
// Registration Password Schema
// =====================================

export const passwordSchema = z
  .string()
  .max(128, "Password is too long.")
  .superRefine((password, context) => {
    for (const requirement of PASSWORD_REQUIREMENTS) {
      if (!requirement.validate(password)) {
        context.addIssue({
          code: "custom",

          message: requirement.label,
        });
      }
    }
  });

// =====================================
// Login Validation
// =====================================

export const loginSchema = z.object({
  email: emailSchema,

  password: z
    .string()
    .min(1, "Password is required.")
    .max(128, "Password is too long."),

  rememberMe: z.boolean(),
});

// =====================================
// Registration Validation
// =====================================

export const registerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must contain at least 2 characters.")
      .max(100, "Name is too long."),

    email: emailSchema,

    password: passwordSchema,

    confirmPassword: z
      .string()
      .min(1, "Please confirm your password.")
      .max(128, "Password is too long."),
  })
  .refine(
    (data) =>
      data.password === data.confirmPassword,
    {
      path: ["confirmPassword"],

      message: "Passwords do not match.",
    }
  );

// =====================================
// Form Value Types
// =====================================

export type LoginFormValues =
  z.infer<typeof loginSchema>;

export type RegisterFormValues =
  z.infer<typeof registerSchema>;
