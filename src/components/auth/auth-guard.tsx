
"use client";

import {
  useEffect,
  type ReactNode,
} from "react";

import {
  usePathname,
  useRouter,
} from "next/navigation";

import {
  LoaderCircle,
  ShieldAlert,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { useAuth } from "@/hooks/use-auth";

import {
  ROUTES,
  getDashboardRoute,
} from "@/config/routes";

import type { UserRole } from "@/types/status";

// =====================================
// Guard Properties
// =====================================

interface AuthGuardProps {
  children: ReactNode;

  roles?: readonly UserRole[];
}

// =====================================
// Protected Route Guard
// =====================================

export function AuthGuard({
  children,
  roles,
}: AuthGuardProps) {
  const router = useRouter();

  const pathname = usePathname();

  const {
    user,
    status,
    scope,
    error,
    refreshSession,
    logout,
  } = useAuth();

  const hasAllowedRole =
    Boolean(user) &&
    (
      !roles ||
      (
        user !== null &&
        roles.includes(user.role)
      )
    );

  // ===================================
  // Authentication Redirects
  // ===================================

  useEffect(() => {
    if (status === "unauthenticated") {
      const destination =
        pathname + window.location.search;

      router.replace(
        `${ROUTES.auth.login}?redirect=${encodeURIComponent(destination)}`
      );

      return;
    }

    if (
      status === "authenticated" &&
      user &&
      !hasAllowedRole
    ) {
      router.replace(
        getDashboardRoute(user.role)
      );
    }
  }, [
    status,
    pathname,
    router,
    user,
    hasAllowedRole,
  ]);

  // ===================================
  // Authentication Error
  // ===================================

  if (status === "error") {
    return (
      <main
        id="main-content"
        className="flex min-h-svh flex-col items-center justify-center gap-4 px-6 text-center"
      >
        <ShieldAlert
          className="size-12 text-destructive"
          aria-hidden="true"
        />

        <h1 className="text-xl font-semibold">
          Unable to verify your session
        </h1>

        <p
          role="alert"
          className="max-w-md text-sm text-muted-foreground"
        >
          {error ||
            "Please verify your connection and try again."}
        </p>

        <Button
          onClick={() => {
            void refreshSession();
          }}
        >
          Try again
        </Button>

        <Button
          variant="outline"
          onClick={() => {
            void logout()
              .then(() =>
                router.replace(ROUTES.auth.login)
              )
              .catch(() => undefined);
          }}
        >
          Sign out
        </Button>
      </main>
    );
  }

  // ===================================
  // Loading and Redirection
  // ===================================

  if (
    status !== "authenticated" ||
    !scope ||
    !hasAllowedRole
  ) {
    return (
      <main
        id="main-content"
        className="flex min-h-svh flex-col items-center justify-center gap-3 px-6"
        aria-busy="true"
      >
        <LoaderCircle
          className="size-8 motion-safe:animate-spin text-primary"
          aria-hidden="true"
        />

        <p
          role="status"
          className="text-sm text-muted-foreground"
        >
          Verifying your session...
        </p>
      </main>
    );
  }

  return <>{children}</>;
}
