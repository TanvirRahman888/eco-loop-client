import { Skeleton } from "@/components/ui/skeleton";

// =====================================
// Dashboard Content Loading Skeleton
// =====================================

export function DashboardContentSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading dashboard content"
      className="space-y-6"
    >
      <span className="sr-only">
        Loading dashboard content...
      </span>

      <div
        aria-hidden="true"
        className="space-y-6"
      >
        {/* Page Heading */}

        <div className="space-y-3">
          <Skeleton className="h-9 w-4/5 max-w-sm" />

          <Skeleton className="h-4 w-full max-w-lg" />
        </div>

        {/* Summary Cards */}

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from(
            { length: 3 },
            (_, index) => (
              <div
                key={index}
                className="
                  min-w-0 space-y-4
                  rounded-2xl border
                  bg-card p-5
                "
              >
                <div className="flex items-center justify-between gap-3">
                  <Skeleton className="h-4 w-28 max-w-full" />

                  <Skeleton className="size-10 shrink-0 rounded-xl" />
                </div>

                <Skeleton className="h-8 w-24" />

                <Skeleton className="h-3 w-32 max-w-full" />
              </div>
            ),
          )}
        </div>

        {/* Main Content */}

        <div className="space-y-5 rounded-2xl border bg-card p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3">
            <Skeleton className="h-6 w-40 max-w-full" />

            <Skeleton className="h-9 w-20 shrink-0 rounded-lg" />
          </div>

          {Array.from(
            { length: 5 },
            (_, index) => (
              <Skeleton
                key={index}
                className="h-12 w-full rounded-lg"
              />
            ),
          )}
        </div>
      </div>
    </div>
  );
}