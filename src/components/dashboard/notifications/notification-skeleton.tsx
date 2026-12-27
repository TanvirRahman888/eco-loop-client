import {
  Skeleton,
} from "@/components/ui/skeleton";

// =====================================
// Notification Skeleton Properties
// =====================================

interface NotificationSkeletonProps {
  count?: number;
}

// =====================================
// Notification Loading Skeleton
// =====================================

export function NotificationSkeleton({
  count = 5,
}: NotificationSkeletonProps) {
  return (
    <div
      aria-busy="true"
      aria-label="Loading notifications"
      className="min-w-0 space-y-4"
    >
      {Array.from({
        length: count,
      }).map((_, index) => (
        <div
          key={index}
          className="rounded-2xl border bg-card p-4 sm:p-5"
        >
          <div className="flex items-start gap-4">

            <Skeleton className="size-10 shrink-0 rounded-xl" />

            <div className="min-w-0 flex-1 space-y-3">

              <Skeleton className="h-3 w-24" />

              <Skeleton className="h-5 w-3/4" />

              <Skeleton className="h-4 w-full" />

              <Skeleton className="h-4 w-2/3" />

              <Skeleton className="h-3 w-28" />

              <div className="flex gap-2">
                <Skeleton className="h-8 w-24 rounded-md" />

                <Skeleton className="h-8 w-28 rounded-md" />
              </div>

            </div>
          </div>
        </div>
      ))}
    </div>
  );
}