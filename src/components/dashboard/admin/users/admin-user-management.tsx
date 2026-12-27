
"use client";

import {
  useRef,
  useState,
} from "react";

import {
  Users,
  Truck,
  RefreshCw,
  RotateCcw,
  CircleAlert,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import {
  ErrorState,
} from "@/components/shared/error-state";

import {
  EmptyState,
} from "@/components/shared/empty-state";

import {
  AdminUserListHeader,
} from "@/components/dashboard/admin/users/admin-user-list-header";

import {
  AdminUserFiltersPanel,
} from "@/components/dashboard/admin/users/admin-user-filters";

import {
  AdminUserListSkeleton,
  AdminUserManagementSkeleton,
} from "@/components/dashboard/admin/users/admin-user-list-skeleton";

import {
  AdminUserTable,
} from "@/components/dashboard/admin/users/admin-user-table";

import {
  CreateOperatorDialog,
} from "@/components/dashboard/admin/users/create-operator-dialog";

import {
  ResourcePagination,
} from "@/components/public/resource-pagination";

import {
  useAdminUsers,
} from "@/hooks/queries/use-user-management";

import {
  useUserManagementMutations,
} from "@/hooks/mutations/use-user-management-mutations";

import {
  useDebouncedValue,
} from "@/hooks/use-debounced-value";

import { useAuth } from "@/hooks/use-auth";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import {
  isApiError,
} from "@/lib/api/errors";

import {
  formatNumber,
} from "@/lib/formatters";

import {
  ADMIN_USER_CONFIG,
  ADMIN_USER_LIMITS,
  DEFAULT_ADMIN_USER_FILTERS,
  buildAdminUserQuery,
  hasActiveUserFilters,
  canManageAccountStatus,
  isValidManagedUserId,
  isValidAccountStatus,
  getAccountStatusSuccessMessage,
  type AdminUserFilters,
  type ManagedAccountRole,
} from "@/lib/users/admin-user-management";

import {
  createOperatorSchema,
  updateAccountStatusSchema,
} from "@/lib/validations/admin-user-management.validation";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

import type {
  ManagedUser,
  CreateOperatorInput,
} from "@/types/user-management";

import type {
  AccountStatus,
} from "@/types/status";

// =====================================
// User Management Properties
// =====================================

interface AdminUserManagementProps {
  role: ManagedAccountRole;
}

interface AdminUserManagementContentProps
  extends AdminUserManagementProps {
  scope: ProtectedQueryScope;
}

// =====================================
// Protected User Management Content
// =====================================

function AdminUserManagementContent({
  role,

  scope,
}: AdminUserManagementContentProps) {
  const config =
    ADMIN_USER_CONFIG[role];

  const ResourceIcon =
    role === "operator"
      ? Truck
      : Users;

  const [filters, setFilters] =
    useState<AdminUserFilters>(() => ({
      ...DEFAULT_ADMIN_USER_FILTERS,
    }));

  const mutationLock =
    useRef(false);

  // ===================================
  // Debounced User Search
  // ===================================

  const debouncedSearch =
    useDebouncedValue(
      filters.search.trim(),

      ADMIN_USER_LIMITS.searchDebounceMs
    );

  const isSearchPending =
    filters.search.trim() !==
    debouncedSearch;

  // ===================================
  // Protected User Listing Query
  // ===================================

  const queryFilters =
    buildAdminUserQuery(
      role,
      {
        ...filters,

        search: debouncedSearch,
      }
    );

  const query =
    useAdminUsers(
      scope,

      queryFilters
    );

  const state =
    resolveQueryState(query);

  // ===================================
  // Administrator Mutations
  // ===================================

  const {
    updateStatus,

    createOperator,
  } = useUserManagementMutations(
    scope
  );

  const isMutationPending =
    updateStatus.isPending ||
    createOperator.isPending;

  const hasFilters =
    hasActiveUserFilters(filters);

  const actionsDisabled =
    query.isFetching ||
    query.isError ||
    isSearchPending ||
    isMutationPending;

  // ===================================
  // Update Search And Filters
  // ===================================

  function updateFilters(
    changes: Partial<AdminUserFilters>
  ) {
    if (
      isMutationPending ||
      mutationLock.current
    ) {
      return;
    }

    setFilters((previous) => ({
      ...previous,

      ...changes,

      page: 1,
    }));
  }

  // ===================================
  // Reset User Filters
  // ===================================

  function resetFilters() {
    if (
      isMutationPending ||
      mutationLock.current
    ) {
      return;
    }

    setFilters({
      ...DEFAULT_ADMIN_USER_FILTERS,
    });
  }

  // ===================================
  // User Pagination
  // ===================================

  function handlePageChange(
    page: number
  ) {
    if (
      actionsDisabled ||
      mutationLock.current ||
      !Number.isSafeInteger(page) ||
      page < 1 ||
      page > ADMIN_USER_LIMITS.maxPage
    ) {
      return;
    }

    const totalPages =
      query.data?.pagination.totalPages;

    if (
      totalPages !== undefined &&
      page > totalPages
    ) {
      return;
    }

    setFilters((previous) => ({
      ...previous,

      page,
    }));
  }

  // ===================================
  // Refresh Account Listing
  // ===================================

  function refreshUsers() {
    if (
      query.isFetching ||
      isSearchPending ||
      isMutationPending ||
      mutationLock.current
    ) {
      return;
    }

    void query.refetch();
  }

  // ===================================
  // Refresh After Failed Mutation
  // ===================================

  function handleActionFailure() {
    void query.refetch();
  }

  // ===================================
  // Update Account Status
  // ===================================

  async function handleUpdateStatus(
    selectedUser: ManagedUser,

    nextStatus: AccountStatus
  ): Promise<void> {
    if (
      actionsDisabled ||
      mutationLock.current
    ) {
      throw new Error(
        "Another operation is in progress. Refresh the account information and try again."
      );
    }

    if (
      !isValidManagedUserId(
        selectedUser.userId
      )
    ) {
      throw new Error(
        "Invalid account identifier."
      );
    }

    const currentUser =
      query.data?.items.find(
        (user) =>
          user.userId === selectedUser.userId
      );

    if (
      !currentUser ||
      currentUser.role !== role ||
      !canManageAccountStatus(
        currentUser,
        scope.userId
      )
    ) {
      throw new Error(
        "This account is no longer available for management."
      );
    }

    if (
      currentUser.accountStatus !==
      selectedUser.accountStatus
    ) {
      throw new Error(
        "The account status has changed. Refresh the account information and try again."
      );
    }

    const result =
      updateAccountStatusSchema.safeParse({
        accountStatus: nextStatus,
      });

    if (!result.success) {
      throw new Error(
        result.error.issues[0]?.message ??
          "Invalid account status."
      );
    }

    if (
      currentUser.accountStatus ===
      result.data.accountStatus
    ) {
      toast.info(
        "Account status is already up to date."
      );

      return;
    }

    mutationLock.current = true;

    try {
      const response =
        await updateStatus.mutateAsync({
          id: currentUser.userId,

          input: result.data,
        });

      if (
        response.userId !==
          currentUser.userId ||
        response.accountStatus !==
          result.data.accountStatus
      ) {
        throw new Error(
          "The account update response could not be verified. Refresh the listing."
        );
      }

      if (!response.changed) {
        toast.info(
          "Account status is already up to date."
        );

        return;
      }

      const message =
        getAccountStatusSuccessMessage(
          response.accountStatus
        );

      if (
        response.accountStatus === "INACTIVE" &&
        response.revokedSessions > 0
      ) {
        toast.success(message, {
          description:
            `${formatNumber(response.revokedSessions)} existing session(s) revoked.`,
        });
      } else {
        toast.success(message);
      }
    } finally {
      mutationLock.current = false;
    }
  }

  // ===================================
  // Create Operator Account
  // ===================================

  async function handleCreateOperator(
    input: CreateOperatorInput
  ): Promise<void> {
    if (
      role !== "operator" ||
      isMutationPending ||
      mutationLock.current
    ) {
      throw new Error(
        "Operator creation is currently unavailable."
      );
    }

    const result =
      createOperatorSchema.safeParse(input);

    if (!result.success) {
      throw new Error(
        result.error.issues[0]?.message ??
          "Invalid operator information."
      );
    }

    mutationLock.current = true;

    try {
      const operator =
        await createOperator.mutateAsync(
          result.data
        );

      if (
        !operator ||
        operator.role !== "operator" ||
        operator.accountStatus !== "ACTIVE" ||
        !isValidManagedUserId(
          operator.userId
        )
      ) {
        throw new Error(
          "The operator creation response could not be verified. Refresh the listing before attempting another creation."
        );
      }

      toast.success(
        "Operator account created successfully.",
        {
          description:
            operator.name,
        }
      );

      // Reset filters so newly created
      // operators appear in the listing.

      setFilters({
        ...DEFAULT_ADMIN_USER_FILTERS,
      });
    } finally {
      // Release mutation observer data,
      // including submitted credentials.

      createOperator.reset();

      mutationLock.current = false;
    }
  }

  // ===================================
  // Authorization Failure
  // ===================================

  if (
    query.isError &&
    isApiError(query.error) &&
    (
      query.error.status === 401 ||
      query.error.status === 403
    )
  ) {
    return (
      <ErrorState
        title="Administrator access required"
        description="Your current session is not authorized to manage these accounts."
      />
    );
  }

  // ===================================
  // Validate User Listing Response
  // ===================================

  const hasInvalidResponse =
    state.status === "success" &&
    (
      !state.data ||
      !Array.isArray(state.data.items) ||
      !state.data.pagination ||
      state.data.items.some(
        (user) =>
          !user ||
          user.role !== role ||
          !isValidManagedUserId(user.userId) ||
          !isValidAccountStatus(
            user.accountStatus
          )
      )
    );

  // ===================================
  // User Management Interface
  // ===================================

  return (
    <div className="min-w-0 space-y-6">

      {/* Management Header */}

      <AdminUserListHeader
        role={role}
        isRefreshing={
          query.isFetching ||
          isSearchPending ||
          isMutationPending
        }
        onRefresh={refreshUsers}
        action={
          role === "operator" ? (
            <CreateOperatorDialog
              disabled={
                isMutationPending ||
                query.isError
              }
              onCreate={
                handleCreateOperator
              }
            />
          ) : undefined
        }
      />

      {/* Account Search And Filters */}

      <fieldset
        disabled={isMutationPending}
        className="min-w-0"
      >
        <AdminUserFiltersPanel
          role={role}
          filters={filters}
          onChange={updateFilters}
          onReset={resetFilters}
        />
      </fieldset>

      {/* Initial Loading */}

      {(isSearchPending ||
        state.status === "loading") && (
        <AdminUserListSkeleton />
      )}

      {/* Pending Connection */}

      {!isSearchPending &&
        state.status === "pending" && (
          <ErrorState
            title="Waiting for connection"
            description={`${config.title} information will load when a connection becomes available.`}
            action={
              <Button
                type="button"
                variant="outline"
                disabled={query.isFetching}
                onClick={refreshUsers}
              >
                <RefreshCw className="size-4" />

                Try Again
              </Button>
            }
          />
        )}

      {/* Initial API Error */}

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
                  query.isFetching
                }
                onClick={refreshUsers}
              >
                <RefreshCw
                  className={
                    query.isFetching
                      ? "size-4 motion-safe:animate-spin"
                      : "size-4"
                  }
                  aria-hidden="true"
                />

                Try Again
              </Button>
            }
          />
        )}

      {/* Empty Query State */}

      {!isSearchPending &&
        state.status === "empty" && (
          <EmptyState
            title="Account information unavailable"
            description="No account information was returned by the server."
            icon={
              <ResourceIcon className="size-7" />
            }
            action={
              <Button
                type="button"
                variant="outline"
                disabled={query.isFetching}
                onClick={refreshUsers}
              >
                Refresh Accounts
              </Button>
            }
          />
        )}

      {/* Invalid API Response */}

      {!isSearchPending &&
        hasInvalidResponse && (
          <ErrorState
            title="Invalid account information"
            description="The returned account information could not be safely displayed."
            action={
              <Button
                type="button"
                variant="outline"
                disabled={query.isFetching}
                onClick={refreshUsers}
              >
                Refresh Accounts
              </Button>
            }
          />
        )}

      {/* Successful User Management Data */}

      {!isSearchPending &&
        state.status === "success" &&
        !hasInvalidResponse && (
          <div className="min-w-0 space-y-5">

            {/* Background Refresh Error */}

            {state.refreshError && (
              <div
                role="alert"
                className="
                  flex flex-wrap items-center
                  justify-between gap-3
                  rounded-xl border
                  border-amber-500/25
                  bg-warning-muted p-4
                "
              >
                <div className="flex items-start gap-3">
                  <CircleAlert
                    className="mt-0.5 size-5 shrink-0 text-warning"
                    aria-hidden="true"
                  />

                  <div className="space-y-1">
                    <p className="text-sm font-medium">
                      Unable to refresh accounts
                    </p>

                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Previously loaded account
                      information is displayed.
                      Management actions are
                      temporarily unavailable.
                    </p>
                  </div>
                </div>

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  disabled={
                    query.isFetching ||
                    isMutationPending
                  }
                  onClick={refreshUsers}
                >
                  Retry
                </Button>
              </div>
            )}

            {/* Result Summary */}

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
                <div
                  role="status"
                  className="flex items-center gap-2 text-xs text-muted-foreground"
                >
                  <RefreshCw
                    className="size-3.5 motion-safe:animate-spin"
                    aria-hidden="true"
                  />

                  Updating accounts...
                </div>
              )}
            </div>

            {/* User Management Results */}

            {state.data.items.length > 0 ? (
              <>
                <AdminUserTable
                  users={state.data.items}
                  role={role}
                  scope={scope}
                  disabled={actionsDisabled}
                  onUpdateStatus={
                    handleUpdateStatus
                  }
                  onFailure={
                    handleActionFailure
                  }
                />

                <ResourcePagination
                  pagination={
                    state.data.pagination
                  }
                  onPageChange={
                    handlePageChange
                  }
                  disabled={actionsDisabled}
                />
              </>
            ) : filters.page > 1 &&
              state.data.pagination.totalPages <
                filters.page ? (
              <EmptyState
                title="This page is no longer available"
                description="The account listing has changed. Return to the first page."
                icon={
                  <ResourceIcon className="size-7" />
                }
                action={
                  <Button
                    type="button"
                    variant="outline"
                    disabled={isMutationPending}
                    onClick={() =>
                      setFilters((previous) => ({
                        ...previous,

                        page: 1,
                      }))
                    }
                  >
                    Return to First Page
                  </Button>
                }
              />
            ) : hasFilters ? (
              <EmptyState
                title={`No matching ${config.plural}`}
                description="Try changing your search or clearing the selected filters."
                icon={
                  <ResourceIcon className="size-7" />
                }
                action={
                  <Button
                    type="button"
                    variant="outline"
                    disabled={isMutationPending}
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
                description={
                  role === "operator"
                    ? "Create an operator account to begin managing collection operators."
                    : "Registered customer accounts will appear here."
                }
                icon={
                  <ResourceIcon className="size-7" />
                }
                action={
                  <Button
                    type="button"
                    variant="outline"
                    disabled={query.isFetching}
                    onClick={refreshUsers}
                  >
                    Refresh Accounts
                  </Button>
                }
              />
            )}
          </div>
        )}
    </div>
  );
}

// =====================================
// Protected Administrator Management
// =====================================

export function AdminUserManagement({
  role,
}: AdminUserManagementProps) {
  const {
    user,

    scope,

    isAuthenticated,

    isLoading,
  } = useAuth();

  if (isLoading) {
    return (
      <AdminUserManagementSkeleton />
    );
  }

  if (
    !isAuthenticated ||
    !user ||
    !scope ||
    user.role !== "admin" ||
    scope.role !== "admin" ||
    scope.userId !== user.userId
  ) {
    return (
      <ErrorState
        title="Administrator account required"
        description="A verified administrator account is required to manage EcoLoop users."
      />
    );
  }

  return (
    <AdminUserManagementContent
      key={`${scope.role}:${scope.userId}:${role}`}
      scope={scope}
      role={role}
    />
  );
}
