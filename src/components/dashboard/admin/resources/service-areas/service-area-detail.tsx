
"use client";

import { useState } from "react";

import {
  MapPin,
  Building2,
  Eye,
  RefreshCw,
} from "lucide-react";

import { Button } from "@/components/ui/button";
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
  useAdminServiceArea,
} from "@/hooks/queries/use-resources";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import {
  formatDateTime,
} from "@/lib/formatters";

import {
  isValidResourceId,
} from "@/lib/resources/admin-resource-management";

import type {
  AdminServiceArea,
} from "@/types/service-area";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

// =====================================
// Service Area Summary
// =====================================

export function ServiceAreaSummary({
  area,
}: {
  area: AdminServiceArea;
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
          <MapPin className="size-6" />
        </div>

        <div className="min-w-0 space-y-1">
          <h3 className="wrap-break-word text-lg font-semibold">
            {area.name}
          </h3>

          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Building2 className="size-4 shrink-0" />

            <span className="wrap-break-word">
              {area.city}
            </span>
          </div>
        </div>
      </div>

      <p className="line-clamp-4 text-sm leading-relaxed text-muted-foreground">
        {area.description}
      </p>

      <div className="space-y-1 rounded-xl border bg-muted/30 p-4">
        <p className="text-xs text-muted-foreground">
          Collection availability
        </p>

        <p className="text-sm font-medium">
          {area.isActive
            ? "Available for new requests"
            : "Unavailable for new requests"}
        </p>
      </div>
    </div>
  );
}

// =====================================
// Service Area Detail Properties
// =====================================

interface ServiceAreaDetailProps {
  id: string;

  scope: ProtectedQueryScope;
}

// =====================================
// Protected Service Area Details
// =====================================

function ServiceAreaDetailContent({
  id,

  scope,
}: ServiceAreaDetailProps) {
  const query =
    useAdminServiceArea(
      scope,
      id
    );

  const state =
    resolveQueryState(query);

  if (state.status === "loading") {
    return (
      <div className="space-y-4">
        <Skeleton className="h-8 w-48" />

        <Skeleton className="h-24 w-full" />

        <Skeleton className="h-32 w-full" />
      </div>
    );
  }

  if (state.status !== "success") {
    return (
      <ErrorState
        title="Service area details unavailable"
        description={
          state.status === "error"
            ? state.message
            : "Unable to load this service area."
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

  const area = state.data;

  if (
    !area ||
    area._id !== id
  ) {
    return (
      <ErrorState
        title="Invalid service area information"
        description="The returned area does not match the selected resource."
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
          Unable to refresh service area
          information. Previously loaded
          information is shown.
        </p>
      )}

      {/* Location Identity */}

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-muted">
            <MapPin className="size-6 text-muted-foreground" />
          </div>

          <div className="min-w-0 space-y-1">
            <h3 className="wrap-break-word text-xl font-bold">
              {area.name}
            </h3>

            <p className="wrap-break-word text-sm text-muted-foreground">
              {area.city}
            </p>
          </div>
        </div>

        <ResourceAvailabilityBadge
          isActive={area.isActive}
        />
      </div>

      {/* Area Description */}

      <div className="space-y-2 rounded-xl border p-4">
        <p className="text-xs text-muted-foreground">
          Collection coverage description
        </p>

        <p className="whitespace-pre-wrap wrap-break-word text-sm leading-relaxed">
          {area.description}
        </p>
      </div>

      {/* Record Dates */}

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border p-4">
          <p className="text-xs text-muted-foreground">
            Created
          </p>

          <p className="mt-1 text-sm font-medium">
            {formatDateTime(area.createdAt)}
          </p>
        </div>

        <div className="rounded-xl border p-4">
          <p className="text-xs text-muted-foreground">
            Last updated
          </p>

          <p className="mt-1 text-sm font-medium">
            {formatDateTime(area.updatedAt)}
          </p>
        </div>
      </div>

      {/* Resource Identifier */}

      <div className="space-y-1 rounded-xl border p-4">
        <p className="text-xs text-muted-foreground">
          Service area identifier
        </p>

        <p className="break-all font-mono text-xs">
          {area._id}
        </p>
      </div>
    </div>
  );
}

// =====================================
// Service Area Detail Dialog
// =====================================

export function ServiceAreaDetailDialog({
  id,

  scope,

  disabled = false,
}: ServiceAreaDetailProps & {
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
          sm:max-w-xl
        "
      >
        <DialogHeader>
          <DialogTitle>
            Service area details
          </DialogTitle>

          <DialogDescription>
            Review collection coverage,
            location and availability.
          </DialogDescription>
        </DialogHeader>

        {open && validId && (
          <ServiceAreaDetailContent
            id={id}
            scope={scope}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
