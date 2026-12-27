"use client";

import {
  useRef,
  useState,
} from "react";

import {
  Bell,
  RefreshCw,
  CheckCheck,
  CircleAlert,
  RotateCcw,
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
  ResourcePagination,
} from "@/components/public/resource-pagination";

import {
  NotificationCard,
} from "@/components/dashboard/notifications/notification-card";

import {
  NotificationFilters,
} from "@/components/dashboard/notifications/notification-filters";

import {
  NotificationSkeleton,
} from "@/components/dashboard/notifications/notification-skeleton";

import {
  useNotifications,
  useUnreadNotificationCount,
} from "@/hooks/queries/use-notifications";

import {
  useNotificationMutations,
} from "@/hooks/mutations/use-notification-mutations";

import { useAuth } from "@/hooks/use-auth";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import {
  getMutationErrorMessage,
} from "@/lib/api/error-message";

import {
  formatNumber,
} from "@/lib/formatters";

import {
  DEFAULT_NOTIFICATION_FILTERS,
  buildNotificationQuery,
  type NotificationFiltersValue,
} from "@/lib/notification/notification-utils";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

import type {
  UserRole,
} from "@/types/status";

// =====================================
// Shared Notification Center Properties
// =====================================

interface NotificationCenterProps {
  role: UserRole;
}

interface NotificationContentProps {
  scope: ProtectedQueryScope;
}

// =====================================
// Protected Notification Content
// =====================================

