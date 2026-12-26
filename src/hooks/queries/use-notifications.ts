
"use client";

import { useQuery } from "@tanstack/react-query";

import {
  QUERY_KEYS,
  type ProtectedQueryScope,
} from "@/lib/query/query-keys";

import {
  QUERY_CONFIG,
} from "@/lib/query/query-client";

import {
  notificationService,
} from "@/services/notification.service";

import type {
  NotificationListQuery,
} from "@/types/notification";

// =====================================
// Notification List Query
// =====================================

export function useNotifications(
  scope: ProtectedQueryScope,
  query?: NotificationListQuery
) {
  const keys =
    QUERY_KEYS.protected.forScope(scope);

  return useQuery({
    queryKey:
      keys.notifications.list(query),

    queryFn: ({ signal }) =>
      notificationService.list(
        query,
        signal
      ),

    enabled: Boolean(scope.userId),

    staleTime:
      QUERY_CONFIG.notificationStaleTime,
  });
}

// =====================================
// Unread Notification Count Query
// =====================================

export function useUnreadNotificationCount(
  scope: ProtectedQueryScope
) {
  const keys =
    QUERY_KEYS.protected.forScope(scope);

  return useQuery({
    queryKey:
      keys.notifications.unreadCount(),

    queryFn: ({ signal }) =>
      notificationService.unreadCount(
        signal
      ),

    enabled: Boolean(scope.userId),

    staleTime:
      QUERY_CONFIG.notificationStaleTime,

    refetchInterval:
      QUERY_CONFIG.unreadCountInterval,

    refetchIntervalInBackground: false,
  });
}
