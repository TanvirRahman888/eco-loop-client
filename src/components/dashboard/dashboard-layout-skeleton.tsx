import { Skeleton } from "@/components/ui/skeleton";

// =====================================
// Dashboard Layout Loading Skeleton
// =====================================

export function DashboardLayoutSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading dashboard"
      className="min-h-svh bg-background"
    >
      <span className="sr-only">
        Loading your dashboard...
      </span>

      <div
        aria-hidden="true"
        className="flex min-h-svh"
      >
        {/* Desktop Sidebar */}

        <aside
          className="
            hidden w-64 shrink-0
            space-y-8 border-r
            bg-card p-5 lg:block
          "
        >
          <div className="flex items-center gap-3">
            <Skeleton className="size-10 rounded-xl" />

            <Skeleton className="h-6 w-28" />
          </div>

          <div className="space-y-4">
            <Skeleton className="h-3 w-24" />

            {Array.from(
              { length: 6 },
              (_, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3"
                >
                  <Skeleton className="size-5 rounded-md" />

                  <Skeleton className="h-4 w-32" />
                </div>
              )
            )}
          </div>
        </aside>

        {/* Main Dashboard */}

        <div className="min-w-0 flex-1">

          {/* Navbar */}

          <div className="flex h-16 items-center justify-between gap-4 border-b bg-card px-4 sm:px-6">
            <Skeleton className="h-6 w-32" />

            <div className="flex items-center gap-3">
              <Skeleton className="size-9 rounded-lg" />

              <Skeleton className="size-9 rounded-lg" />

              <Skeleton className="size-9 rounded-full" />
            </div>
          </div>

          {/* Dashboard Content */}

          <div className="space-y-6 p-4 sm:p-6 lg:p-8">
            <div className="space-y-3">
              <Skeleton className="h-9 w-4/5 max-w-sm" />

              <Skeleton className="h-4 w-full max-w-lg" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {Array.from(
                { length: 3 },
                (_, index) => (
                  <div
                    key={index}
                    className="space-y-4 rounded-2xl border bg-card p-5"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <Skeleton className="h-4 w-28" />

                      <Skeleton className="size-10 rounded-xl" />
                    </div>

                    <Skeleton className="h-8 w-24" />

                    <Skeleton className="h-3 w-32" />
                  </div>
                )
              )}
            </div>

            <div className="space-y-5 rounded-2xl border bg-card p-6">
              <Skeleton className="h-6 w-40" />

              {Array.from(
                { length: 4 },
                (_, index) => (
                  <Skeleton
                    key={index}
                    className="h-12 w-full rounded-lg"
                  />
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}