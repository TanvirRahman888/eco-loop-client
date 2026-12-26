
// =====================================
// Imports
// =====================================

import type {
  ApiSuccess,
  PaginatedApiSuccess,
  PaginationQuery,
  SortOrder,
} from "@/types/api";

// =====================================
// Notification Types
// =====================================

export type NotificationType =
  | "NEW_REQUEST"
  | "REQUEST_APPROVED"
  | "REQUEST_REJECTED"
  | "OPERATOR_ASSIGNED"
  | "PICKUP_SCHEDULED"
  | "WASTE_COLLECTED"
  | "PAYMENT_REQUIRED"
  | "PAYMENT_COMPLETED"
  | "PAYMENT_FAILED"
  | "RECYCLING_COMPLETED"
  | "REQUEST_COMPLETED"
  | "REQUEST_CANCELLED"
  | "GENERAL";

// =====================================
// Notification
// =====================================

export interface Notification {
  _id: string;

  type: NotificationType;

  title: string;

  message: string;

  requestId: string | null;

  link: string;

  isRead: boolean;

  readAt: string | null;

  createdAt: string;

  updatedAt: string;
}

// =====================================
// Notification List Query
// =====================================

export interface NotificationListQuery
  extends PaginationQuery {
  type?: NotificationType;

  isRead?: boolean;

  sortOrder?: SortOrder;
}

// =====================================
// Unread Notification Count
// =====================================

export interface UnreadNotificationCount {
  unreadCount: number;
}

// =====================================
// Mark All Notifications Result
// =====================================

export interface MarkAllNotificationsResult {
  modifiedCount: number;
}

// =====================================
// Notification List Response
// =====================================

export type NotificationListResponse =
  PaginatedApiSuccess<Notification>;

// =====================================
// Unread Notification Count Response
// =====================================

export type UnreadNotificationCountResponse =
  ApiSuccess<UnreadNotificationCount>;

// =====================================
// Mark Notification As Read Response
// =====================================

export type MarkNotificationAsReadResponse =
  ApiSuccess<Notification>;

// =====================================
// Mark All Notifications Response
// =====================================

export type MarkAllNotificationsResponse =
  ApiSuccess<MarkAllNotificationsResult>;
