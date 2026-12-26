
"use client";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  QUERY_KEYS,
  type ProtectedQueryScope,
} from "@/lib/query/query-keys";

import { ApiError } from "@/lib/api/errors";

import {
  notificationService,
} from "@/services/notification.service";

// =====================================
// Notification Mutation Hooks
// =====================================

export function useNotificationMutations(
  scope: ProtectedQueryScope
) {
  const queryClient = useQueryClient();

  const keys =
    QUERY_KEYS.protected.forScope(scope);

  function requireAuthentication() {
    if (!scope.userId) {
      throw new ApiError({
        kind: "AUTHENTICATION",
        message:
          "Authentication is required.",
      });
    }
  }

  async function invalidateNotifications() {
    await Promise.all([
      queryClient.invalidateQueries({
        queryKey:
          keys.notifications.all,
      }),

      queryClient.invalidateQueries({
        queryKey:
          keys.dashboard.all,
      }),
    ]);
  }

  // ===================================
  // Mark Single Notification As Read
  // ===================================

  const markAsRead = useMutation({
    mutationFn: (id: string) => {
      requireAuthentication();

      return notificationService
        .markAsRead(id);
    },

    onSuccess:
      invalidateNotifications,

    retry: false,
  });

  // ===================================
  // Mark All Notifications As Read
  // ===================================

  const markAllAsRead = useMutation({
    mutationFn: () => {
      requireAuthentication();

      return notificationService
        .markAllAsRead();
    },

    onSuccess:
      invalidateNotifications,

    retry: false,
  });

  return {
    markAsRead,
    markAllAsRead,
  };
}
