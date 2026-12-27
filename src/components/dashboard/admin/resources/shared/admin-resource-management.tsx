"use client";

import {
  useState,
  type ReactNode,
} from "react";

import {
  RefreshCw,
  RotateCcw,
  PackageOpen,
  CircleAlert,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import {
  EmptyState,
} from "@/components/shared/empty-state";

import {
  ErrorState,
} from "@/components/shared/error-state";

import {
  AdminResourceHeader,
} from "@/components/dashboard/admin/resources/shared/admin-resource-header";

import {
  AdminResourceFiltersPanel,
} from "@/components/dashboard/admin/resources/shared/admin-resource-filters";

import {
  AdminResourceListSkeleton,
} from "@/components/dashboard/admin/resources/shared/admin-resource-skeleton";

import {
  AdminResourceList,
} from "@/components/dashboard/admin/resources/shared/admin-resource-list";

import {
  ResourcePagination,
} from "@/components/public/resource-pagination";

import {
  formatNumber,
} from "@/lib/formatters";

import {
  ADMIN_RESOURCE_CONFIG,
  ADMIN_RESOURCE_LIMITS,
  canPerformResourceAction,
  hasActiveResourceFilters,
  isValidManagedResource,
  type ManagedResource,
  type ManagedResourceType,
  type AdminResourceFilters,
  type AdminResourceListData,
  type ResourceAction,
  type ResourceSortOption,
} from "@/lib/resources/admin-resource-management";

// =====================================
// Resource Management Query State
// =====================================

export type ResourceManagementState<
  TResource extends ManagedResource
> =
  | {
      status: "loading" | "pending" | "empty";
    }
  | {
      status: "error";

      message: string;

      canRetry: boolean;
    }
  | {
      status: "success";

      data: AdminResourceListData<TResource>;

      isRefreshing: boolean;

      refreshError?: unknown;
    };


// =====================================
// Resource Mutation Coordinator
// =====================================

type RunMutation = <TResult>(
  operation: () => Promise<TResult>
) => Promise<TResult>;

// =====================================
// Resource Mutation Lock
// =====================================

interface ResourceMutationLock {
  isLocked: () => boolean;

  run: RunMutation;
}

// =====================================
// Create Resource Mutation Lock
// =====================================

function createResourceMutationLock():
  ResourceMutationLock {
  let locked = false;

  function isLocked(): boolean {
    return locked;
  }

  async function run<TResult>(
    operation: () => Promise<TResult>
  ): Promise<TResult> {
    if (locked) {
      throw new Error(
        "Another resource operation is already in progress."
      );
    }

    locked = true;

    try {
      return await operation();
    } finally {
      locked = false;
    }
  }

  return {
    isLocked,

    run,
  };
}

// =====================================
// Resource Management Properties
// =====================================

interface AdminResourceManagementProps<
  TResource extends ManagedResource,
  TSort extends string
> {
  resourceType: ManagedResourceType;

  filters: AdminResourceFilters<TSort>;

  defaultSort: TSort;

  sortOptions:
    readonly ResourceSortOption<TSort>[];

  state: ResourceManagementState<TResource>;

  isFetching: boolean;

  isSearchPending: boolean;

  isMutationPending: boolean;

  isQueryError: boolean;

  onFiltersChange: (
    changes: Partial<
      AdminResourceFilters<TSort>
    >
  ) => void;

  onResetFilters: () => void;

  onPageChange: (page: number) => void;

  onRefresh: () => void;

  onSetActive: (
    id: string,

    isActive: boolean
  ) => Promise<TResource>;

  onRemove: (
    id: string
  ) => Promise<{
    action: "deleted" | "deactivated";
  }>;

  renderCreate: (
    disabled: boolean,

    runMutation: RunMutation
  ) => ReactNode;

  renderEdit: (
    resource: TResource,

    disabled: boolean,

    runMutation: RunMutation
  ) => ReactNode;

  renderDetail: (
    resource: TResource,

    disabled: boolean
  ) => ReactNode;

  renderSummary: (
    resource: TResource
  ) => ReactNode;
}

// =====================================
// Administrator Resource Management
// =====================================

export function AdminResourceManagement<
  TResource extends ManagedResource,
  TSort extends string
>({
  resourceType,

  filters,

  defaultSort,

  sortOptions,

  state,

  isFetching,

  isSearchPending,

  isMutationPending,

  isQueryError,

  onFiltersChange,

  onResetFilters,

  onPageChange,

  onRefresh,

  onSetActive,

  onRemove,

  renderCreate,

  renderEdit,

  renderDetail,

  renderSummary,
}: AdminResourceManagementProps<
  TResource,
  TSort
>) {
  const config =
    ADMIN_RESOURCE_CONFIG[resourceType];

  const [mutationLock] =
    useState(createResourceMutationLock);

  const hasFilters =
    hasActiveResourceFilters(
      filters,
      defaultSort
    );

  const actionsDisabled =
    isFetching ||
    isSearchPending ||
    isMutationPending ||
    isQueryError;

  // ===================================
  // Shared Mutation Coordinator
  // ===================================

  async function runMutation<TResult>(
    operation: () => Promise<TResult>
  ): Promise<TResult> {
    if (
      isMutationPending ||
      isQueryError ||
      isFetching ||
      isSearchPending
    ) {
      throw new Error(
        "Another resource operation is in progress or the resource information is unavailable."
      );
    }

    return mutationLock.run(operation);
  }

  // ===================================
  // Resource Response Validation
  // ===================================

  const hasInvalidResponse =
    state.status === "success" &&
    (
      !Array.isArray(state.data.items) ||
      !state.data.pagination ||
      state.data.items.some(
        (resource) =>
          !isValidManagedResource(resource)
      )
    );

  // ===================================
  // Refresh Resource Listing
  // ===================================

  function refreshResources() {
    if (
      isFetching ||
      isSearchPending ||
      isMutationPending ||
      mutationLock.isLocked()
    ) {
      return;
    }

    onRefresh();
  }

  // ===================================
  // Change Resource Filters
  // ===================================

  function changeFilters(
    changes:
      Partial<AdminResourceFilters<TSort>>
  ) {
    if (
      isMutationPending ||
      mutationLock.isLocked()
    ) {
      return;
    }

    onFiltersChange(changes);
  }

  // ===================================
  // Reset Resource Filters
  // ===================================

  function resetFilters() {
    if (
      isMutationPending ||
      mutationLock.isLocked()
    ) {
      return;
    }

    onResetFilters();
  }

  // ===================================
  // Change Resource Page
  // ===================================

  function changePage(
    page: number
  ) {
    if (
      actionsDisabled ||
      mutationLock.isLocked() ||
      !Number.isSafeInteger(page) ||
      page < 1 ||
      page > ADMIN_RESOURCE_LIMITS.maxPage
    ) {
      return;
    }

    if (
      state.status !== "success" ||
      page >
        state.data.pagination.totalPages
    ) {
      return;
    }

    onPageChange(page);
  }

  // ===================================
  // Execute Resource Management Action
  // ===================================

  async function handleAction(
    selectedResource: TResource,

    action: ResourceAction
  ): Promise<void> {
    if (
      actionsDisabled ||
      state.status !== "success" ||
      hasInvalidResponse
    ) {
      throw new Error(
        "Resource information is currently unavailable."
      );
    }

    const resource =
      state.data.items.find(
        (item) =>
          item._id === selectedResource._id
      );

    if (
      !resource ||
      resource.isActive !==
        selectedResource.isActive ||
      !canPerformResourceAction(
        resource,
        action
      )
    ) {
      throw new Error(
        "The resource has changed. Refresh the listing and try again."
      );
    }

    await runMutation(async () => {
      // ===============================
      // Resource Removal
      // ===============================

      if (action === "remove") {
        const result =
          await onRemove(resource._id);

        if (result.action === "deleted") {
          toast.success(
            `${resource.name} was permanently deleted.`
          );

          return;
        }

        if (result.action === "deactivated") {
          toast.success(
            `${resource.name} was deactivated.`,
            {
              description:
                "The server preserved the referenced resource record.",
            }
          );

          return;
        }

        throw new Error(
          "The resource removal result could not be verified. Refresh the listing."
        );
      }

      // ===============================
      // Activation / Deactivation
      // ===============================

      const nextStatus =
        action === "activate";

      const updatedResource =
        await onSetActive(
          resource._id,
          nextStatus
        );

      if (
        !updatedResource ||
        updatedResource._id !== resource._id ||
        updatedResource.isActive !== nextStatus
      ) {
        throw new Error(
          "The resource update response could not be verified."
        );
      }

      toast.success(
        nextStatus
          ? `${resource.name} activated successfully.`
          : `${resource.name} deactivated successfully.`
      );
    });
  }

  // ===================================
  // Resource Management Interface
  // ===================================

  return (
    <div className="min-w-0 space-y-6">

      {/* Management Header */}

      <AdminResourceHeader
        resourceType={resourceType}
        isRefreshing={
          isFetching ||
          isSearchPending ||
          isMutationPending
        }
        onRefresh={refreshResources}
        action={renderCreate(
          actionsDisabled || hasInvalidResponse,
          runMutation
        )}
      />

      {/* Resource Filters */}

      <AdminResourceFiltersPanel
        resourceType={resourceType}
        filters={filters}
        defaultSort={defaultSort}
        sortOptions={sortOptions}
        disabled={isMutationPending}
        onChange={changeFilters}
        onReset={resetFilters}
      />

      {/* Resource Loading */}

      {(isSearchPending ||
        state.status === "loading") && (
        <AdminResourceListSkeleton />
      )}

      {/* Pending Connection */}

      {!isSearchPending &&
        state.status === "pending" && (
          <ErrorState
            title="Waiting for connection"
            description="Resource information will load when a connection becomes available."
            action={
              <Button
                type="button"
                variant="outline"
                disabled={isFetching}
                onClick={refreshResources}
              >
                Try Again
              </Button>
            }
          />
        )}

      {/* Initial Resource Error */}

      {!isSearchPending &&
        state.status === "error" && (
          <ErrorState
            title={`Unable to load ${config.plural}`}
            description={state.message}
            action={
              <Button
                type="button"
                disabled={
                  !state.canRetry ||
                  isFetching
                }
                onClick={refreshResources}
              >
                <RefreshCw className="size-4" />

                Try Again
              </Button>
            }
          />
        )}

      {/* Empty Response */}

      {!isSearchPending &&
        state.status === "empty" && (
          <EmptyState
            title="Resource information unavailable"
            description="No resource information was returned."
            icon={
              <PackageOpen className="size-7" />
            }
            action={
              <Button
                type="button"
                variant="outline"
                onClick={refreshResources}
              >
                Refresh Resources
              </Button>
            }
          />
        )}

      {/* Invalid Resource Response */}

      {!isSearchPending &&
        hasInvalidResponse && (
          <ErrorState
            title="Invalid resource information"
            description="The returned resource data could not be safely displayed."
            action={
              <Button
                type="button"
                variant="outline"
                disabled={isFetching}
                onClick={refreshResources}
              >
                Refresh Resources
              </Button>
            }
          />
        )}

      {/* Successful Resource Listing */}

      {!isSearchPending &&
        state.status === "success" &&
        !hasInvalidResponse && (
          <div className="min-w-0 space-y-5">

            {/* Background Refresh Warning */}

            {Boolean(state.refreshError) && (
              <div
                role="alert"
                className="
                  flex flex-wrap items-center
                  justify-between gap-3
                  rounded-xl bg-warning-muted p-4
                "
              >
                <div className="flex items-start gap-3">
                  <CircleAlert
                    className="mt-0.5 size-5 shrink-0 text-warning"
                    aria-hidden="true"
                  />

                  <div className="space-y-1">
                    <p className="text-sm font-medium">
                      Unable to refresh resources
                    </p>

                    <p className="text-xs text-muted-foreground">
                      Previously loaded information
                      is displayed.
                    </p>
                  </div>
                </div>

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={
                    isFetching ||
                    isMutationPending
                  }
                  onClick={refreshResources}
                >
                  Retry
                </Button>
              </div>
            )}

            {/* Results Summary */}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <p
                aria-live="polite"
                className="text-sm text-muted-foreground"
              >
                {formatNumber(
                  state.data.pagination.total
                )}{" "}
                {state.data.pagination.total === 1
                  ? config.singular
                  : config.plural}{" "}
                found
              </p>

              {state.isRefreshing && (
                <span
                  role="status"
                  className="flex items-center gap-2 text-xs text-muted-foreground"
                >
                  <RefreshCw className="size-3.5 motion-safe:animate-spin" />

                  Updating resources...
                </span>
              )}
            </div>

            {/* Resource Results */}

            {state.data.items.length > 0 ? (
              <>
                <AdminResourceList
                  resources={state.data.items}
                  resourceType={resourceType}
                  disabled={actionsDisabled}
                  renderSummary={renderSummary}
                  renderDetail={renderDetail}
                  renderEdit={(
                    resource,
                    disabled
                  ) =>
                    renderEdit(
                      resource,
                      disabled,
                      runMutation
                    )
                  }
                  onAction={handleAction}
                  onFailure={onRefresh}
                />

                <ResourcePagination
                  pagination={state.data.pagination}
                  onPageChange={changePage}
                  disabled={actionsDisabled}
                />
              </>
            ) : filters.page > 1 &&
              filters.page >
                state.data.pagination.totalPages ? (
              <EmptyState
                title="This page is no longer available"
                description="The resource listing has changed."
                icon={
                  <PackageOpen className="size-7" />
                }
                action={
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() =>
                      changeFilters({
                        page: 1,
                      })
                    }
                  >
                    Return to First Page
                  </Button>
                }
              />
            ) : hasFilters ? (
              <EmptyState
                title={`No matching ${config.plural}`}
                description="Try another search or reset the selected filters."
                icon={
                  <PackageOpen className="size-7" />
                }
                action={
                  <Button
                    type="button"
                    variant="outline"
                    onClick={resetFilters}
                  >
                    <RotateCcw className="size-4" />

                    Reset Filters
                  </Button>
                }
              />
            ) : (
              <EmptyState
                title={`No ${config.plural} yet`}
                description={`Create a ${config.singular} to begin managing this resource.`}
                icon={
                  <PackageOpen className="size-7" />
                }
                action={renderCreate(
                  actionsDisabled,
                  runMutation
                )}
              />
            )}
          </div>
        )}
    </div>
  );
}
