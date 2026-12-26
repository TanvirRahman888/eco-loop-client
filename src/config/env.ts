
import { z } from "zod";

// =====================================
// Environment Mode
// =====================================

const isDevelopment =
  process.env.NODE_ENV === "development";

const isProduction =
  process.env.NODE_ENV === "production";

// =====================================
// Loopback Hostname Validation
// =====================================

function isLoopbackHostname(
  hostname: string
): boolean {
  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "[::1]"
  );
}

// =====================================
// Public Origin Schema
// =====================================

function createOriginSchema(
  variableName: string
) {
  return z
    .string()
    .trim()
    .min(1, `${variableName} is required`)
    .transform((value, context) => {
      let url: URL;

      try {
        url = new URL(value);
      } catch {
        context.addIssue({
          code: "custom",
          message:
            `${variableName} must be a valid URL`,
        });

        return z.NEVER;
      }

      if (
        url.protocol !== "http:" &&
        url.protocol !== "https:"
      ) {
        context.addIssue({
          code: "custom",
          message:
            `${variableName} must use HTTP or HTTPS`,
        });

        return z.NEVER;
      }

      if (url.username || url.password) {
        context.addIssue({
          code: "custom",
          message:
            `${variableName} must not contain credentials`,
        });

        return z.NEVER;
      }

      if (
        url.pathname !== "/" ||
        url.search ||
        url.hash
      ) {
        context.addIssue({
          code: "custom",
          message:
            `${variableName} must be an origin without a path, query, or fragment`,
        });

        return z.NEVER;
      }

      if (
        isProduction &&
        url.protocol !== "https:" &&
        !isLoopbackHostname(url.hostname)
      ) {
        context.addIssue({
          code: "custom",
          message:
            `${variableName} must use HTTPS in production`,
        });

        return z.NEVER;
      }

      return url.origin;
    });
}

// =====================================
// Environment Schema
// =====================================

const environmentSchema = z.object({
  NEXT_PUBLIC_APP_URL: createOriginSchema(
    "NEXT_PUBLIC_APP_URL"
  ),

  NEXT_PUBLIC_API_URL: createOriginSchema(
    "NEXT_PUBLIC_API_URL"
  ),
});

// =====================================
// Public Environment Variables
// =====================================

const environmentResult =
  environmentSchema.safeParse({
    NEXT_PUBLIC_APP_URL:
      process.env.NEXT_PUBLIC_APP_URL,

    NEXT_PUBLIC_API_URL:
      process.env.NEXT_PUBLIC_API_URL,
  });

// =====================================
// Environment Validation
// =====================================

if (!environmentResult.success) {
  const issues =
    environmentResult.error.issues
      .map((issue) => {
        const field = issue.path.join(".");

        return `${field}: ${issue.message}`;
      })
      .join("\n");

  throw new Error(
    `Invalid EcoLoop environment configuration:\n${issues}`
  );
}

// =====================================
// Validated Environment Variables
// =====================================

const validatedEnvironment =
  environmentResult.data;

// =====================================
// Centralized Environment Configuration
// =====================================

export const ENV = Object.freeze({
  appUrl:
    validatedEnvironment.NEXT_PUBLIC_APP_URL,

  apiOrigin:
    validatedEnvironment.NEXT_PUBLIC_API_URL,

  apiBaseUrl:
    `${validatedEnvironment.NEXT_PUBLIC_API_URL}/api`,

  authBaseUrl:
    `${validatedEnvironment.NEXT_PUBLIC_API_URL}/api/auth`,

  isDevelopment,

  isProduction,
});

// =====================================
// Environment Configuration Type
// =====================================

export type EnvironmentConfig = typeof ENV;
