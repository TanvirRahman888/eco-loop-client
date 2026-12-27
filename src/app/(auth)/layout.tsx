
import type { Metadata } from "next";

import type { ReactNode } from "react";

import {
  AuthShell,
} from "@/components/auth/auth-shell";

import {
  GuestGuard,
} from "@/components/auth/guest-guard";

// =====================================
// Authentication Metadata
// =====================================

export const metadata: Metadata = {
  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Authentication Layout
// =====================================

export default function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <AuthShell>
      <GuestGuard>
        {children}
      </GuestGuard>
    </AuthShell>
  );
}
