
// =====================================
// Imports
// =====================================

import type {
  AccountStatus,
  UserRole,
} from "@/types/status";

import type {
  ApiSuccess,
} from "@/types/api";

// =====================================
// Current Authenticated User
// =====================================

export interface CurrentUser {
  userId: string;

  name: string;

  email: string;

  image?: string | null;

  phone?: string | null;

  role: UserRole;

  accountStatus: AccountStatus;
}

// =====================================
// Current User Response
// =====================================

export type CurrentUserResponse =
  ApiSuccess<CurrentUser>;

// =====================================
// Login Input
// =====================================

export interface LoginInput {
  email: string;

  password: string;

  rememberMe?: boolean;
}

// =====================================
// Customer Registration Input
// =====================================

export interface RegisterInput {
  name: string;

  email: string;

  password: string;

  phoneNumber?: string;
}

// =====================================
// Google Authentication Input
// =====================================

export interface GoogleSignInInput {
  callbackURL?: string;

  errorCallbackURL?: string;
}

// =====================================
// Access Token Response
// =====================================

export interface AccessTokenResponse {
  token: string;
}

// =====================================
// Authentication Status
// =====================================

export type AuthStatus =
  | "loading"
  | "authenticated"
  | "unauthenticated"
  | "error";

// =====================================
// Authentication State
// =====================================

export interface AuthState {
  status: AuthStatus;

  user: CurrentUser | null;

  error: string | null;
}
