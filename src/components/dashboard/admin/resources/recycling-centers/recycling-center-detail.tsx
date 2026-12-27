
"use client";

import {
  useState,
  type ReactNode,
} from "react";

import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Recycle,
  Eye,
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
  useAdminRecyclingCenter,
  useAdminWasteCategory,
} from "@/hooks/queries/use-resources";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import {
  formatDateTime,
  formatNumber,
} from "@/lib/formatters";

import {
  isValidResourceId,
  isValidManagedResource,
} from "@/lib/resources/admin-resource-management";

import type {
  AdminRecyclingCenter,
} from "@/types/recycling-center";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

// =====================================
// Recycling Center Summary
// =====================================

export function RecyclingCenterSummary({
  center,
}: {
  center: AdminRecyclingCenter;
}) {
  return (
    <div className="min-w-0 space-y-4">

      {/* Center Identity */}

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
          <Building2 className="size-6" />
        </div>

        <div className="min-w-0 space-y-2">
          <h3 className="wrap-break-word text-lg font-semibold">
            {center.name}
          </h3>

          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <MapPin className="size-4 shrink-0" />

            <span className="wrap-break-word">
              {center.city}
            </span>
          </div>
        </div>
      </div>

      {/* Description */}

      {center.description && (
        <p className="line-clamp-3 wrap-break-word text-sm leading-relaxed text-muted-foreground">
          {center.description}
        </p>
      )}

      {/* Address */}

      <div className="flex items-start gap-3 rounded-xl border p-3">
        <MapPin
          className="mt-0.5 size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />

        <div className="min-w-0 space-y-1">
          <p className="text-xs text-muted-foreground">
            Facility address
          </p>

          <p className="line-clamp-3 wrap-break-word text-sm">
            {center.address}
          </p>
        </div>
      </div>

      {/* Accepted Category Count */}

      <div className="flex items-center gap-3 rounded-xl border bg-muted/30 p-4">
        <Recycle
          className="size-6 shrink-0 text-primary"
          aria-hidden="true"
        />

        <div className="space-y-1">
          <p className="text-xs text-muted-foreground">
            Accepted waste categories
          </p>

          <p className="text-xl font-bold">
            {formatNumber(
              center.acceptedCategories.length
            )}
          </p>
        </div>
      </div>

      {/* Contact Information */}

      <div className="space-y-2 text-sm">
        {center.phone && (
          <div className="flex min-w-0 items-center gap-2">
            <Phone
              className="size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />

            <span className="wrap-break-word">
              {center.phone}
            </span>
          </div>
        )}

        {center.email && (
          <div className="flex min-w-0 items-center gap-2">
            <Mail
              className="size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />

            <span className="min-w-0 wrap-break-word">
              {center.email}
            </span>
          </div>
        )}

        {!center.phone &&
          !center.email && (
            <p className="text-xs text-muted-foreground">
              Contact information not provided.
            </p>
          )}
      </div>
    </div>
  );
}

// =====================================
// Recycling Center Detail Field
// =====================================

function DetailField({
  label,

  children,
}: {
  label: string;

  children: ReactNode;
}) {
  return (
    <div className="min-w-0 space-y-2 rounded-xl border p-4">
      <p className="text-xs font-medium text-muted-foreground">
        {label}
      </p>

      <div className="wrap-break-word text-sm">
        {children}
      </div>
    </div>
  );
}

// =====================================
// Accepted Category Detail
// =====================================

