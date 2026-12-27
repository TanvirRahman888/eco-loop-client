
import type { ReactNode } from "react";

import {
  Badge,
} from "@/components/ui/badge";

import {
  AdminResourceActionDialog,
} from "@/components/dashboard/admin/resources/shared/admin-resource-action-dialog";

import {
  formatDate,
} from "@/lib/formatters";

import type {
  ManagedResource,
  ManagedResourceType,
  ResourceAction,
} from "@/lib/resources/admin-resource-management";

// =====================================
// Resource Listing Properties
// =====================================

interface AdminResourceListProps<
  TResource extends ManagedResource
> {
  resources: TResource[];

  resourceType: ManagedResourceType;

  disabled?: boolean;

  renderSummary: (
    resource: TResource
  ) => ReactNode;

  renderDetail: (
    resource: TResource,

    disabled: boolean
  ) => ReactNode;

  renderEdit: (
    resource: TResource,

    disabled: boolean
  ) => ReactNode;

  onAction: (
    resource: TResource,

    action: ResourceAction
  ) => Promise<void>;

  onFailure?: () => void;
}

// =====================================
// Resource Availability Badge
// =====================================

export function ResourceAvailabilityBadge({
  isActive,
}: {
  isActive: boolean;
}) {
  return (
    <Badge
      variant="outline"
      className={
        isActive
          ? "border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
          : "border-border bg-muted text-muted-foreground"
      }
    >
      <span
        aria-hidden="true"
        className={
          isActive
            ? "size-1.5 rounded-full bg-emerald-500"
            : "size-1.5 rounded-full bg-muted-foreground"
        }
      />

      {isActive
        ? "Active"
        : "Inactive"}
    </Badge>
  );
}

// =====================================
// Responsive Administrator Resource List
// =====================================

export function AdminResourceList<
  TResource extends ManagedResource
>({
  resources,

  resourceType,

  disabled = false,

  renderSummary,

  renderDetail,

  renderEdit,

  onAction,

  onFailure,
}: AdminResourceListProps<TResource>) {
  return (
    <div
      className="
        grid min-w-0 items-stretch
        gap-4 sm:grid-cols-2
        xl:grid-cols-3
      "
    >
      {resources.map((resource) => (
        <article
          key={resource._id}
          className="
            flex min-w-0 flex-col gap-4
            rounded-2xl border bg-card p-5
            transition-shadow hover:shadow-sm
          "
        >
          {/* Resource Status */}

          <div className="flex flex-wrap items-center justify-between gap-2">
            <ResourceAvailabilityBadge
              isActive={resource.isActive}
            />

            <span className="text-xs text-muted-foreground">
              {formatDate(
                resource.createdAt
              )}
            </span>
          </div>

          {/* Resource-specific Content */}

          <div className="min-w-0 flex-1">
            {renderSummary(resource)}
          </div>

          {/* Management Controls */}

          <div className="space-y-3 border-t pt-4">
            <div className="flex flex-wrap gap-2">
              {renderDetail(
                resource,
                disabled
              )}

              {renderEdit(
                resource,
                disabled
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <AdminResourceActionDialog
                key={`${resource._id}:${resource.isActive}`}
                resource={resource}
                resourceType={resourceType}
                action={
                  resource.isActive
                    ? "deactivate"
                    : "activate"
                }
                disabled={disabled}
                onConfirm={onAction}
                onFailure={onFailure}
              />

              <AdminResourceActionDialog
                resource={resource}
                resourceType={resourceType}
                action="remove"
                disabled={disabled}
                onConfirm={onAction}
                onFailure={onFailure}
              />
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
