
import { Skeleton } from "@/components/ui/skeleton";

// =====================================
// Payment Listing Skeleton
// =====================================

export function AdminPaymentListSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading payment transactions"
      className="space-y-4"
    >
      <span className="sr-only">
        Loading payment transactions...
      </span>

      <div
        aria-hidden="true"
        className="space-y-4"
      >
        <Skeleton className="h-4 w-48" />

        {/* Desktop Table Skeleton */}

        <div className="hidden overflow-hidden rounded-2xl border bg-card lg:block">
          <div className="grid grid-cols-6 gap-4 border-b bg-muted/30 p-4">
            {Array.from(
              { length: 6 },
              (_, index) => (
                <Skeleton
                  key={index}
                  className="h-4 w-full max-w-24"
                />
              )
            )}
          </div>

          {Array.from(
            { length: 6 },
            (_, index) => (
              <div
                key={index}
                className="
                  grid grid-cols-6
                  items-center gap-4
                  border-b p-4
                  last:border-b-0
                "
              >
                {Array.from(
                  { length: 6 },
                  (_, column) => (
                    <Skeleton
                      key={column}
                      className={
                        column === 5
                          ? "h-8 w-20"
                          : "h-5 w-full"
                      }
                    />
                  )
                )}
              </div>
            )
          )}
        </div>

        {/* Mobile Card Skeleton */}

        <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
          {Array.from(
            { length: 4 },
            (_, index) => (
              <div
                key={index}
                className="space-y-4 rounded-2xl border bg-card p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <Skeleton className="size-10 rounded-xl" />

                  <Skeleton className="h-6 w-20 rounded-full" />
                </div>

                <Skeleton className="h-5 w-full" />

                <Skeleton className="h-8 w-28" />

                <Skeleton className="h-4 w-4/5" />

                <Skeleton className="h-9 w-full" />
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
// Payment Details Skeleton
// =====================================

export function AdminPaymentDetailSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading payment details"
      className="space-y-5"
    >
      <Skeleton className="h-28 w-full rounded-xl" />

      <div className="grid gap-3 sm:grid-cols-2">
        {Array.from(
          { length: 6 },
          (_, index) => (
            <div
              key={index}
              className="space-y-3 rounded-xl border p-4"
            >
              <Skeleton className="h-3 w-24" />

              <Skeleton className="h-5 w-full" />
            </div>
          )
        )}
      </div>

      <Skeleton className="h-32 w-full rounded-xl" />
    </div>
  );
}

// =====================================
// Full Payment Management Skeleton
// =====================================

export function AdminPaymentManagementSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-4 rounded-2xl border bg-card p-6">
        <Skeleton className="h-8 w-64 max-w-full" />

        <Skeleton className="h-4 w-full max-w-xl" />

        <Skeleton className="h-10 w-28" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from(
          { length: 4 },
          (_, index) => (
            <div
              key={index}
              className="space-y-4 rounded-2xl border bg-card p-5"
            >
              <Skeleton className="h-4 w-32" />

              <Skeleton className="h-9 w-24" />

              <Skeleton className="h-3 w-full" />
            </div>
          )
        )}
      </div>

      <div className="space-y-4 rounded-2xl border bg-card p-6">
        <Skeleton className="h-5 w-40" />

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {Array.from(
            { length: 8 },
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

      <AdminPaymentListSkeleton />
    </div>
  );
}
