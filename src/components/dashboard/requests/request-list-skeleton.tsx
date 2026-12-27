import { Skeleton } from "@/components/ui/skeleton";

// =====================================
// Request List Loading Properties
// =====================================

interface RequestListSkeletonProps {
  count?: number;
}

// =====================================
// Request List Loading Skeleton
// =====================================

export function RequestListSkeleton({
  count = 5,
}: RequestListSkeletonProps) {
  return (
    <div
      role="status"
      aria-label="Loading collection requests"
      className="
        overflow-hidden rounded-2xl
        border bg-card
      "
    >
      <span className="sr-only">
        Loading collection requests...
      </span>

      <div aria-hidden="true">

        {/* Desktop Header */}

        <div className="hidden grid-cols-6 gap-4 border-b bg-muted/30 p-5 xl:grid">
          {Array.from(
            { length: 6 },
            (_, index) => (
              <Skeleton
                key={index}
                className="h-4 w-4/5"
              />
            )
          )}
        </div>

        {/* Loading Rows */}

        <div className="divide-y">
          {Array.from(
            { length: count },
            (_, index) => (
              <div
                key={index}
                className="
                  grid gap-4 p-5
                  sm:grid-cols-2
                  xl:grid-cols-6
                  xl:items-center
                "
              >
                <div className="space-y-2">
                  <Skeleton className="h-5 w-36" />

                  <Skeleton className="h-3 w-24" />
                </div>

                <Skeleton className="h-7 w-24 rounded-full" />

                <Skeleton className="h-7 w-20 rounded-full" />

                <div className="space-y-2">
                  <Skeleton className="h-4 w-24" />

                  <Skeleton className="h-3 w-16" />
                </div>

                <Skeleton className="h-5 w-24" />

                <Skeleton className="h-9 w-20 rounded-lg" />
              </div>
            )
          )}
        </div>

      </div>
    </div>
  );
}