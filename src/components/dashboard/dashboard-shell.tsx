
"use client";

import type { ReactNode } from "react";

import {
  AuthGuard,
} from "@/components/auth/auth-guard";

import {
  DashboardSidebar,
} from "@/components/dashboard/dashboard-sidebar";

import {
  DashboardNavbar,
} from "@/components/dashboard/dashboard-navbar";

import { useAuth } from "@/hooks/use-auth";

import type { UserRole } from "@/types/status";

import {
  AIChatbot,
} from "@/components/dashboard/ai/ai-chatbot";

// =====================================
// Dashboard Shell Properties
// =====================================

interface DashboardShellProps {
  role: UserRole;

  children: ReactNode;
}

// =====================================
// Authenticated Dashboard Content
// =====================================

function DashboardContent({
  role,
  children,
}: DashboardShellProps) {
  const { scope } = useAuth();

  if (
    !scope ||
    scope.role !== role
  ) {
    return null;
  }

  return (
    <div className="flex min-h-svh bg-muted/25">
      {/* Desktop Sidebar */}

      <div
        className="
          sticky top-0 hidden h-svh
          w-64 shrink-0 border-r
          bg-background lg:block
          xl:w-72
        "
      >
        <DashboardSidebar role={role} />
      </div>

      {/* Main Workspace */}

      <div className="flex min-w-0 flex-1 flex-col">
        <DashboardNavbar scope={scope} />

        <main
          id="main-content"
          className="
            mx-auto w-full max-w-[1600px]
            flex-1 p-4 sm:p-6 lg:p-8
          "
        >
          {children}
        </main>

        {/* Dashboard Footer */}

        <footer
          className="
            border-t px-4 py-4
            text-center text-xs
            text-muted-foreground
            sm:px-6
          "
        >
          EcoLoop — Together for a cleaner tomorrow.
        </footer>
      </div>

      {role === "customer" && (
        <AIChatbot key={scope.userId} />
      )}
    </div>
  );
}

// =====================================
// Protected Dashboard Shell
// =====================================

export function DashboardShell({
  role,
  children,
}: DashboardShellProps) {
  return (
    <AuthGuard roles={[role]}>
      <DashboardContent role={role}>
        {children}
      </DashboardContent>
    </AuthGuard>
  );
}
