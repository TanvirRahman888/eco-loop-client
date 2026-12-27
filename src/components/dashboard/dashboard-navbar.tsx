
"use client";

import Link from "next/link";

import { usePathname } from "next/navigation";

import { Bell } from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  DashboardMobileSidebar,
} from "@/components/dashboard/dashboard-mobile-sidebar";

import {
  DashboardUserMenu,
} from "@/components/dashboard/dashboard-user-menu";

import {
  ThemeSwitcher,
} from "@/components/shared/theme-switcher";

import {
  getActiveDashboardNavigation,
  DASHBOARD_ROLE_LABELS,
} from "@/config/dashboard-navigation";

import { ROUTES } from "@/config/routes";

import {
  useUnreadNotificationCount,
} from "@/hooks/queries/use-notifications";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

// =====================================
// Navbar Properties
// =====================================

interface DashboardNavbarProps {
  scope: ProtectedQueryScope;
}

// =====================================
// Dashboard Navbar
// =====================================

export function DashboardNavbar({
  scope,
}: DashboardNavbarProps) {
  const pathname = usePathname();

  const activeItem =
    getActiveDashboardNavigation(
      pathname,
      scope.role
    );

  const unreadQuery =
    useUnreadNotificationCount(scope);

  const unreadCount =
    unreadQuery.data?.unreadCount ?? 0;

  const notificationRoute =
    ROUTES[scope.role].notifications;

  return (
    <header
      className="
        sticky top-0 z-30
        flex h-16 shrink-0 items-center
        justify-between gap-3 border-b
        bg-background/90 px-4
        backdrop-blur-xl sm:px-6
      "
    >
      {/* Left Section */}

      <div className="flex min-w-0 items-center gap-3">
        <DashboardMobileSidebar
          role={scope.role}
        />

        <div className="min-w-0">
          <p className="hidden text-xs text-muted-foreground sm:block">
            {DASHBOARD_ROLE_LABELS[scope.role]} workspace
          </p>

          <p className="truncate text-sm font-semibold sm:text-base">
            {activeItem?.title ??
              "Dashboard"}
          </p>
        </div>
      </div>

      {/* Right Section */}

      <div className="flex shrink-0 items-center gap-1 sm:gap-3">
        <ThemeSwitcher />

        <Button
          asChild
          variant="ghost"
          size="icon"
          className="relative rounded-xl"
        >
          <Link
            href={notificationRoute}
            aria-label={
              unreadCount > 0
                ? `Notifications, ${unreadCount} unread`
                : "Notifications"
            }
          >
            <Bell
              className="size-5"
              aria-hidden="true"
            />

            {unreadCount > 0 && (
              <span
                className="
                  absolute -right-1 -top-1
                  flex h-4.5 min-w-4.5
                  items-center justify-center
                  rounded-full bg-red-600 px-1
                  text-[10px] font-bold
                  leading-none text-white
                "
              >
                {unreadCount > 99
                  ? "99+"
                  : unreadCount}
              </span>
            )}
          </Link>
        </Button>

        <div
          className="mx-1 hidden h-8 w-px bg-border sm:block"
          aria-hidden="true"
        />

        <DashboardUserMenu />
      </div>
    </header>
  );
}
