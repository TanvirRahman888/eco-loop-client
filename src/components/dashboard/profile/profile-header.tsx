import {
  RefreshCw,
  ShieldCheck,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  UserAvatar,
} from "@/components/shared/user-avatar";

import type {
  CurrentUser,
} from "@/types/auth";

// =====================================
// Profile Header Properties
// =====================================

interface ProfileHeaderProps {
  user: CurrentUser;

  imageUrl?: string | null;

  isRefreshing?: boolean;

  onRefresh: () => void;
}

// =====================================
// Role Display Labels
// =====================================

const ROLE_LABELS = {
  customer: "Customer",

  operator: "Operator",

  admin: "Administrator",
} as const;

// =====================================
// Profile Header
// =====================================

export function ProfileHeader({
  user,
  imageUrl,
  isRefreshing = false,
  onRefresh,
}: ProfileHeaderProps) {
  return (
    <div className="space-y-5">

      {/* Page Heading */}

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="space-y-2">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            My Profile
          </h1>

          <p className="text-sm text-muted-foreground">
            View and manage your EcoLoop
            account information.
          </p>
        </div>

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

          Refresh Profile
        </Button>
      </div>

      {/* Profile Identity */}

      <section
        aria-label="Account identity"
        className="overflow-hidden rounded-2xl border bg-card shadow-sm"
      >
        <div className="h-28 bg-linear-to-r from-emerald-950 via-emerald-800 to-green-600 sm:h-36" />

        <div className="relative space-y-4 px-5 pb-6 sm:px-8">

          {/* Profile Avatar */}

          <div className="-mt-12 w-fit rounded-full bg-card p-1.5">
            <UserAvatar
              name={user.name}
              imageUrl={imageUrl}
              size="xl"
            />
          </div>

          {/* Profile Information */}

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0 space-y-2">
              <h2 className="wrap-break-word text-2xl font-bold tracking-tight">
                {user.name}
              </h2>

              <p className="wrap-break-word text-sm text-muted-foreground">
                {user.email}
              </p>

              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  {ROLE_LABELS[user.role]}
                </span>

                <span
                  className={
                    user.accountStatus === "ACTIVE"
                      ? "rounded-full bg-success-muted px-3 py-1 text-xs font-semibold text-success"
                      : "rounded-full bg-danger-muted px-3 py-1 text-xs font-semibold text-destructive"
                  }
                >
                  {user.accountStatus === "ACTIVE"
                    ? "Active Account"
                    : "Inactive Account"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck
                className="size-4 text-primary"
                aria-hidden="true"
              />

              Authenticated account
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}