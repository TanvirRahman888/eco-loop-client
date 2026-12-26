
"use client";

import {
  authClient,
} from "@/lib/auth/auth-client";

import {
  ApiError,
  isApiError,
} from "@/lib/api/errors";

// =====================================
// Token Configuration
// =====================================

const TOKEN_REFRESH_BUFFER_MS =
  60_000;

// =====================================
// Cached Access Token
// =====================================

interface CachedAccessToken {
  token: string;

  expiresAt: number;
}

let cachedToken:
  | CachedAccessToken
  | null = null;

// =====================================
// Concurrent Token Request
// =====================================

let pendingTokenRequest:
  | Promise<string | null>
  | null = null;

// =====================================
// Authentication Generation
// =====================================

let tokenGeneration = 0;

// =====================================
// JWT Payload
// =====================================

interface JwtPayload {
  exp?: number;
}

// =====================================
// Decode JWT Expiration
// =====================================

function getTokenExpiration(
  token: string
): number {
  try {
    const parts = token.split(".");

    if (parts.length !== 3) {
      throw new Error(
        "Invalid JWT format."
      );
    }

    const encodedPayload = parts[1]
      .replace(/-/g, "+")
      .replace(/_/g, "/");

    const paddedPayload =
      encodedPayload.padEnd(
        Math.ceil(
          encodedPayload.length / 4
        ) * 4,

        "="
      );

    const decodedPayload =
      atob(paddedPayload);

    const payload = JSON.parse(
      decodedPayload
    ) as JwtPayload;

    if (
      typeof payload.exp !== "number" ||
      !Number.isFinite(payload.exp) ||
      payload.exp <= 0
    ) {
      throw new Error(
        "Invalid JWT expiration."
      );
    }

    return payload.exp * 1000;
  } catch {
    throw new ApiError({
      kind: "AUTHENTICATION",

      message:
        "The authentication server returned an invalid access token.",
    });
  }
}

// =====================================
// Cached Token Validation
// =====================================

function hasValidCachedToken(): boolean {
  if (!cachedToken) {
    return false;
  }

  return (
    cachedToken.expiresAt -
      TOKEN_REFRESH_BUFFER_MS >
    Date.now()
  );
}

// =====================================
// Clear Access Token
// =====================================

export function clearAccessToken(): void {
  tokenGeneration++;

  cachedToken = null;

  pendingTokenRequest = null;
}

// =====================================
// Request New Access Token
// =====================================

async function requestAccessToken(
  generation: number
): Promise<string | null> {
  try {
    const {
      data,
      error,
    } = await authClient.token();

    // Prevent stale requests from restoring
    // authentication after session changes.

    if (generation !== tokenGeneration) {
      return null;
    }

    if (error) {
      if (error.status === 401) {
        cachedToken = null;

        return null;
      }

      throw new ApiError({
        kind: "AUTHENTICATION",

        status: error.status,

        message:
          "Unable to obtain an access token.",
      });
    }

    if (
      !data ||
      typeof data.token !== "string" ||
      !data.token
    ) {
      throw new ApiError({
        kind: "INVALID_RESPONSE",

        message:
          "The authentication server did not return an access token.",
      });
    }

    const expiresAt =
      getTokenExpiration(data.token);

    if (expiresAt <= Date.now()) {
      throw new ApiError({
        kind: "AUTHENTICATION",

        message:
          "The authentication server returned an expired access token.",
      });
    }

    cachedToken = {
      token: data.token,

      expiresAt,
    };

    return cachedToken.token;
  } catch (error: unknown) {
    if (generation !== tokenGeneration) {
      return null;
    }

    cachedToken = null;

    if (isApiError(error)) {
      throw error;
    }

    throw new ApiError({
      kind: "NETWORK",

      message:
        "Unable to connect to the authentication server.",
    });
  }
}

// =====================================
// Get Access Token
// =====================================

export async function getAccessToken(
  forceRefresh = false
): Promise<string | null> {
  if (pendingTokenRequest) {
    return pendingTokenRequest;
  }

  if (
    !forceRefresh &&
    hasValidCachedToken()
  ) {
    return cachedToken!.token;
  }

  const generation =
    tokenGeneration;

  const request =
    requestAccessToken(generation);

  pendingTokenRequest = request;

  try {
    return await request;
  } finally {
    if (
      pendingTokenRequest === request
    ) {
      pendingTokenRequest = null;
    }
  }
}

// =====================================
// Force Token Refresh
// =====================================

export function refreshAccessToken():
  Promise<string | null> {
  return getAccessToken(true);
}

// =====================================
// Token Expiration
// =====================================

export function getAccessTokenExpiration():
  number | null {
  return cachedToken?.expiresAt ?? null;
}

// =====================================
// Valid Access Token Check
// =====================================

export function hasAccessToken():
  boolean {
  return hasValidCachedToken();
}
