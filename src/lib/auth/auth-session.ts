
"use client";

import {
  authClient,
} from "@/lib/auth/auth-client";

import {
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

import type {
  CurrentUser,
  CurrentUserResponse,
} from "@/types/auth";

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
  clearAccessToken();

  setAccessTokenProvider(null);
}

// =====================================
// Retrieve Current Application User
// =====================================

export async function getCurrentUser(
  signal?: AbortSignal
): Promise<CurrentUser> {
  initializeApiAuthentication();

  const response =
    await apiRequest<CurrentUserResponse>(
      API_ENDPOINTS.auth.me,

      {
        auth: "required",

        signal,
      }
    );

  return response.data;
}

// =====================================
// Restore Authentication Session
// =====================================

export async function restoreAuthSession():
  Promise<CurrentUser | null> {
  initializeApiAuthentication();

  const {
    data,
    error,
  } = await authClient.getSession();

  if (error) {
    clearAccessToken();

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

  if (!data?.session || !data.user) {
    clearAccessToken();

    return null;
  }

  const token =
    await getAccessToken();

  if (!token) {
    clearAccessToken();

    return null;
  }

  const user =
    await getCurrentUser();

  if (
    user.userId !== data.user.id
  ) {
    clearAccessToken();

    throw new ApiError({
      kind: "AUTHENTICATION",

      message:
        "The authentication session does not match the current user.",
    });
  }

  return user;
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
