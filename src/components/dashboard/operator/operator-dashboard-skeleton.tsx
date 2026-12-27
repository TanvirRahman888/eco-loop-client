
import { Skeleton } from "@/components/ui/skeleton";

// =====================================
// Operator Dashboard Loading Skeleton
// =====================================

export function OperatorDashboardSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading operator dashboard"
      className="space-y-8"
    >
      <span className="sr-only">
        Loading your operator dashboard...
      </span>

      <div
        aria-hidden="true"
        className="space-y-8"
      >
        {/* Welcome Banner */}

        <div className="space-y-5 rounded-3xl border bg-card p-6 sm:p-8">
          <Skeleton className="h-6 w-36 rounded-full" />

          <Skeleton className="h-10 w-4/5 max-w-md" />

          <Skeleton className="h-4 w-full max-w-lg" />

          <Skeleton className="h-4 w-3/4 max-w-md" />

          <div className="flex flex-wrap gap-3">
            <Skeleton className="h-11 w-48 rounded-xl" />

            <Skeleton className="h-11 w-40 rounded-xl" />
          </div>
        </div>

        {/* Assignment Statistics */}

        <section className="space-y-4">
          <Skeleton className="h-6 w-48" />

          <Skeleton className="h-4 w-full max-w-md" />

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from(
              { length: 9 },
              (_, index) => (
                <div
                  key={index}
                  className="space-y-5 rounded-2xl border bg-card p-5"
                >
                  <div className="flex items-center justify-between gap-3">
                    <Skeleton className="h-4 w-32" />

                    <Skeleton className="size-10 rounded-xl" />
                  </div>

                  <Skeleton className="h-8 w-24" />

                  <Skeleton className="h-3 w-4/5" />
                </div>
              )
            )}
          </div>
        </section>

        {/* Quick Actions */}

        <section className="space-y-4">
          <Skeleton className="h-6 w-32" />

          <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
            {Array.from(
              { length: 4 },
              (_, index) => (
                <div
                  key={index}
                  className="space-y-4 rounded-2xl border bg-card p-5"
                >
                  <Skeleton className="size-12 rounded-xl" />

                  <Skeleton className="h-5 w-32" />

                  <Skeleton className="h-4 w-full" />
                </div>
              )
            )}
          </div>
        </section>

        {/* Request Status Overview */}

        <div className="space-y-5 rounded-2xl border bg-card p-6">
          <Skeleton className="h-6 w-48" />

          {Array.from(
            { length: 5 },
            (_, index) => (
              <div
                key={index}
                className="space-y-2"
              >
                <div className="flex justify-between gap-3">
                  <Skeleton className="h-4 w-28" />

                  <Skeleton className="h-4 w-10" />
                </div>

                <Skeleton className="h-2 w-full rounded-full" />
              </div>
            )
          )}
        </div>

        {/* Environmental Impact */}

        <section className="space-y-4">
          <Skeleton className="h-6 w-44" />

          <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
            {Array.from(
              { length: 4 },
              (_, index) => (
                <div
                  key={index}
                  className="space-y-4 rounded-2xl border bg-card p-5"
                >
                  <Skeleton className="h-4 w-28" />

                  <Skeleton className="h-8 w-24" />

                  <Skeleton className="h-3 w-full" />
                </div>
              )
            )}
          </div>
        </section>

        {/* Recent Assigned Requests */}

        <div className="space-y-5 rounded-2xl border bg-card p-6">
          <div className="flex items-center justify-between gap-3">
            <Skeleton className="h-6 w-44" />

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
