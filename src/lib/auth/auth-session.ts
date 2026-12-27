
"use client";

import {
  authClient,
} from "@/lib/auth/auth-client";

import {
  bindTokenSession,
  clearAccessToken,
  getAccessToken,
} from "@/lib/auth/token-manager";

import {
  apiRequest,
  setAccessTokenProvider,
} from "@/lib/api/client";

import {
  ApiError,
} from "@/lib/api/errors";

import {
  API_ENDPOINTS,
} from "@/config/api-endpoints";

import {
  requireActiveCurrentUser,
} from "@/lib/auth/current-user";

import type {
  CurrentUser,
  CurrentUserResponse,
} from "@/types/auth";

// =====================================
// Authentication Session Generation
// =====================================

let sessionGeneration = 0;

// =====================================
// Initialize API Authentication
// =====================================

export function initializeApiAuthentication():
  void {
  setAccessTokenProvider(
    getAccessToken
  );
}

// =====================================
// Reset API Authentication
// =====================================

export function resetApiAuthentication():
  void {
  sessionGeneration++;

  clearAccessToken();

  setAccessTokenProvider(null);
}

// =====================================
// Retrieve Current Application User
// =====================================

export async function getCurrentUser(
  signal?: AbortSignal
): Promise<CurrentUser> {
  const response =
    await apiRequest<CurrentUserResponse>(
      API_ENDPOINTS.auth.me,

      {
        auth: "required",

        signal,
      }
    );

  return requireActiveCurrentUser(
    response.data
  );
}

// =====================================
// Restore Authentication Session
// =====================================

export async function restoreAuthSession():
  Promise<CurrentUser | null> {
  resetApiAuthentication();

  const generation =
    sessionGeneration;

  try {
    const {
      data,
      error,
    } = await authClient.getSession();

    if (
      generation !== sessionGeneration
    ) {
      return null;
    }

    if (error) {
      if (error.status === 401) {
        return null;
      }

      throw new ApiError({
        kind: "AUTHENTICATION",

        status: error.status,

        message:
          "Unable to restore the authentication session.",
      });
    }

    if (
      !data?.session ||
      !data.user
    ) {
      return null;
    }

    bindTokenSession({
      userId: data.user.id,

      sessionId: data.session.id,
    });

    initializeApiAuthentication();

    const token =
      await getAccessToken();

    if (
      generation !== sessionGeneration
    ) {
      return null;
    }

    if (!token) {
      resetApiAuthentication();

      return null;
    }

    const user =
      await getCurrentUser();

    if (
      generation !== sessionGeneration
    ) {
      return null;
    }

    if (
      user.userId !== data.user.id
    ) {
      throw new ApiError({
        kind: "AUTHENTICATION",

        message:
          "The authentication session does not match the current user.",
      });
    }

    return user;
  } catch (error: unknown) {
    if (
      generation !== sessionGeneration
    ) {
      return null;
    }

    resetApiAuthentication();

    throw error;
  }
}

// =====================================
// Secure Sign Out
// =====================================

export async function signOutSession():
  Promise<void> {
  resetApiAuthentication();

  try {
    const {
      error,
    } = await authClient.signOut();

    if (error) {
      throw new ApiError({
        kind: "AUTHENTICATION",

        status: error.status,

        message:
          "Unable to complete sign out.",
      });
    }
  } finally {
    resetApiAuthentication();
  }
}
