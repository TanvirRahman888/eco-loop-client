
"use client";

import {
  createAuthClient,
} from "better-auth/react";

import {
  jwtClient,
  inferAdditionalFields,
} from "better-auth/client/plugins";

import { ENV } from "@/config/env";

// =====================================
// Better Auth Client
// =====================================

export const authClient = createAuthClient({
  baseURL: ENV.apiOrigin,

  basePath: "/api/auth",

  fetchOptions: {
    credentials: "include",
  },

  plugins: [
    jwtClient(),

    inferAdditionalFields({
      user: {
        role: {
          type: "string",
          required: false,
          input: false,
        },

        accountStatus: {
          type: "string",
          required: false,
          input: false,
        },

        phoneNumber: {
          type: "string",
          required: false,
          input: true,
        },
      },
    }),
  ],
});

// =====================================
// Better Auth Client Methods
// =====================================

export const {
  signIn,
  signUp,
  signOut,
  useSession,
  getSession,
} = authClient;

// =====================================
// Better Auth Session Types
// =====================================

export type AuthSession =
  typeof authClient.$Infer.Session;

export type AuthSessionUser =
  AuthSession["user"];
