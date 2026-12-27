
"use client";

import { useState } from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import {
  ChevronDown,
  UserRound,
  LogOut,
  LoaderCircle,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import {
  Avatar,
  AvatarFallback,
} from "@/components/ui/avatar";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

import {
  DASHBOARD_ROLE_LABELS,
} from "@/config/dashboard-navigation";

import { ROUTES } from "@/config/routes";

import { useAuth } from "@/hooks/use-auth";

import {
  getApiErrorMessage,
} from "@/lib/api/error-message";

// =====================================
// User Initials
// =====================================

function getInitials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) =>
        part.charAt(0).toUpperCase()
      )
      .join("") || "EL"
  );
}

// =====================================
// Dashboard User Menu
// =====================================

export function DashboardUserMenu() {
  const router = useRouter();

  const { user, logout } = useAuth();

  const [isSigningOut, setIsSigningOut] =
    useState(false);

  // ===================================
  // Logout
  // ===================================

  async function handleLogout() {
    if (isSigningOut) {
      return;
    }

    setIsSigningOut(true);

    try {
      await logout();

      toast.success(
        "You have been signed out."
      );

      router.replace(ROUTES.auth.login);
    } catch (error: unknown) {
      toast.error(
        getApiErrorMessage(
          error,
          "Unable to sign out. Please try again."
        )
      );
    } finally {
      setIsSigningOut(false);
    }
  }

  if (!user) {
    return null;
  }

  const profileRoute =
    ROUTES[user.role].profile;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          type="button"
          variant="ghost"
          disabled={isSigningOut}
          aria-label="Open account menu"
          className="
            h-11 gap-2 rounded-xl
            px-1.5 sm:px-2
          "
        >
          <Avatar className="size-9">
            <AvatarFallback
              className="
                bg-primary/10 font-semibold
                text-primary
              "
            >
              {getInitials(user.name)}
            </AvatarFallback>
          </Avatar>

          <div className="hidden min-w-0 text-left sm:block">
            <p className="max-w-32 truncate text-sm font-semibold">
              {user.name}
            </p>

            <p className="text-xs font-normal text-muted-foreground">
              {DASHBOARD_ROLE_LABELS[user.role]}
            </p>
          </div>

          {isSigningOut ? (
            <LoaderCircle
              className="size-4 motion-safe:animate-spin"
              aria-hidden="true"
            />
          ) : (
            <ChevronDown
              className="hidden size-4 text-muted-foreground sm:block"
              aria-hidden="true"
            />
          )}
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        align="end"
        sideOffset={8}
        className="w-64"
      >
        <DropdownMenuLabel className="font-normal">
          <div className="space-y-1">
            <p className="truncate text-sm font-semibold">
              {user.name}
            </p>

            <p className="break-all text-xs text-muted-foreground">
              {user.email}
            </p>

            <p className="text-xs font-medium text-primary">
              {DASHBOARD_ROLE_LABELS[user.role]}
            </p>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator />

        <DropdownMenuItem asChild>
          <Link href={profileRoute}>
            <UserRound
              className="size-4"
              aria-hidden="true"
            />

            My profile
          </Link>
        </DropdownMenuItem>

        <DropdownMenuSeparator />

        <DropdownMenuItem
          disabled={isSigningOut}
          onSelect={() => {
            void handleLogout();
          }}
          className="
            cursor-pointer text-destructive
            focus:text-destructive
          "
        >
          <LogOut
            className="size-4"
            aria-hidden="true"
          />

          {isSigningOut
            ? "Signing out..."
            : "Sign out"}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
