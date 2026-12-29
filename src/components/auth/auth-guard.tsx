
"use client";

import {
  useRef,
  useState,
  type ReactNode,
} from "react";

import Link from "next/link";

import {
  usePathname,
  useRouter,
} from "next/navigation";

import {
  LoaderCircle,
  LogIn,
  LogOut,
  LayoutDashboard,
  RefreshCw,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import {
  AccessErrorScreen,
} from "@/components/shared/access-error-screen";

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
    refreshSession,
    logout,
  } = useAuth();

  const [isRefreshing, setIsRefreshing] =
    useState(false);

  const [isSigningOut, setIsSigningOut] =
    useState(false);

  const actionLock = useRef(false);

  const hasAllowedRole =
    user !== null &&
    Boolean(user) &&
    (
      !roles ||
      roles.includes(user.role)
    );

  // ===================================
  // Sign In Navigation
  // ===================================

  function handleSignIn() {
    const destination =
      pathname + window.location.search;

    router.replace(
      `${ROUTES.auth.login}?redirect=${encodeURIComponent(destination)}`,
    );
  }

  // ===================================
  // Refresh Session
  // ===================================

  async function handleRefresh() {
    if (actionLock.current) {
      return;
    }

    actionLock.current = true;

    setIsRefreshing(true);

    try {
      await refreshSession();

    } catch {
      toast.error(
        "Unable to verify your session. Please try again.",
      );

    } finally {
      actionLock.current = false;

      setIsRefreshing(false);
    }
  }

  // ===================================
  // Sign Out
  // ===================================

  async function handleLogout() {
    if (actionLock.current) {
      return;
    }

    actionLock.current = true;

    setIsSigningOut(true);

    try {
      await logout();

      router.replace(ROUTES.auth.login);

    } catch {
      toast.error(
        "Unable to sign out. Please try again.",
      );

    } finally {
      actionLock.current = false;

      setIsSigningOut(false);
    }
  }

  // ===================================
  // Session Verification Error
  // ===================================

  if (status === "error") {
    return (
      <AccessErrorScreen
        variant="session"
        action={
          <>
            <Button
              disabled={
                isRefreshing || isSigningOut
              }
              onClick={() => {
                void handleRefresh();
              }}
              className="min-h-11 rounded-xl"
            >
              <RefreshCw
                className={
                  isRefreshing
                    ? "size-4 motion-safe:animate-spin"
                    : "size-4"
                }
                aria-hidden="true"
              />

              {isRefreshing
                ? "Checking..."
                : "Try again"}
            </Button>

            <Button
              variant="outline"
              disabled={
                isRefreshing || isSigningOut
              }
              onClick={() => {
                void handleLogout();
              }}
              className="min-h-11 rounded-xl"
            >
              <LogOut
                className="size-4"
                aria-hidden="true"
              />

              {isSigningOut
                ? "Signing out..."
                : "Sign out"}
            </Button>
          </>
        }
      />
    );
  }

  // ===================================
  // Authentication Required — 401
  // ===================================

  if (status === "unauthenticated") {
    return (
      <AccessErrorScreen
        variant="unauthorized"
        action={
          <Button
            onClick={handleSignIn}
            className="min-h-11 rounded-xl"
          >
            <LogIn
              className="size-4"
              aria-hidden="true"
            />

            Sign in to continue
          </Button>
        }
      />
    );
  }

  // ===================================
  // Insufficient Permission — 403
  // ===================================

  if (
    status === "authenticated" &&
    user &&
    !hasAllowedRole
  ) {
    return (
      <AccessErrorScreen
        variant="forbidden"
        action={
          <Button
            asChild
            className="min-h-11 rounded-xl"
          >
            <Link href={getDashboardRoute(user.role)}>
              <LayoutDashboard
                className="size-4"
                aria-hidden="true"
              />

              My Dashboard
            </Link>
          </Button>
        }
      />
    );
  }

  // ===================================
  // Loading State
  // ===================================

  if (
    status !== "authenticated" ||
    !scope ||
    !hasAllowedRole
  ) {
    return (
      <main
        id="main-content"
        className="
          flex min-h-svh flex-col
          items-center justify-center
          gap-3 bg-background px-6
        "
        aria-busy="true"
      >
        <LoaderCircle
          className="
            size-8 text-primary
            motion-safe:animate-spin
          "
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

  // ===================================
  // Authorized Content
  // ===================================

  return <>{children}</>;
}