function AcceptedCategoryDetail({
  categoryId,

  scope,
}: {
  categoryId: string;

  scope: ProtectedQueryScope;
}) {
  const query =
    useAdminWasteCategory(
      scope,
      categoryId
    );

  if (query.isPending) {
    return (
      <Skeleton className="h-7 w-32 rounded-full" />
    );
  }

  const category =
    query.data;

  if (
    !category ||
    category._id !== categoryId
  ) {
    return (
      <div className="space-y-1 rounded-lg border p-3">
        <p className="text-xs text-muted-foreground">
          Category information unavailable
        </p>

        <p className="break-all font-mono text-xs">
          {categoryId}
        </p>
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border p-3">
      <span className="wrap-break-word text-sm font-medium">
        {category.name}
      </span>

      <Badge
        variant={
          category.isActive
            ? "secondary"
            : "outline"
        }
      >
        {category.isActive
          ? "Active"
          : "Inactive"}
      </Badge>
    </div>
  );
}

// =====================================
// Recycling Center Detail Properties
// =====================================

interface RecyclingCenterDetailProps {
  id: string;

  scope: ProtectedQueryScope;
}

// =====================================
// Protected Recycling Center Detail
// =====================================

function RecyclingCenterDetailContent({
  id,

  scope,
}: RecyclingCenterDetailProps) {
  const query =
    useAdminRecyclingCenter(
      scope,
      id
    );

  const state =
    resolveQueryState(query);

  if (state.status === "loading") {
    return (
      <div
        role="status"
        aria-label="Loading recycling center details"
        className="space-y-4"
      >
        <Skeleton className="h-8 w-48" />

        <Skeleton className="h-24 w-full" />

        <Skeleton className="h-32 w-full" />

        <Skeleton className="h-20 w-full" />
      </div>
    );
  }

  if (state.status !== "success") {
    return (
      <ErrorState
        title="Recycling center details unavailable"
        description={
          state.status === "error"
            ? state.message
            : "Unable to load this recycling center."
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

  const center =
    state.data;

  if (
    !center ||
    center._id !== id ||
    !isValidManagedResource(center) ||
    !Array.isArray(
      center.acceptedCategories
    )
  ) {
    return (
      <ErrorState
        title="Invalid recycling center information"
        description="The returned information does not match the selected recycling center."
      />
    );
  }

  return (
    <div className="min-w-0 space-y-5">

      {/* Refresh Warning */}

      {state.refreshError && (
        <p
          role="alert"
          className="
            rounded-xl bg-warning-muted
            p-3 text-xs text-warning
          "
        >
          Unable to refresh center details.
          Previously loaded information
          is displayed.
        </p>
      )}

      {/* Center Identity */}

      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex min-w-0 items-start gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Building2 className="size-6" />
          </div>

          <div className="min-w-0 space-y-1">
            <h3 className="wrap-break-word text-xl font-bold">
              {center.name}
            </h3>

            <p className="wrap-break-word text-sm text-muted-foreground">
              {center.city}
            </p>
          </div>
        </div>

        <ResourceAvailabilityBadge
          isActive={center.isActive}
        />
      </div>

      {/* Facility Information */}

      <DetailField label="Facility address">
        <p className="whitespace-pre-wrap">
          {center.address}
        </p>
      </DetailField>

      <DetailField label="Description">
        <p className="whitespace-pre-wrap leading-relaxed">
          {center.description ||
            "No description provided."}
        </p>
      </DetailField>

      {/* Contact Information */}

      <div className="grid gap-3 sm:grid-cols-2">
        <DetailField label="Phone number">
          {center.phone ||
            "Not provided"}
        </DetailField>

        <DetailField label="Email address">
          {center.email ||
            "Not provided"}
        </DetailField>
      </div>

      {/* Accepted Waste Categories */}

      <div className="space-y-3 rounded-xl border p-4">
        <div className="flex items-center gap-2">
          <Recycle className="size-4 text-primary" />

          <h4 className="text-sm font-semibold">
            Accepted waste categories
          </h4>
        </div>

        {center.acceptedCategories.length === 0 ? (
          <p className="text-xs text-muted-foreground">
            No accepted categories configured.
          </p>
        ) : (
          <div className="space-y-2">
            {Array.from(
              new Set(
                center.acceptedCategories
              )
            ).map((categoryId) =>
              isValidResourceId(categoryId) ? (
                <AcceptedCategoryDetail
                  key={categoryId}
                  categoryId={categoryId}
                  scope={scope}
                />
              ) : (
                <p
                  key={categoryId}
                  className="text-xs text-destructive"
                >
                  Invalid category reference.
                </p>
              )
            )}
          </div>
        )}
      </div>

      {/* Record Dates */}

      <div className="grid gap-3 sm:grid-cols-2">
        <DetailField label="Created">
          {formatDateTime(
            center.createdAt
          )}
        </DetailField>

        <DetailField label="Last updated">
          {formatDateTime(
            center.updatedAt
          )}
        </DetailField>
      </div>

      {/* Internal Record Information */}

      <DetailField label="Center identifier">
        <p className="break-all font-mono text-xs">
          {center._id}
        </p>
      </DetailField>

      <DetailField label="Created by">
        <p className="break-all font-mono text-xs">
          {center.createdBy}
        </p>
      </DetailField>

      <div className="flex justify-end">
        <Button
          type="button"
          variant="outline"
          disabled={query.isFetching}
          onClick={() => {
            void query.refetch();
          }}
        >
          <RefreshCw
            className={
              query.isFetching
                ? "size-4 motion-safe:animate-spin"
                : "size-4"
            }
          />

          Refresh Details
        </Button>
      </div>
    </div>
  );
}

// =====================================
// Recycling Center Detail Dialog
// =====================================

export function RecyclingCenterDetailDialog({
  id,

  scope,

  disabled = false,
}: RecyclingCenterDetailProps & {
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
            Recycling center details
          </DialogTitle>

          <DialogDescription>
            Review facility information,
            operational status and accepted
            waste categories.
          </DialogDescription>
        </DialogHeader>

        {open && validId && (
          <RecyclingCenterDetailContent
            id={id}
            scope={scope}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}
