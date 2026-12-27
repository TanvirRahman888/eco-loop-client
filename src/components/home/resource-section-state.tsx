
"use client";

import {
  AlertCircle,
  PackageOpen,
  RefreshCw,
  LoaderCircle,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { Skeleton } from "@/components/ui/skeleton";

// =====================================
// Resource Loading State
// =====================================

interface ResourceLoadingProps {
  count?: number;

  withImage?: boolean;
}

export function ResourceLoading({
  count = 6,
  withImage = false,
}: ResourceLoadingProps) {
  return (
    <div
      role="status"
      aria-label="Loading resources"
      className="
        grid gap-5 sm:grid-cols-2
        lg:grid-cols-3
      "
    >
      <span className="sr-only">
        Loading resources...
      </span>

      {Array.from(
        { length: count },
        (_, index) => (
          <div
            key={index}
            aria-hidden="true"
            className="
              overflow-hidden rounded-2xl
              border bg-card
            "
          >
            {withImage && (
              <Skeleton className="aspect-16/10 w-full rounded-none" />
            )}

            <div className="space-y-4 p-5">
              {!withImage && (
                <Skeleton className="size-12 rounded-xl" />
              )}

              <Skeleton className="h-6 w-2/3" />

              <Skeleton className="h-4 w-full" />

              <Skeleton className="h-4 w-4/5" />

              <Skeleton className="h-5 w-1/3" />
            </div>
          </div>
        )
      )}
    </div>
  );
}

// =====================================
// Resource Error State
// =====================================

interface ResourceErrorProps {
  title?: string;

  message: string;

  onRetry: () => void;

  isRetrying?: boolean;
}

export function ResourceError({
  title = "Unable to load resources",
  message,
  onRetry,
  isRetrying = false,
}: ResourceErrorProps) {
  return (
    <div
      role="alert"
      className="
        flex flex-col items-center
        gap-4 rounded-2xl border
        border-destructive/20
        bg-card px-6 py-12
        text-center
      "
    >
      <div
        className="
          flex size-14 items-center
          justify-center rounded-full
          bg-destructive/10
          text-destructive
        "
      >
        <AlertCircle
          className="size-7"
          aria-hidden="true"
        />
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-semibold">
          {title}
        </h3>

        <p className="max-w-md text-sm text-muted-foreground">
          {message}
        </p>
      </div>

      <Button
        type="button"
        variant="outline"
        disabled={isRetrying}
        onClick={onRetry}
        className="rounded-xl"
      >
        <RefreshCw
          className={
            isRetrying
              ? "size-4 motion-safe:animate-spin"
              : "size-4"
          }
          aria-hidden="true"
        />

        {isRetrying
          ? "Retrying..."
          : "Try Again"}
      </Button>
    </div>
  );
}

// =====================================
// Resource Empty State
// =====================================

interface ResourceEmptyProps {
  title: string;

  description: string;
}

export function ResourceEmpty({
  title,
  description,
}: ResourceEmptyProps) {
  return (
    <div
      className="
        flex flex-col items-center
        gap-4 rounded-2xl border
        border-dashed bg-card/60
        px-6 py-12 text-center
      "
    >
      <div
        className="
          flex size-14 items-center
          justify-center rounded-full
          bg-muted text-muted-foreground
        "
      >
        <PackageOpen
          className="size-7"
          aria-hidden="true"
        />
      </div>

      <div className="space-y-2">
        <h3 className="text-lg font-semibold">
          {title}
        </h3>

        <p className="max-w-md text-sm text-muted-foreground">
          {description}
        </p>
      </div>
    </div>
  );
}

// =====================================
// Background Refresh State
// =====================================

interface ResourceRefreshProps {
  isRefreshing: boolean;

  error?: string | null;

  onRetry: () => void;
}

export function ResourceRefresh({
  isRefreshing,
  error,
  onRetry,
}: ResourceRefreshProps) {
  if (isRefreshing) {
    return (
      <div
        role="status"
        className="
          flex items-center gap-2
          text-xs text-muted-foreground
        "
      >
        <LoaderCircle
          className="size-4 motion-safe:animate-spin"
          aria-hidden="true"
        />

        Updating information...
      </div>
    );
  }

  if (!error) {
    return null;
  }

  return (
    <div
      role="alert"
      className="
        flex flex-wrap items-center
        justify-between gap-3
        rounded-xl border
        border-amber-500/25
        bg-amber-500/5 p-3
      "
    >
      <p className="text-sm text-muted-foreground">
        Unable to refresh information.
        Previously loaded data is displayed.
      </p>

      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={onRetry}
      >
        Retry
      </Button>
    </div>
  );
}
