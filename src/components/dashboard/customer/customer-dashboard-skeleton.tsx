import { Skeleton } from "@/components/ui/skeleton";

// =====================================
// Customer Dashboard Loading Skeleton
// =====================================

export function CustomerDashboardSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading customer dashboard"
      className="space-y-8"
    >
      <span className="sr-only">
        Loading your dashboard...
      </span>

      <div
        aria-hidden="true"
        className="space-y-8"
      >
        {/* Welcome Banner */}

        <div className="space-y-5 rounded-2xl border bg-card p-6 sm:p-8">
          <Skeleton className="h-5 w-32" />

          <Skeleton className="h-9 w-4/5 max-w-md" />

          <Skeleton className="h-4 w-full max-w-lg" />

          <Skeleton className="h-11 w-44 rounded-xl" />
        </div>

        {/* Statistics */}

        <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
          {Array.from(
            { length: 4 },
            (_, index) => (
              <div
                key={index}
                className="space-y-5 rounded-2xl border bg-card p-5"
              >
                <div className="flex items-center justify-between">
                  <Skeleton className="h-4 w-28" />

                  <Skeleton className="size-10 rounded-xl" />
                </div>

                <Skeleton className="h-8 w-24" />

                <Skeleton className="h-3 w-32" />
              </div>
            )
          )}
        </div>

        {/* Status And Financial Overview */}

        <div className="grid gap-5 xl:grid-cols-2">
          {Array.from(
            { length: 2 },
            (_, index) => (
              <div
                key={index}
                className="space-y-5 rounded-2xl border bg-card p-6"
              >
                <Skeleton className="h-6 w-44" />

                {Array.from(
                  { length: 4 },
                  (_, rowIndex) => (
                    <div
                      key={rowIndex}
                      className="space-y-2"
                    >
                      <div className="flex justify-between">
                        <Skeleton className="h-4 w-24" />

                        <Skeleton className="h-4 w-10" />
                      </div>

                      <Skeleton className="h-2 w-full rounded-full" />
                    </div>
                  )
                )}
              </div>
            )
          )}
        </div>

        {/* Recent Requests */}

        <div className="space-y-5 rounded-2xl border bg-card p-6">
          <div className="flex items-center justify-between">
            <Skeleton className="h-6 w-40" />

            <Skeleton className="h-9 w-24" />
          </div>

          {Array.from(
            { length: 5 },
            (_, index) => (
              <div
                key={index}
                className="grid grid-cols-3 gap-4 border-t pt-4"
              >
                <Skeleton className="h-5 w-full" />

                <Skeleton className="h-5 w-4/5" />

                <Skeleton className="h-5 w-3/4" />
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
}