import { Skeleton } from "@/components/ui/skeleton";

// =====================================
// Profile Loading Skeleton
// =====================================

export function ProfileSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading account profile"
      className="space-y-6"
    >
      <span className="sr-only">
        Loading your profile...
      </span>

      <div
        aria-hidden="true"
        className="space-y-6"
      >
        {/* Page Heading */}

        <div className="space-y-3">
          <Skeleton className="h-9 w-40" />

          <Skeleton className="h-4 w-full max-w-md" />
        </div>

        {/* Profile Header */}

        <div className="flex flex-col gap-5 rounded-2xl border bg-card p-6 sm:flex-row sm:items-center">
          <Skeleton className="size-24 shrink-0 rounded-full" />

          <div className="flex-1 space-y-3">
            <Skeleton className="h-7 w-48 max-w-full" />

            <Skeleton className="h-4 w-56 max-w-full" />

            <div className="flex gap-2">
              <Skeleton className="h-7 w-24 rounded-full" />

              <Skeleton className="h-7 w-20 rounded-full" />
            </div>
          </div>
        </div>

        {/* Profile Information */}

        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-6 rounded-2xl border bg-card p-6">
            <Skeleton className="h-6 w-44" />

            {Array.from(
              { length: 4 },
              (_, index) => (
                <div
                  key={index}
                  className="space-y-2"
                >
                  <Skeleton className="h-4 w-28" />

                  <Skeleton className="h-11 w-full rounded-lg" />
                </div>
              )
            )}

            <Skeleton className="h-11 w-36 rounded-xl" />
          </div>

          <div className="space-y-5 rounded-2xl border bg-card p-6">
            <Skeleton className="h-6 w-40" />

            {Array.from(
              { length: 4 },
              (_, index) => (
                <div
                  key={index}
                  className="space-y-2"
                >
                  <Skeleton className="h-3 w-24" />

                  <Skeleton className="h-5 w-32" />
                </div>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}