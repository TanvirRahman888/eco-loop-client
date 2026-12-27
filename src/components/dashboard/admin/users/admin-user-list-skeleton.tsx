
import { Skeleton } from "@/components/ui/skeleton";

// =====================================
// Administrator User List Skeleton
// =====================================

export function AdminUserListSkeleton() {
  return (
    <div
      role="status"
      aria-label="Loading user accounts"
      className="space-y-5"
    >
      <span className="sr-only">
        Loading user accounts...
      </span>

      <div
        aria-hidden="true"
        className="space-y-5"
      >
        {/* Result Summary */}

        <Skeleton className="h-4 w-40" />

        {/* Desktop User List */}

        <div
          className="
            hidden overflow-hidden
            rounded-2xl border bg-card
            lg:block
          "
        >
          <div className="grid grid-cols-5 gap-4 border-b bg-muted/40 p-4">
            {Array.from(
              { length: 5 },
              (_, index) => (
                <Skeleton
                  key={index}
                  className="h-4 w-24 max-w-full"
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
                  grid grid-cols-5
                  items-center gap-4
                  border-b p-4
                  last:border-b-0
                "
              >
                <div className="flex items-center gap-3">
                  <Skeleton className="size-10 shrink-0 rounded-full" />

                  <div className="min-w-0 space-y-2">
                    <Skeleton className="h-4 w-28 max-w-full" />

                    <Skeleton className="h-3 w-32 max-w-full" />
                  </div>
                </div>

                <Skeleton className="h-5 w-20 rounded-full" />

                <Skeleton className="h-5 w-20 rounded-full" />

                <Skeleton className="h-4 w-24" />

                <Skeleton className="h-8 w-20 justify-self-end" />
              </div>
            )
          )}
        </div>

        {/* Mobile User Cards */}

        <div className="grid gap-4 sm:grid-cols-2 lg:hidden">
          {Array.from(
            { length: 4 },
            (_, index) => (
              <div
                key={index}
                className="
                  space-y-4 rounded-2xl
                  border bg-card p-5
                "
              >
                <div className="flex items-center gap-3">
                  <Skeleton className="size-12 shrink-0 rounded-full" />

                  <div className="min-w-0 flex-1 space-y-2">
                    <Skeleton className="h-5 w-32 max-w-full" />

                    <Skeleton className="h-4 w-40 max-w-full" />
                  </div>
                </div>

                <Skeleton className="h-5 w-24 rounded-full" />

                <Skeleton className="h-4 w-32" />

                <div className="flex gap-3">
                  <Skeleton className="h-9 flex-1" />

                  <Skeleton className="h-9 flex-1" />
                </div>
              </div>
            )
          )}
        </div>

        {/* Pagination */}

        <div className="flex justify-center gap-3">
          <Skeleton className="size-9 rounded-lg" />

          <Skeleton className="size-9 rounded-lg" />

          <Skeleton className="size-9 rounded-lg" />
        </div>
      </div>
    </div>
  );
}

// =====================================
// Full User Management Page Skeleton
// =====================================

export function AdminUserManagementSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-4 rounded-2xl border bg-card p-6">
        <Skeleton className="h-9 w-64 max-w-full" />

        <Skeleton className="h-4 w-full max-w-xl" />

        <Skeleton className="h-10 w-32" />
      </div>

      <div className="space-y-4 rounded-2xl border bg-card p-6">
        <Skeleton className="h-5 w-40" />

        <div className="grid gap-4 md:grid-cols-3">
          <Skeleton className="h-10 w-full" />

          <Skeleton className="h-10 w-full" />

          <Skeleton className="h-10 w-full" />
        </div>
      </div>

      <AdminUserListSkeleton />
    </div>
  );
}
