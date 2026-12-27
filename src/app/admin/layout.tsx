
import type { Metadata } from "next";

import {
  Suspense,
  type ReactNode,
} from "react";

import {
  DashboardShell,
} from "@/components/dashboard/dashboard-shell";

import {
  Skeleton,
} from "@/components/ui/skeleton";

// =====================================
// Administrator Metadata
// =====================================

export const metadata: Metadata = {
  title: "Administrator Dashboard",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Administrator Layout Loading State
// =====================================

function AdminLayoutSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading administrator dashboard"
      className="min-h-dvh bg-background"
    >
      <span className="sr-only">
        Loading administrator dashboard...
      </span>

      <div
        aria-hidden="true"
        className="flex min-h-dvh"
      >
        {/* Desktop Sidebar Skeleton */}

        <aside
          className="
            hidden w-64 shrink-0
            space-y-6 border-r
            bg-card p-5 lg:block
          "
        >
          <Skeleton className="h-10 w-40" />

          <Skeleton className="h-4 w-24" />

          <div className="space-y-3">
            {Array.from(
              { length: 10 },
              (_, index) => (
                <Skeleton
                  key={index}
                  className="h-10 w-full rounded-xl"
                />
              )
            )}
          </div>
        </aside>

        {/* Dashboard Content Skeleton */}

        <div className="min-w-0 flex-1">
          {/* Header Skeleton */}

          <div
            className="
              flex h-16 items-center
              justify-between gap-4
              border-b bg-card px-4 sm:px-6
            "
          >
            <div className="flex items-center gap-3">
              <Skeleton className="size-9 rounded-lg lg:hidden" />

              <Skeleton className="h-5 w-32 sm:w-48" />
            </div>

            <div className="flex items-center gap-3">
              <Skeleton className="size-9 rounded-lg" />

              <Skeleton className="size-9 rounded-full" />
            </div>
          </div>

          {/* Main Content Skeleton */}

          <div className="space-y-6 p-4 sm:p-6 lg:p-8">
            <div className="space-y-3">
              <Skeleton className="h-8 w-64 max-w-full" />

              <Skeleton className="h-4 w-full max-w-lg" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {Array.from(
                { length: 4 },
                (_, index) => (
                  <div
                    key={index}
                    className="
                      space-y-4 rounded-2xl
                      border bg-card p-5
                    "
                  >
                    <Skeleton className="h-4 w-28" />

                    <Skeleton className="h-8 w-24" />

                    <Skeleton className="h-3 w-4/5" />
                  </div>
                )
              )}
            </div>

            <Skeleton className="h-72 w-full rounded-2xl" />

            <Skeleton className="h-48 w-full rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

// =====================================
// Administrator Layout
// =====================================

export default function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <Suspense fallback={<AdminLayoutSkeleton />}>
      <DashboardShell role="admin">
        {children}
      </DashboardShell>
    </Suspense>
  );
}
