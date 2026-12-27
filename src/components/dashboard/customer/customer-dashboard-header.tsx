import Link from "next/link";

import {
  ClipboardPlus,
  RefreshCw,
  Leaf,
  CalendarDays,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { ROUTES } from "@/config/routes";

import {
  formatDateTime,
} from "@/lib/formatters";

// =====================================
// Dashboard Header Properties
// =====================================

interface CustomerDashboardHeaderProps {
  name: string;

  generatedAt?: string;

  isRefreshing?: boolean;

  onRefresh: () => void;
}

// =====================================
// Customer Dashboard Header
// =====================================

export function CustomerDashboardHeader({
  name,
  generatedAt,
  isRefreshing = false,
  onRefresh,
}: CustomerDashboardHeaderProps) {
  const firstName =
    name.trim().split(/\s+/)[0] ||
    "Customer";

  return (
    <section
      aria-labelledby="customer-dashboard-heading"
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
          -right-28 -top-32 -z-10
          size-96 rounded-full
          bg-emerald-400/20 blur-3xl
        "
      />

      <Leaf
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-16 -right-12 -z-10
          size-72 -rotate-12 text-white/5
        "
      />

      <div className="space-y-6">

        {/* Welcome Content */}

        <div className="max-w-2xl space-y-4">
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
            <Leaf
              className="size-4"
              aria-hidden="true"
            />

            Customer Dashboard
          </span>

          <h1
            id="customer-dashboard-heading"
            className="
              wrap-break-word text-3xl
              font-bold tracking-tight
              sm:text-4xl
            "
          >
            Welcome back, {firstName}!
          </h1>

          <p className="text-sm leading-relaxed text-emerald-100/80 sm:text-base">
            Manage your waste collection requests,
            track your recycling progress, and
            contribute to a cleaner tomorrow.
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
            <Link href={ROUTES.customer.createRequest}>
              <ClipboardPlus
                className="size-4"
                aria-hidden="true"
              />

              New Collection Request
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
              Data updated: {formatDateTime(generatedAt)}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}