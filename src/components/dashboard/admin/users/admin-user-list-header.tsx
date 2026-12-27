
import type { ReactNode } from "react";

import {
  Users,
  Truck,
  RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  ADMIN_USER_CONFIG,
  type ManagedAccountRole,
} from "@/lib/users/admin-user-management";

// =====================================
// User Management Header Props
// =====================================

interface AdminUserListHeaderProps {
  role: ManagedAccountRole;

  isRefreshing?: boolean;

  onRefresh: () => void;

  action?: ReactNode;
}

// =====================================
// User Management Header
// =====================================

export function AdminUserListHeader({
  role,

  isRefreshing = false,

  onRefresh,

  action,
}: AdminUserListHeaderProps) {
  const config = ADMIN_USER_CONFIG[role];

  const Icon =
    role === "customer"
      ? Users
      : Truck;

  return (
    <section
      className="
        flex flex-wrap items-start
        justify-between gap-5
        rounded-2xl border bg-card
        p-5 sm:p-6
      "
    >
      <div className="flex min-w-0 items-start gap-4">
        <div
          className="
            flex size-12 shrink-0
            items-center justify-center
            rounded-xl bg-emerald-500/10
            text-emerald-700
            dark:text-emerald-400
          "
        >
          <Icon
            className="size-6"
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0 space-y-2">
          <h1
            className="
              text-2xl font-bold
              tracking-tight sm:text-3xl
            "
          >
            {config.title}
          </h1>

          <p
            className="
              max-w-2xl text-sm
              leading-relaxed
              text-muted-foreground
            "
          >
            {config.description}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Button
          type="button"
          variant="outline"
          disabled={isRefreshing}
          onClick={onRefresh}
          className="rounded-xl"
        >
          <RefreshCw
            aria-hidden="true"
            className={
              isRefreshing
                ? "size-4 motion-safe:animate-spin"
                : "size-4"
            }
          />

          {isRefreshing
            ? "Refreshing..."
            : "Refresh"}
        </Button>

        {action}
      </div>
    </section>
  );
}
