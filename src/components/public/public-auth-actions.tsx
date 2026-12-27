
"use client";

import Link from "next/link";

import {
  ArrowRight,
  LayoutDashboard,
  LoaderCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  DashboardUserMenu,
} from "@/components/dashboard/dashboard-user-menu";

import { useAuth } from "@/hooks/use-auth";

import {
  ROUTES,
  getDashboardRoute,
} from "@/config/routes";

import { cn } from "@/lib/utils";

// =====================================
// Authentication Action Properties
// =====================================

interface PublicAuthActionsProps {
  mobile?: boolean;

  onNavigate?: () => void;
}

// =====================================
// Public Authentication Actions
// =====================================

export function PublicAuthActions({
  mobile = false,
  onNavigate,
}: PublicAuthActionsProps) {
  const {
    user,
    isAuthenticated,
    isLoading,
    status,
  } = useAuth();

  // ===================================
  // Loading State
  // ===================================

  if (isLoading) {
    return (
      <div
        role="status"
        className="
          flex h-10 items-center
          justify-center gap-2 px-4
          text-sm text-muted-foreground
        "
      >
        <LoaderCircle
          className="size-4 motion-safe:animate-spin"
          aria-hidden="true"
        />

        <span>Checking session...</span>
      </div>
    );
  }

  // ===================================
  // Session Error
  // ===================================

  if (status === "error") {
    return (
      <Button
        asChild
        variant="outline"
      >
        <Link
          href={ROUTES.auth.login}
          onClick={onNavigate}
        >
          Account access
        </Link>
      </Button>
    );
  }

  // ===================================
  // Authenticated User
  // ===================================

  if (isAuthenticated && user) {
    return (
      <div
        className={cn(
          "flex gap-2",

          mobile
            ? "flex-col"
            : "items-center"
        )}
      >
        <Button
          asChild
          variant="outline"
          className={cn(
            "rounded-xl",

            mobile && "w-full"
          )}
        >
          <Link
            href={getDashboardRoute(
              user.role
            )}
            onClick={onNavigate}
          >
            <LayoutDashboard
              className="size-4"
              aria-hidden="true"
            />

            Dashboard
          </Link>
        </Button>

        {!mobile && (
          <DashboardUserMenu />
        )}
      </div>
    );
  }

  // ===================================
  // Guest User
  // ===================================

  return (
    <div
      className={cn(
        "flex gap-2",

        mobile
          ? "flex-col"
          : "items-center"
      )}
    >
      <Button
        asChild
        variant="ghost"
        className={cn(
          "rounded-xl",

          mobile && "w-full"
        )}
      >
        <Link
          href={ROUTES.auth.login}
          onClick={onNavigate}
        >
          Login
        </Link>
      </Button>

      <Button
        asChild
        className={cn(
          "rounded-xl font-semibold",

          mobile && "w-full"
        )}
      >
        <Link
          href={ROUTES.auth.register}
          onClick={onNavigate}
        >
          Get Started

          <ArrowRight
            className="size-4"
            aria-hidden="true"
          />
        </Link>
      </Button>
    </div>
  );
}
