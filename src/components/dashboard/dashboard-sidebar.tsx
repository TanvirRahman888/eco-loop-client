
"use client";

import Link from "next/link";

import {
  Leaf,
  ArrowUpRight,
} from "lucide-react";

import {
  DashboardNavigation,
} from "@/components/dashboard/dashboard-navigation";

import {
  DASHBOARD_ROLE_LABELS,
} from "@/config/dashboard-navigation";

import {
  ROUTES,
} from "@/config/routes";

import { BRAND } from "@/config/brand";

import { cn } from "@/lib/utils";

import type { UserRole } from "@/types/status";

// =====================================
// Sidebar Properties
// =====================================

interface DashboardSidebarProps {
  role: UserRole;

  className?: string;

  onNavigate?: () => void;
}

// =====================================
// Dashboard Sidebar
// =====================================

export function DashboardSidebar({
  role,
  className,
  onNavigate,
}: DashboardSidebarProps) {
  return (
    <aside
      className={cn(
        "flex h-full min-h-0 w-full flex-col",
        "bg-background",
        className
      )}
    >
      {/* Brand */}

      <div className="border-b px-5 py-5">
        <Link
  href={ROUTES.public.home}
  aria-label="Go to EcoLoop homepage"
  title="Go to homepage"
  className="
    flex items-center gap-3
    rounded-xl
    transition-opacity
    hover:opacity-80
    focus-visible:outline-none
    focus-visible:ring-2
    focus-visible:ring-ring
  "
>
          <span
            className="
              flex size-11 shrink-0
              items-center justify-center
              rounded-xl bg-primary
              text-primary-foreground
            "
          >
            <Leaf
              className="size-6"
              aria-hidden="true"
            />
          </span>

          <div className="min-w-0">
            <p className="text-xl font-bold tracking-tight">
              {BRAND.name}
            </p>

            <p className="truncate text-xs text-muted-foreground">
              {DASHBOARD_ROLE_LABELS[role]} portal
            </p>
          </div>
        </Link>
      </div>

      {/* Scrollable Navigation */}

      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain">
        <DashboardNavigation
          role={role}
          onNavigate={onNavigate}
        />
      </div>

      {/* Sidebar Footer */}

      <div className="mt-auto space-y-4 border-t p-4">
        <div className="rounded-xl border bg-muted/40 p-3">
          <div className="flex items-center gap-2">
            <Leaf
              className="size-4 text-primary"
              aria-hidden="true"
            />

            <p className="text-xs font-semibold">
              A greener tomorrow
            </p>
          </div>

          <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
            Every responsible collection
            makes a difference.
          </p>
        </div>

        <Link
          href={ROUTES.public.home}
          onClick={onNavigate}
          className="
            flex items-center justify-between
            rounded-lg px-3 py-2 text-sm
            text-muted-foreground
            transition-colors hover:bg-muted
            hover:text-foreground
          "
        >
          Back to website

          <ArrowUpRight
            className="size-4"
            aria-hidden="true"
          />
        </Link>
      </div>
    </aside>
  );
}
