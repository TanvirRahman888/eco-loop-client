
import Link from "next/link";

import {
  ShieldCheck,
  ClipboardList,
  RefreshCw,
  CalendarDays,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { ROUTES } from "@/config/routes";

import { formatDateTime } from "@/lib/formatters";

// =====================================
// Administrator Dashboard Header Props
// =====================================

interface AdminDashboardHeaderProps {
  name: string;

  generatedAt?: string;

  isRefreshing?: boolean;

  onRefresh: () => void;
}

// =====================================
// Administrator Dashboard Header
// =====================================

export function AdminDashboardHeader({
  name,
  generatedAt,
  isRefreshing = false,
  onRefresh,
}: AdminDashboardHeaderProps) {
  const firstName =
    name.trim().split(/\s+/)[0] ||
    "Administrator";

  return (
    <section
      aria-labelledby="admin-dashboard-heading"
      className="
        relative isolate overflow-hidden
        rounded-3xl bg-emerald-950
        p-6 text-white sm:p-8 lg:p-10
      "
    >
      {/* Decorative Background */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-24 -top-32 -z-10
          size-96 rounded-full
          bg-emerald-400/20 blur-3xl
        "
      />

      <ShieldCheck
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-12 -right-8 -z-10
          size-72 -rotate-12 text-white/5
        "
      />

      {/* Welcome Content */}

      <div className="space-y-6">
        <div className="max-w-3xl space-y-4">
          <span
            className="
              inline-flex items-center gap-2
              rounded-full border
              border-emerald-300/25
              bg-white/10 px-3 py-1.5
              text-xs font-semibold
              text-emerald-200
            "
          >
            <ShieldCheck
              className="size-4"
              aria-hidden="true"
            />

            Administration Center
          </span>

          <h1
            id="admin-dashboard-heading"
            className="
              wrap-break-word text-3xl
              font-bold tracking-tight
              sm:text-4xl
            "
          >
            Welcome back, {firstName}!
          </h1>

          <p
            className="
              text-sm leading-relaxed
              text-emerald-100/80 sm:text-base
            "
          >
            Monitor platform performance, manage
            collection operations, oversee users,
            and maintain a sustainable waste
            management ecosystem.
          </p>
        </div>

        {/* Dashboard Actions */}

        <div className="flex flex-wrap gap-3">
          <Button
            asChild
            className="
              h-11 rounded-xl bg-emerald-400
              font-semibold text-emerald-950
              hover:bg-emerald-300
            "
          >
            <Link href={ROUTES.admin.requests}>
              <ClipboardList
                className="size-4"
                aria-hidden="true"
              />

              Manage Collection Requests
            </Link>
          </Button>

          <Button
            type="button"
            variant="outline"
            disabled={isRefreshing}
            onClick={onRefresh}
            className="
              h-11 rounded-xl border-white/30
              bg-white/10 text-white
              hover:bg-white/20 hover:text-white
            "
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
              : "Refresh Dashboard"}
          </Button>
        </div>

        {/* Data Timestamp */}

        {generatedAt && (
          <div
            className="
              flex flex-wrap items-center
              gap-2 text-xs text-emerald-100/65
            "
          >
            <CalendarDays
              className="size-3.5"
              aria-hidden="true"
            />

            <span>
              Data updated:{" "}
              {formatDateTime(generatedAt)}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
