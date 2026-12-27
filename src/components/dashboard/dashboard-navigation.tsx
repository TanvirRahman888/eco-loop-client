
"use client";

import Link from "next/link";

import { usePathname } from "next/navigation";

import {
  getDashboardNavigation,
  getActiveDashboardNavigation,
} from "@/config/dashboard-navigation";

import { cn } from "@/lib/utils";

import type { UserRole } from "@/types/status";

// =====================================
// Navigation Properties
// =====================================

interface DashboardNavigationProps {
  role: UserRole;

  onNavigate?: () => void;
}

// =====================================
// Dashboard Navigation
// =====================================

export function DashboardNavigation({
  role,
  onNavigate,
}: DashboardNavigationProps) {
  const pathname = usePathname();

  const groups =
    getDashboardNavigation(role);

  const activeItem =
    getActiveDashboardNavigation(
      pathname,
      role
    );

  return (
    <nav
      aria-label="Dashboard navigation"
      className="space-y-6 px-3 py-4"
    >
      {groups.map((group) => (
        <div
          key={group.title}
          className="space-y-1.5"
        >
          <p
            className="
              px-3 pb-1 text-[11px]
              font-semibold uppercase
              tracking-wider
              text-muted-foreground
            "
          >
            {group.title}
          </p>

          {group.items.map((item) => {
            const Icon = item.icon;

            const isActive =
              activeItem?.href === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onNavigate}
                aria-current={
                  isActive
                    ? "page"
                    : undefined
                }
                className={cn(
                  "group flex min-h-10 items-center",
                  "gap-3 rounded-lg px-3 py-2",
                  "text-sm font-medium",
                  "transition-colors",
                  "focus-visible:outline-2",
                  "focus-visible:outline-ring",

                  isActive
                    ? "bg-primary/10 text-primary dark:bg-primary/15"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                <Icon
                  className="size-4.5 shrink-0"
                  aria-hidden="true"
                />

                <span className="truncate">
                  {item.title}
                </span>
              </Link>
            );
          })}
        </div>
      ))}
    </nav>
  );
}
