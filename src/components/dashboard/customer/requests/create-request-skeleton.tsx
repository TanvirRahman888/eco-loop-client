import { Skeleton } from "@/components/ui/skeleton";

// =====================================
// Create Request Loading Skeleton
// =====================================

export function CreateRequestSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading collection request form"
      className="space-y-6"
    >
      <span className="sr-only">
        Loading collection request form...
      </span>

      <div
        aria-hidden="true"
        className="space-y-6"
      >
        <div className="space-y-3">
          <Skeleton className="h-9 w-4/5 max-w-md" />

          <Skeleton className="h-4 w-full max-w-lg" />
        </div>

        <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
          <div className="space-y-5">
            {Array.from(
              { length: 3 },
              (_, index) => (
                <div
                  key={index}
                  className="space-y-5 rounded-2xl border bg-card p-6"
                >
                  <Skeleton className="h-7 w-44" />

                  <Skeleton className="h-4 w-28" />

                  <Skeleton className="h-11 w-full" />

                  <Skeleton className="h-4 w-24" />

                  <Skeleton className="h-11 w-full" />
                </div>
              )
            )}
          </div>

          <div className="space-y-5 rounded-2xl border bg-card p-6">
            <Skeleton className="h-7 w-44" />

            <Skeleton className="h-4 w-full" />

            <Skeleton className="h-24 w-full" />

            <Skeleton className="h-12 w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}