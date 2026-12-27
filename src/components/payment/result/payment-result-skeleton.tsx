
import { Skeleton } from "@/components/ui/skeleton";

// =====================================
// Payment Result Skeleton
// =====================================

export function PaymentResultSkeleton() {
  return (
    <main
      id="main-content"
      aria-busy="true"
      className="
        flex min-h-svh items-center
        justify-center px-4 py-10
        sm:px-6
      "
    >
      <section
        role="status"
        aria-label="Verifying payment information"
        className="
          w-full max-w-xl space-y-6
          rounded-3xl border bg-card
          p-6 shadow-sm sm:p-8
        "
      >
        <span className="sr-only">
          Verifying payment information...
        </span>

        <div
          aria-hidden="true"
          className="space-y-6"
        >
          {/* Result Heading */}

          <div className="flex flex-col items-center gap-4">
            <Skeleton className="size-20 rounded-full" />

            <Skeleton className="h-8 w-64 max-w-full" />

            <Skeleton className="h-4 w-full max-w-sm" />

            <Skeleton className="h-4 w-4/5" />
          </div>

          {/* Payment Amount */}

          <div className="flex flex-col items-center gap-3 rounded-2xl border p-6">
            <Skeleton className="h-4 w-32" />

            <Skeleton className="h-10 w-40" />

            <Skeleton className="h-4 w-20" />
          </div>

          {/* Transaction Information */}

          <div className="space-y-4 rounded-xl border p-4">
            {Array.from(
              { length: 5 },

              (_, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between gap-4"
                >
                  <Skeleton className="h-4 w-28" />

                  <Skeleton className="h-4 w-32 max-w-[45%]" />
                </div>
              )
            )}
          </div>

          {/* Actions */}

          <Skeleton className="h-11 w-full rounded-xl" />

          <Skeleton className="h-11 w-full rounded-xl" />
        </div>
      </section>
    </main>
  );
}
