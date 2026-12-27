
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
// Token Session Identity
// =====================================

export interface TokenSessionIdentity {
  userId: string;

  sessionId: string;
}

// =====================================
// Cached Access Token
// =====================================

interface CachedAccessToken {
  token: string;

  expiresAt: number;
}

// =====================================
// Authentication State
// =====================================

let cachedToken:
  | CachedAccessToken
  | null = null;

let pendingTokenRequest:
  | Promise<string | null>
  | null = null;

let sessionIdentity:
  | TokenSessionIdentity
  | null = null;

let tokenGeneration = 0;

// =====================================
// JWT Payload
// =====================================

interface JwtPayload {
  exp?: number;

  userId?: string;

  sessionId?: string;
}

// =====================================
// Decode JWT Payload
// =====================================

function decodeTokenPayload(
  token: string
): JwtPayload {
  try {
    const parts = token.split(".");

    if (parts.length !== 3) {
      throw new Error(
        "Invalid JWT format."
      );
    }

    const encodedPayload =
      parts[1]
        .replace(/-/g, "+")
        .replace(/_/g, "/");

    const paddedPayload =
      encodedPayload.padEnd(
        Math.ceil(
          encodedPayload.length / 4
        ) * 4,

        "="
      );

    const payload: unknown =
      JSON.parse(
        atob(paddedPayload)
      );

    if (
      typeof payload !== "object" ||
      payload === null ||
      Array.isArray(payload)
    ) {
      throw new Error(
        "Invalid JWT payload."
      );
    }

    return payload as JwtPayload;
  } catch {
    throw new ApiError({
      kind: "AUTHENTICATION",

      message:
        "The authentication server returned an invalid access token.",
    });
  }
}

// =====================================
// Clear Access Token
// =====================================

export function clearAccessToken(): void {
  tokenGeneration++;

  cachedToken = null;

  pendingTokenRequest = null;

  sessionIdentity = null;
}

// =====================================
// Bind Token Manager To Session
// =====================================

export function bindTokenSession(
  identity: TokenSessionIdentity
): void {
  if (
    !identity.userId ||
    !identity.sessionId
  ) {
    throw new ApiError({
      kind: "AUTHENTICATION",

      message:
        "A valid authentication session is required.",
    });
  }

  if (
    sessionIdentity?.userId ===
      identity.userId &&
    sessionIdentity?.sessionId ===
      identity.sessionId
  ) {
    return;
  }

  clearAccessToken();

  sessionIdentity = {
    ...identity,
  };
}

// =====================================
// Cached Token Validation
// =====================================

function hasValidCachedToken(): boolean {
  return Boolean(
    sessionIdentity &&
      cachedToken &&
      cachedToken.expiresAt -
        TOKEN_REFRESH_BUFFER_MS >
        Date.now()
  );
}

// =====================================
// Validate Token Identity
// =====================================

function validateToken(
  token: string,

  identity: TokenSessionIdentity
): number {
  const payload =
    decodeTokenPayload(token);

  if (
    payload.userId !== identity.userId ||
    payload.sessionId !== identity.sessionId
  ) {
    throw new ApiError({
      kind: "AUTHENTICATION",

      message:
        "The access token does not match the current session.",
    });
  }

  if (
    typeof payload.exp !== "number" ||
    !Number.isFinite(payload.exp) ||
    payload.exp * 1000 <= Date.now()
  ) {
    throw new ApiError({
      kind: "AUTHENTICATION",

      message:
        "The authentication server returned an expired or invalid access token.",
    });
  }

  return payload.exp * 1000;
}

// =====================================
// Request New Access Token
// =====================================

async function requestAccessToken(
  generation: number,

  identity: TokenSessionIdentity
): Promise<string | null> {
  try {
    const {
      data,
      error,
    } = await authClient.token();

    if (
      generation !== tokenGeneration
    ) {
      return null;
    }

    if (error) {
      cachedToken = null;

      if (error.status === 401) {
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
      validateToken(
        data.token,
        identity
      );

    cachedToken = {
      token: data.token,

      expiresAt,
    };

    return cachedToken.token;
  } catch (error: unknown) {
    if (
      generation !== tokenGeneration
    ) {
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
  if (!sessionIdentity) {
    return null;
  }

  if (pendingTokenRequest) {
    return pendingTokenRequest;
  }

  if (
    !forceRefresh &&
    hasValidCachedToken() &&
    cachedToken
  ) {
    return cachedToken.token;
  }

  const generation =
    tokenGeneration;

  const identity = {
    ...sessionIdentity,
  };

  const request =
    requestAccessToken(
      generation,
      identity
    );

  pendingTokenRequest = request;

  try {
    const token = await request;

    if (
      generation !== tokenGeneration
    ) {
      return null;
    }

    return token;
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