function NotificationContent({
  scope,
}: NotificationContentProps) {
  const [filters, setFilters] =
    useState<NotificationFiltersValue>(
      () => ({
        ...DEFAULT_NOTIFICATION_FILTERS,
      })
    );

  const [
    pendingNotificationId,
    setPendingNotificationId,
  ] = useState<string | null>(
    null
  );

  const mutationLock =
    useRef(false);

  // ===================================
  // Notification Queries
  // ===================================

  const query =
    useNotifications(
      scope,

      buildNotificationQuery(
        filters
      )
    );

  const unreadQuery =
    useUnreadNotificationCount(
      scope
    );

  const {
    markAsRead,

    markAllAsRead,
  } = useNotificationMutations(
    scope
  );

  const state =
    resolveQueryState(query);

  const unreadCount =
    unreadQuery.data?.unreadCount;

  const isMutationPending =
    markAsRead.isPending ||
    markAllAsRead.isPending;

  const hasFilters =
    filters.read !== "all" ||
    filters.type !== "all";

  // ===================================
  // Filter Management
  // ===================================

  function updateFilters(
    changes: Partial<
      NotificationFiltersValue
    >
  ) {
    setFilters((previous) => ({
      ...previous,

      ...changes,

      page: 1,
    }));
  }

  function resetFilters() {
    setFilters({
      ...DEFAULT_NOTIFICATION_FILTERS,
    });
  }

  // ===================================
  // Pagination
  // ===================================

  function handlePageChange(
    page: number
  ) {
    if (
      !Number.isSafeInteger(page) ||
      page < 1 ||
      query.isFetching ||
      isMutationPending ||
      page >
        (
          query.data?.pagination
            .totalPages ?? 0
        )
    ) {
      return;
    }

    setFilters((previous) => ({
      ...previous,

      page,
    }));
  }

  // ===================================
  // Manual Refresh
  // ===================================

  function refreshNotifications() {
    if (
      query.isFetching ||
      isMutationPending ||
      mutationLock.current
    ) {
      return;
    }

    void query.refetch();

    void unreadQuery.refetch();
  }

  // ===================================
  // Mark Single Notification As Read
  // ===================================

  async function handleMarkRead(
    id: string
  ) {
    if (
      mutationLock.current ||
      isMutationPending ||
      query.isFetching ||
      query.isError ||
      !/^[a-fA-F0-9]{24}$/.test(id)
    ) {
      return;
    }

    const notification =
      query.data?.items.find(
        (item) =>
          item._id === id
      );

    if (
      !notification ||
      notification.isRead
    ) {
      return;
    }

    mutationLock.current = true;

    setPendingNotificationId(id);

    try {
      await markAsRead.mutateAsync(
        id
      );

      toast.success(
        "Notification marked as read."
      );
    } catch (error: unknown) {
      toast.error(
        getMutationErrorMessage(error)
      );

      void query.refetch();

      void unreadQuery.refetch();
    } finally {
      mutationLock.current = false;

      setPendingNotificationId(
        null
      );
    }
  }

  // ===================================
  // Mark All Notifications As Read
  // ===================================

  async function handleMarkAllRead() {
    if (
      mutationLock.current ||
      isMutationPending ||
      unreadQuery.isError ||
      unreadCount === undefined ||
      unreadCount <= 0
    ) {
      return;
    }

    mutationLock.current = true;

    try {
      const result =
        await markAllAsRead.mutateAsync();

      toast.success(
        result.modifiedCount > 0
          ? `${result.modifiedCount} notifications marked as read.`
          : "All notifications are already read."
      );

      setFilters((previous) => ({
        ...previous,

        page: 1,
      }));
    } catch (error: unknown) {
      toast.error(
        getMutationErrorMessage(error)
      );

      void query.refetch();

      void unreadQuery.refetch();
    } finally {
      mutationLock.current = false;
    }
  }

  // ===================================
  // Notification Center Interface
  // ===================================

  return (
    <div className="min-w-0 space-y-6">

      {/* Page Header */}

      <div className="flex flex-wrap items-start justify-between gap-4">
        <div className="flex min-w-0 items-start gap-4">

          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Bell
              className="size-6"
              aria-hidden="true"
            />
          </div>

          <div className="min-w-0 space-y-2">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
                Notifications
              </h1>

              {unreadCount !== undefined &&
                !unreadQuery.isError &&
                unreadCount > 0 && (
                  <span
                    aria-live="polite"
                    className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary"
                  >
                    {formatNumber(
                      unreadCount
                    )}{" "}
                    unread
                  </span>
                )}
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              Stay updated with your
              EcoLoop account and
              collection activities.
            </p>
          </div>

        </div>

        {/* Header Actions */}

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            disabled={
              query.isFetching ||
              isMutationPending
            }
            onClick={
              refreshNotifications
            }
          >
            <RefreshCw
              className={
                query.isFetching
                  ? "size-4 motion-safe:animate-spin"
                  : "size-4"
              }
              aria-hidden="true"
            />

            Refresh
          </Button>

          <Button
            type="button"
            variant="outline"
            disabled={
              isMutationPending ||
              unreadQuery.isFetching ||
              unreadQuery.isError ||
              unreadCount === undefined ||
              unreadCount === 0
            }
            onClick={() => {
              void handleMarkAllRead();
            }}
          >
            <CheckCheck
              className="size-4"
              aria-hidden="true"
            />

            {markAllAsRead.isPending
              ? "Marking..."
              : "Mark All as Read"}
          </Button>
        </div>
      </div>

      {/* Unread Count Error */}

      {unreadQuery.isError && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-warning-muted p-4"
        >
          <p className="text-sm">
            The unread notification
            count is temporarily unavailable.
          </p>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={
              unreadQuery.isFetching
            }
            onClick={() => {
              void unreadQuery.refetch();
            }}
          >
            Retry
          </Button>
        </div>
      )}

      {/* Filters */}

      <NotificationFilters
        filters={filters}
        onChange={updateFilters}
        onReset={resetFilters}
      />

      {/* Initial Loading */}

      {state.status === "loading" && (
        <NotificationSkeleton />
      )}

      {/* Query Error */}

      {(state.status === "pending" ||
        state.status === "error") && (
          <ErrorState
            title="Unable to load notifications"
            description={
              state.status === "error"
                ? state.message
                : "Waiting for a network connection."
            }
            action={
              <Button
                type="button"
                variant="outline"
                disabled={
                  query.isFetching ||
                  (
                    state.status === "error" &&
                    !state.canRetry
                  )
                }
                onClick={
                  refreshNotifications
                }
              >
                <RefreshCw className="size-4" />

                Try Again
              </Button>
            }
          />
        )}

      {/* Empty Query Response */}

      {state.status === "empty" && (
        <EmptyState
          title="Notifications unavailable"
          description="No notification information was returned."
          icon={
            <Bell className="size-7" />
          }
          action={
            <Button
              type="button"
              variant="outline"
              onClick={
                refreshNotifications
              }
            >
              Refresh Notifications
            </Button>
          }
        />
      )}

      {/* Successful Notification Query */}

      {state.status === "success" && (
        <div className="space-y-4">

          {/* Background Refresh Warning */}

          {state.refreshError && (
            <div
              role="alert"
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-warning-muted p-4"
            >
              <div className="flex items-start gap-3">
                <CircleAlert className="mt-0.5 size-5 text-warning" />

                <p className="text-sm">
                  Unable to refresh
                  notifications. Previously
                  loaded information is
                  displayed.
                </p>
              </div>

              <Button
                type="button"
                variant="outline"
                size="sm"
                disabled={
                  query.isFetching
                }
                onClick={
                  refreshNotifications
                }
              >
                Retry
              </Button>
            </div>
          )}

          {/* Result Count */}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p
              aria-live="polite"
              className="text-sm text-muted-foreground"
            >
              {formatNumber(
                state.data.pagination.total
              )}{" "}
              {
                state.data.pagination.total === 1
                  ? "notification"
                  : "notifications"
              }{" "}
              found
            </p>

            {state.isRefreshing && (
              <div
                role="status"
                className="flex items-center gap-2 text-xs text-muted-foreground"
              >
                <RefreshCw className="size-3.5 motion-safe:animate-spin" />

                Updating...
              </div>
            )}
          </div>

          {/* Notification Results */}

          {state.data.items.length > 0 ? (
            <>
              <div className="space-y-4">
                {state.data.items.map(
                  (notification) => (
                    <NotificationCard
                      key={
                        notification._id
                      }
                      notification={
                        notification
                      }
                      role={scope.role}
                      disabled={
                        isMutationPending ||
                        query.isFetching ||
                        query.isError
                      }
                      isMarkingRead={
                        pendingNotificationId ===
                        notification._id
                      }
                      onMarkRead={(id) => {
                        void handleMarkRead(
                          id
                        );
                      }}
                    />
                  )
                )}
              </div>

              <ResourcePagination
                pagination={
                  state.data.pagination
                }
                onPageChange={
                  handlePageChange
                }
                disabled={
                  query.isFetching ||
                  isMutationPending
                }
              />
            </>
          ) : (
            <EmptyState
              title={
                filters.page > 1
                  ? "This page is no longer available"
                  : filters.read === "unread"
                    ? "No unread notifications"
                    : hasFilters
                      ? "No matching notifications"
                      : "You're all caught up"
              }
              description={
                filters.page > 1
                  ? "Return to the first page to view notifications."
                  : filters.read === "unread"
                    ? "There are no unread notifications matching your filters."
                    : hasFilters
                      ? "Try changing or resetting the selected filters."
                      : "New account and collection updates will appear here."
              }
              icon={
                <Bell className="size-7" />
              }
              action={
                <Button
                  type="button"
                  variant="outline"
                  onClick={
                    filters.page > 1
                      ? () =>
                          setFilters(
                            (previous) => ({
                              ...previous,

                              page: 1,
                            })
                          )
                      : hasFilters
                        ? resetFilters
                        : refreshNotifications
                  }
                >
                  <RotateCcw className="size-4" />

                  {filters.page > 1
                    ? "Return to First Page"
                    : hasFilters
                      ? "Reset Filters"
                      : "Refresh Notifications"}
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
// Role-Independent Notification Center
// =====================================

export function NotificationCenter({
  role,
}: NotificationCenterProps) {
  const {
    user,

    scope,

    isAuthenticated,

    isLoading,
  } = useAuth();

  if (isLoading) {
    return <NotificationSkeleton />;
  }

  if (
    !isAuthenticated ||
    !user ||
    !scope ||
    user.role !== role ||
    scope.role !== role ||
    scope.userId !== user.userId
  ) {
    return (
      <ErrorState
        title="Notifications unavailable"
        description="A verified account session is required to access notifications."
      />
    );
  }

  return (
    <NotificationContent
      key={`${scope.role}:${scope.userId}`}
      scope={scope}
    />
  );
}