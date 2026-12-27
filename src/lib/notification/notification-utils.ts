import {
  ROUTES,
} from "@/config/routes";

import type {
  Notification,
  NotificationType,
  NotificationListQuery,
} from "@/types/notification";

import type {
  UserRole,
} from "@/types/status";

// =====================================
// Notification Type Labels
// =====================================

export const NOTIFICATION_TYPE_LABELS:
  Readonly<
    Record<NotificationType, string>
  > = Object.freeze({
    NEW_REQUEST:
      "New Request",

    REQUEST_APPROVED:
      "Request Approved",

    REQUEST_REJECTED:
      "Request Rejected",

    OPERATOR_ASSIGNED:
      "Operator Assigned",

    PICKUP_SCHEDULED:
      "Pickup Scheduled",

    WASTE_COLLECTED:
      "Waste Collected",

    PAYMENT_REQUIRED:
      "Payment Required",

    PAYMENT_COMPLETED:
      "Payment Completed",

    PAYMENT_FAILED:
      "Payment Failed",

    RECYCLING_COMPLETED:
      "Recycling Completed",

    REQUEST_COMPLETED:
      "Request Completed",

    REQUEST_CANCELLED:
      "Request Cancelled",

    GENERAL:
      "General",
  });

// =====================================
// Notification Filter Types
// =====================================

export type NotificationReadFilter =
  | "all"
  | "unread"
  | "read";

export interface NotificationFiltersValue {
  read: NotificationReadFilter;

  type: NotificationType | "all";

  sortOrder: "asc" | "desc";

  page: number;
}

export const DEFAULT_NOTIFICATION_FILTERS:
  NotificationFiltersValue = {
    read: "all",

    type: "all",

    sortOrder: "desc",

    page: 1,
  };

// =====================================
// Notification Type Options
// =====================================

export const NOTIFICATION_TYPE_OPTIONS =
  (
    Object.keys(
      NOTIFICATION_TYPE_LABELS
    ) as NotificationType[]
  ).map((type) => ({
    value: type,

    label:
      NOTIFICATION_TYPE_LABELS[type],
  }));

// =====================================
// Notification Type Validation
// =====================================

export function isNotificationType(
  value: string
): value is NotificationType {
  return Object.prototype.hasOwnProperty.call(
    NOTIFICATION_TYPE_LABELS,

    value
  );
}

// =====================================
// Build Notification List Query
// =====================================

export function buildNotificationQuery(
  filters: NotificationFiltersValue
): NotificationListQuery {
  return {
    page: filters.page,

    limit: 10,

    sortOrder:
      filters.sortOrder,

    ...(filters.read !== "all"
      ? {
          isRead:
            filters.read === "read",
        }
      : {}),

    ...(filters.type !== "all"
      ? {
          type: filters.type,
        }
      : {}),
  };
}

// =====================================
// Safe Notification Request Navigation
// =====================================

export function getNotificationRequestHref(
  notification: Notification,
  role: UserRole
): string | null {
  const requestId =
    notification.requestId;

  if (
    !requestId ||
    !/^[a-fA-F0-9]{24}$/.test(
      requestId
    )
  ) {
    return null;
  }

  return ROUTES[role].requestDetail(
    requestId.toLowerCase()
  );
}

// =====================================
// Notification Type Display Tone
// =====================================

export type NotificationTone =
  | "success"
  | "warning"
  | "danger"
  | "default";

export function getNotificationTone(
  type: NotificationType
): NotificationTone {
  switch (type) {
    case "REQUEST_APPROVED":
    case "PAYMENT_COMPLETED":
    case "RECYCLING_COMPLETED":
    case "REQUEST_COMPLETED":
      return "success";

    case "PAYMENT_REQUIRED":
      return "warning";

    case "REQUEST_REJECTED":
    case "REQUEST_CANCELLED":
    case "PAYMENT_FAILED":
      return "danger";

    default:
      return "default";
  }
}