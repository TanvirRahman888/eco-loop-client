
import { Skeleton } from "@/components/ui/skeleton";

// =====================================
// Customer Payment List Skeleton
// =====================================

export function CustomerPaymentListSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading payment history"
      className="space-y-4"
    >
      <span className="sr-only">
        Loading payment history...
      </span>

      <div
        aria-hidden="true"
        className="space-y-4"
      >
        <Skeleton className="h-5 w-48" />

        {/* Desktop Table */}

        <div className="hidden overflow-hidden rounded-2xl border bg-card lg:block">
          <div className="grid grid-cols-5 gap-4 border-b bg-muted/30 p-4">
            {Array.from(
              { length: 5 },
              (_, index) => (
                <Skeleton
                  key={index}
                  className="h-4 w-full max-w-24"
                />
              )
            )}
          </div>

          {Array.from(
            { length: 5 },
            (_, index) => (
              <div
                key={index}
                className="
                  grid grid-cols-5
                  items-center gap-4
                  border-b p-4
                  last:border-b-0
                "
              >
                {Array.from(
                  { length: 5 },
                  (_, column) => (
                    <Skeleton
                      key={column}
                      className={
                        column === 4
                          ? "h-8 w-24"
                          : "h-5 w-full"
                      }
                    />
                  )
                )}
              </div>
            )
          )}
        </div>

        {/* Mobile Cards */}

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
// Customer Payment Details Skeleton
// =====================================

export function CustomerPaymentDetailSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading payment details"
      className="space-y-5"
    >
      <Skeleton className="h-36 w-full rounded-xl" />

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
// Customer Payment Management Skeleton
// =====================================

export function CustomerPaymentManagementSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-4 rounded-2xl border bg-card p-6">
        <Skeleton className="h-8 w-48 max-w-full" />

        <Skeleton className="h-4 w-full max-w-xl" />

        <div className="flex gap-3">
          <Skeleton className="h-10 w-28" />

          <Skeleton className="h-10 w-28" />
        </div>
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

        <div className="grid gap-4 md:grid-cols-3">
          {Array.from(
            { length: 3 },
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

      <CustomerPaymentListSkeleton />
    </div>
  );
}
