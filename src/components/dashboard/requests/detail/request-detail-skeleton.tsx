import { Skeleton } from "@/components/ui/skeleton";

// =====================================
// Request Detail Loading Skeleton
// =====================================

export function RequestDetailSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading collection request details"
      className="space-y-6"
    >
      <span className="sr-only">
        Loading request details...
      </span>

      <div
        aria-hidden="true"
        className="space-y-6"
      >
        <Skeleton className="h-9 w-36" />

        {/* Request Header */}

        <div className="space-y-5 rounded-2xl border bg-card p-6">
          <Skeleton className="h-4 w-32" />

          <Skeleton className="h-9 w-4/5 max-w-sm" />

          <Skeleton className="h-4 w-48" />

          <div className="flex flex-wrap gap-3 border-t pt-5">
            {Array.from(
              { length: 3 },
              (_, index) => (
                <Skeleton
                  key={index}
                  className="h-7 w-24 rounded-full"
                />
              )
            )}
          </div>
        </div>

        {/* Request Detail Content */}

        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-5">
            {Array.from(
              { length: 3 },
              (_, index) => (
                <div
                  key={index}
                  className="space-y-5 rounded-2xl border bg-card p-6"
                >
                  <Skeleton className="h-6 w-40" />

                  <Skeleton className="h-4 w-full" />

                  <Skeleton className="h-4 w-3/4" />

                  <Skeleton className="h-24 w-full rounded-xl" />
                </div>
              )
            )}
          </div>

          <div className="space-y-5">
            <div className="space-y-5 rounded-2xl border bg-card p-6">
              <Skeleton className="h-6 w-40" />

              <Skeleton className="h-24 w-full rounded-xl" />

              <Skeleton className="h-4 w-full" />

              <Skeleton className="h-20 w-full rounded-xl" />
            </div>

            <div className="space-y-5 rounded-2xl border bg-card p-6">
              <Skeleton className="h-6 w-40" />

              {Array.from(
                { length: 4 },
                (_, index) => (
                  <div
                    key={index}
                    className="flex gap-3"
                  >
                    <Skeleton className="size-10 shrink-0 rounded-full" />

                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-5 w-24" />

                      <Skeleton className="h-3 w-3/4" />
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}