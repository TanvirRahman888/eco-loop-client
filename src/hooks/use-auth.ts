
"use client";

import { useContext } from "react";

import {
  AuthContext,
} from "@/providers/auth-provider";

// =====================================
// Authentication Hook
// =====================================

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used within AuthProvider."
    );
  }

  return context;
}
