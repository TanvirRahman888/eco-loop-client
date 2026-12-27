
import { Skeleton } from "@/components/ui/skeleton";

// =====================================
// Statistics Skeleton Props
// =====================================

interface StatisticsSkeletonProps {
  count: number;

  columns?: string;
}

// =====================================
// Statistics Skeleton
// =====================================

function StatisticsSkeleton({
  count,
  columns = "xl:grid-cols-4",
}: StatisticsSkeletonProps) {
  return (
    <section className="space-y-4">
      <Skeleton className="h-6 w-48" />

      <Skeleton className="h-4 w-full max-w-md" />

      <div
        className={`
          grid gap-4 sm:grid-cols-2
          ${columns}
        `}
      >
        {Array.from(
          { length: count },
          (_, index) => (
            <div
              key={index}
              className="
                space-y-5 rounded-2xl
                border bg-card p-5
              "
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
  );
}

// =====================================
// Administrator Dashboard Skeleton
// =====================================

export function AdminDashboardSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading administrator dashboard"
      className="space-y-8"
    >
      <span className="sr-only">
        Loading administrator dashboard...
      </span>

      <div
        aria-hidden="true"
        className="space-y-8"
      >
        {/* Welcome Banner */}

        <div
          className="
            space-y-5 rounded-3xl
            border bg-card p-6
            sm:p-8 lg:p-10
          "
        >
          <Skeleton className="h-6 w-44 rounded-full" />

          <Skeleton className="h-10 w-4/5 max-w-md" />

          <Skeleton className="h-4 w-full max-w-xl" />

          <Skeleton className="h-4 w-3/4 max-w-lg" />

          <div className="flex flex-wrap gap-3">
            <Skeleton className="h-11 w-56 rounded-xl" />

            <Skeleton className="h-11 w-40 rounded-xl" />
          </div>
        </div>

        {/* Quick Actions */}

        <section className="space-y-4">
          <Skeleton className="h-6 w-32" />

          <Skeleton className="h-4 w-full max-w-md" />

          <div
            className="
              grid gap-4 sm:grid-cols-2
              xl:grid-cols-3
            "
          >
            {Array.from(
              { length: 9 },
              (_, index) => (
                <div
                  key={index}
                  className="
                    space-y-4 rounded-2xl
                    border bg-card p-5
                  "
                >
                  <Skeleton className="size-12 rounded-xl" />

                  <Skeleton className="h-5 w-36" />

                  <Skeleton className="h-4 w-full" />

                  <Skeleton className="h-4 w-3/4" />
                </div>
              )
            )}
          </div>
        </section>

        {/* Platform User Statistics */}

        <StatisticsSkeleton count={4} />

        {/* Account Status Distribution */}

        <div
          className="
            space-y-4 rounded-2xl
            border bg-card p-5 sm:p-6
          "
        >
          <Skeleton className="h-6 w-52" />

          <Skeleton className="h-4 w-full max-w-md" />

          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {Array.from(
              { length: 4 },
              (_, index) => (
                <div
                  key={index}
                  className="
                    space-y-3 rounded-xl
                    border p-4
                  "
                >
                  <Skeleton className="h-4 w-24" />

                  <Skeleton className="h-8 w-16" />
                </div>
              )
            )}
          </div>
        </div>

        {/* Collection Operations */}

        <StatisticsSkeleton count={8} />

        {/* Financial Statistics */}

        <StatisticsSkeleton
          count={2}
          columns="xl:grid-cols-2"
        />

        {/* Platform Resources */}

        <StatisticsSkeleton
          count={3}
          columns="xl:grid-cols-3"
        />

        {/* Request Status Overview */}

        <div
          className="
            space-y-5 rounded-2xl
            border bg-card p-6
          "
        >
          <Skeleton className="h-6 w-52" />

          {Array.from(
            { length: 8 },
            (_, index) => (
              <div
                key={index}
                className="space-y-2"
              >
                <div className="flex justify-between gap-3">
                  <Skeleton className="h-4 w-32" />

                  <Skeleton className="h-4 w-12" />
                </div>

                <Skeleton className="h-2 w-full rounded-full" />
              </div>
            )
          )}
        </div>

        {/* Environmental Impact */}

        <StatisticsSkeleton count={4} />

        {/* Recent Requests */}

        <div
          className="
            space-y-5 rounded-2xl
            border bg-card p-5 sm:p-6
          "
        >
          <div className="flex items-center justify-between gap-3">
            <Skeleton className="h-6 w-48" />

            <Skeleton className="h-9 w-24" />
          </div>

          {Array.from(
            { length: 5 },
            (_, index) => (
              <div
                key={index}
                className="
                  grid grid-cols-3 gap-4
                  border-t pt-4
                "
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
