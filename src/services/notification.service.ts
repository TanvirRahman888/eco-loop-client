
import { API_ENDPOINTS } from "@/config/api-endpoints";

import { apiRequest } from "@/lib/api/client";

import {
  normalizePaginatedResponse,
  unwrapData,
} from "@/lib/api/response";

import type {
  NotificationListQuery,
  NotificationListResponse,
  UnreadNotificationCountResponse,
  MarkNotificationAsReadResponse,
  MarkAllNotificationsResponse,
} from "@/types/notification";

// =====================================
// Notification Endpoints
// =====================================

const endpoints =
  API_ENDPOINTS.notifications;

// =====================================
// Notification Service
// =====================================

export const notificationService =
  Object.freeze({
    async list(
      query?: NotificationListQuery,
      signal?: AbortSignal
    ) {
      const response = await apiRequest<
        NotificationListResponse,
        never,
        NotificationListQuery
      >(endpoints.list, {
        query,
        signal,
      });

      return normalizePaginatedResponse(
        response
      );
    },

    async unreadCount(
      signal?: AbortSignal
    ) {
      const response =
        await apiRequest<UnreadNotificationCountResponse>(
          endpoints.unreadCount,
          { signal }
        );

      return unwrapData(response);
    },

    async markAsRead(id: string) {
      const response =
        await apiRequest<MarkNotificationAsReadResponse>(
          endpoints.markAsRead(id),
          {
            method: "PATCH",
          }
        );

      return unwrapData(response);
    },

    async markAllAsRead() {
      const response =
        await apiRequest<MarkAllNotificationsResponse>(
          endpoints.markAllAsRead,
          {
            method: "PATCH",
          }
        );

      return unwrapData(response);
    },
  });
