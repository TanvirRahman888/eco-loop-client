
"use client";

import {
  useState,
} from "react";

import {
  Eye,
  Recycle,
  RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import {
  ErrorState,
} from "@/components/shared/error-state";

import {
  ResourceAvailabilityBadge,
} from "@/components/dashboard/admin/resources/shared/admin-resource-list";

import {
  useAdminWasteCategory,
} from "@/hooks/queries/use-resources";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import {
  formatCurrency,
  formatDateTime,
} from "@/lib/formatters";

import {
  isValidResourceId,
} from "@/lib/resources/admin-resource-management";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

import type {
  AdminWasteCategory,
} from "@/types/waste-category";

// =====================================
// Category Summary
// =====================================

export function WasteCategorySummary({
  category,
}: {
  category: AdminWasteCategory;
}) {
  return (
    <div className="min-w-0 space-y-4">
      <div className="flex items-start gap-3">
        <div
          className="
            flex size-12 shrink-0
            items-center justify-center
            rounded-xl bg-emerald-500/10
            text-emerald-700
            dark:text-emerald-400
          "
        >
          <Recycle className="size-6" />
        </div>

        <div className="min-w-0 space-y-1">
          <h3 className="wrap-break-word text-lg font-semibold">
            {category.name}
          </h3>

          <p className="break-all text-xs text-muted-foreground">
            {category.slug}
          </p>
        </div>
      </div>

      <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
        {category.description}
      </p>

      <div className="rounded-xl border bg-muted/30 p-4">
        <p className="text-xs text-muted-foreground">
          Collection fee per kg
        </p>

        <p className="mt-1 text-2xl font-bold tracking-tight">
          {formatCurrency(
            category.pricePerKg
          )}
        </p>
      </div>

      {category.examples.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {category.examples
            .slice(0, 3)
            .map((example, index) => (
              <Badge
                key={`${index}:${example}`}
                variant="secondary"
                className="max-w-full whitespace-normal"
              >
                {example}
              </Badge>
            ))}

          {category.examples.length > 3 && (
            <Badge variant="outline">
              +{category.examples.length - 3} more
            </Badge>
          )}
        </div>
      )}
    </div>
  );
}

// =====================================
// Category Detail Properties
// =====================================

interface WasteCategoryDetailProps {
  id: string;

  scope: ProtectedQueryScope;
}

// =====================================
// Protected Category Detail Content
// =====================================

function WasteCategoryDetailContent({
  id,

  scope,
}: WasteCategoryDetailProps) {
  const query =
    useAdminWasteCategory(
      scope,
      id
    );

  const state =
    resolveQueryState(query);

  if (state.status === "loading") {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />

        <Skeleton className="h-32 w-full" />

        <Skeleton className="h-24 w-full" />
      </div>
    );
  }

  if (state.status !== "success") {
    return (
      <ErrorState
        title="Category details unavailable"
        description={
          state.status === "error"
            ? state.message
            : "Unable to load this waste category."
        }
        action={
          <Button
            type="button"
            variant="outline"
            disabled={query.isFetching}
            onClick={() => {
              void query.refetch();
            }}
          >
            <RefreshCw className="size-4" />

            Try Again
          </Button>
        }
      />
    );
  }

  const category = state.data;

  if (
    !category ||
    category._id !== id
  ) {
    return (
      <ErrorState
        title="Invalid category information"
        description="The returned category does not match the selected resource."
      />
    );
  }

  return (
    <div className="space-y-5">

      {state.refreshError && (
        <p
          role="alert"
          className="rounded-xl bg-warning-muted p-3 text-xs text-warning"
        >
          Unable to refresh category details.
          Previously loaded information is shown.
        </p>
      )}

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 space-y-1">
          <h3 className="wrap-break-word text-xl font-bold">
            {category.name}
          </h3>

          <p className="break-all text-xs text-muted-foreground">
            {category.slug}
          </p>
        </div>

        <ResourceAvailabilityBadge
          isActive={category.isActive}
        />
      </div>

      <div className="space-y-2 rounded-xl border p-4">
        <p className="text-xs font-medium text-muted-foreground">
          Description
        </p>

        <p className="whitespace-pre-wrap wrap-break-word text-sm leading-relaxed">
          {category.description}
        </p>
      </div>

      <div className="rounded-xl border bg-muted/30 p-4">
        <p className="text-xs text-muted-foreground">
          Price per kilogram
        </p>

        <p className="mt-2 text-2xl font-bold">
          {formatCurrency(
            category.pricePerKg
          )}
        </p>
      </div>

      <div className="space-y-3 rounded-xl border p-4">
        <p className="text-sm font-medium">
          Accepted material examples
        </p>

        {category.examples.length > 0 ? (
          <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
            {category.examples.map(
              (example, index) => (
                <li
                  key={`${index}:${example}`}
                  className="wrap-break-word"
                >
                  {example}
                </li>
              )
            )}
          </ul>
        ) : (
          <p className="text-sm text-muted-foreground">
            No examples provided.
          </p>
        )}
      </div>

      <div className="space-y-2 rounded-xl border p-4">
        <p className="text-xs font-medium text-muted-foreground">
          Category image URL
        </p>

        <p className="break-all text-sm">
          {category.image}
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border p-4">
          <p className="text-xs text-muted-foreground">
            Created
          </p>

          <p className="mt-1 text-sm font-medium">
            {formatDateTime(category.createdAt)}
          </p>
        </div>

        <div className="rounded-xl border p-4">
          <p className="text-xs text-muted-foreground">
            Last updated
          </p>

          <p className="mt-1 text-sm font-medium">
            {formatDateTime(category.updatedAt)}
          </p>
        </div>
      </div>

      <div className="space-y-1 rounded-xl border p-4">
        <p className="text-xs text-muted-foreground">
          Category identifier
        </p>

        <p className="break-all font-mono text-xs">
          {category._id}
        </p>
      </div>
    </div>
  );
}

// =====================================
// Category Detail Dialog
// =====================================

export function WasteCategoryDetailDialog({
  id,

  scope,

  disabled = false,
}: WasteCategoryDetailProps & {
  disabled?: boolean;
}) {
  const [open, setOpen] =
    useState(false);

  const validId =
    isValidResourceId(id);

  return (
    <Dialog
      open={open}
      onOpenChange={(nextOpen) => {
        if (
          nextOpen &&
          (disabled || !validId)
        ) {
          return;
        }

        setOpen(nextOpen);
      }}
    >
      <DialogTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={
            disabled ||
            !validId
          }
        >
          <Eye className="size-4" />

          Details
        </Button>
      </DialogTrigger>

      <DialogContent
        className="
          max-h-[85dvh]
          max-w-[calc(100%-2rem)]
          overflow-y-auto
          sm:max-w-2xl
        "
      >
        <DialogHeader>
          <DialogTitle>
            Waste category details
          </DialogTitle>

          <DialogDescription>
            Review waste category information,
            pricing and accepted materials.
          </DialogDescription>
        </DialogHeader>

        {open && validId && (
          <WasteCategoryDetailContent
            id={id}
            scope={scope}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
