
import { z } from "zod";

import { ApiError } from "@/lib/api/errors";

import type { CurrentUser } from "@/types/auth";

// =====================================
// Current User Runtime Schema
// =====================================


export const currentUserSchema = z.object({
  userId: z
    .string()
    .min(1)
    .max(128)
    .regex(/^[A-Za-z0-9_-]+$/),

  name: z
    .string()
    .min(1),

  email: z
    .string()
    .email(),

  image: z
    .string()
    .nullable()
    .optional(),

  phone: z
    .string()
    .nullable()
    .optional(),

  role: z.enum([
    "customer",
    "operator",
    "admin",
  ]),

  accountStatus: z.enum([
    "ACTIVE",
    "INACTIVE",
  ]),
});


// =====================================
// Validate Current User
// =====================================

export function parseCurrentUser(
  value: unknown
): CurrentUser {
  const result =
    currentUserSchema.safeParse(value);

  if (!result.success) {
    throw new ApiError({
      kind: "INVALID_RESPONSE",

      message:
        "The server returned an invalid application user.",
    });
  }

  return result.data;
}

// =====================================
// Validate Active Application User
// =====================================

export function requireActiveCurrentUser(
  value: unknown
): CurrentUser {
  const user = parseCurrentUser(value);

  if (user.accountStatus !== "ACTIVE") {
    throw new ApiError({
      kind: "AUTHENTICATION",

      status: 403,

      message:
        "This account is not active.",
    });
  }

  return user;
}
