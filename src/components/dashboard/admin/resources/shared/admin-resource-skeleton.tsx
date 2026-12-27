
import { Skeleton } from "@/components/ui/skeleton";

// =====================================
// Resource List Skeleton
// =====================================

export function AdminResourceListSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading resources"
      className="space-y-5"
    >
      <span className="sr-only">
        Loading resources...
      </span>

      <div
        aria-hidden="true"
        className="space-y-5"
      >
        <Skeleton className="h-4 w-40" />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from(
            { length: 6 },
            (_, index) => (
              <div
                key={index}
                className="
                  min-w-0 space-y-4
                  rounded-2xl border
                  bg-card p-5
                "
              >
                <div className="flex items-start justify-between gap-3">
                  <Skeleton className="size-12 rounded-xl" />

                  <Skeleton className="h-6 w-20 rounded-full" />
                </div>

                <Skeleton className="h-5 w-40 max-w-full" />

                <div className="space-y-2">
                  <Skeleton className="h-4 w-full" />

                  <Skeleton className="h-4 w-4/5" />
                </div>

                <Skeleton className="h-8 w-28" />

                <div className="flex gap-2 border-t pt-4">
                  <Skeleton className="h-9 flex-1" />

                  <Skeleton className="h-9 flex-1" />

                  <Skeleton className="size-9" />
                </div>
              </div>
            )
          )}
        </div>

        <div className="flex justify-center gap-3">
          <Skeleton className="h-9 w-24" />

          <Skeleton className="h-9 w-12" />

          <Skeleton className="h-9 w-24" />
        </div>
      </div>
    </div>
  );
}

// =====================================
// Full Resource Management Skeleton
// =====================================

export function AdminResourceManagementSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-4 rounded-2xl border bg-card p-6">
        <Skeleton className="h-8 w-64 max-w-full" />

        <Skeleton className="h-4 w-full max-w-xl" />

        <div className="flex gap-3">
          <Skeleton className="h-10 w-28" />

          <Skeleton className="h-10 w-36" />
        </div>
      </div>

      <div className="space-y-4 rounded-2xl border bg-card p-6">
        <Skeleton className="h-5 w-40" />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from(
            { length: 4 },
            (_, index) => (
              <div
                key={index}
                className="space-y-2"
              >
                <Skeleton className="h-3 w-24" />

                <Skeleton className="h-10 w-full" />
              </div>
            )
          )}
        </div>
      </div>

      <AdminResourceListSkeleton />
    </div>
  );
}
