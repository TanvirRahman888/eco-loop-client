"use client";

import Link from "next/link";

import {
  Bell,
  ClipboardList,
  CalendarDays,
  Truck,
  Wallet,
  Recycle,
  CircleCheck,
  CircleAlert,
  ArrowUpRight,
  Check,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  formatDate,
} from "@/lib/formatters";

import {
  NOTIFICATION_TYPE_LABELS,
  getNotificationTone,
  getNotificationRequestHref,
} from "@/lib/notification/notification-utils";

import type {
  Notification,
  NotificationType,
} from "@/types/notification";

import type {
  UserRole,
} from "@/types/status";

// =====================================
// Notification Type Icons
// =====================================

const NOTIFICATION_ICONS:
  Record<NotificationType, LucideIcon> = {
    NEW_REQUEST:
      ClipboardList,

    REQUEST_APPROVED:
      CircleCheck,

    REQUEST_REJECTED:
      CircleAlert,

    OPERATOR_ASSIGNED:
      Truck,

    PICKUP_SCHEDULED:
      CalendarDays,

    WASTE_COLLECTED:
      Truck,

    PAYMENT_REQUIRED:
      Wallet,

    PAYMENT_COMPLETED:
      Wallet,

    PAYMENT_FAILED:
      CircleAlert,

    RECYCLING_COMPLETED:
      Recycle,

    REQUEST_COMPLETED:
      CircleCheck,

    REQUEST_CANCELLED:
      CircleAlert,

    GENERAL:
      Bell,
  };

// =====================================
// Notification Card Properties
// =====================================

interface NotificationCardProps {
  notification: Notification;

  role: UserRole;

  disabled?: boolean;

  isMarkingRead?: boolean;

  onMarkRead: (
    id: string
  ) => void;
}

// =====================================
// Notification Card
// =====================================

export function NotificationCard({
  notification,
  role,
  disabled = false,
  isMarkingRead = false,
  onMarkRead,
}: NotificationCardProps) {
  const Icon =
    NOTIFICATION_ICONS[
      notification.type
    ] ?? Bell;

  const tone =
    getNotificationTone(
      notification.type
    );

  const toneClasses = {
    success:
      "bg-success-muted text-success",

    warning:
      "bg-warning-muted text-warning",

    danger:
      "bg-danger-muted text-destructive",

    default:
      "bg-primary/10 text-primary",
  }[tone];

  const requestHref =
    getNotificationRequestHref(
      notification,
      role
    );

  return (
    <article
      className={
        notification.isRead
          ? "min-w-0 rounded-2xl border bg-card p-4 sm:p-5"
          : "min-w-0 rounded-2xl border border-primary/25 bg-primary/5 p-4 sm:p-5"
      }
    >
      <div className="flex items-start gap-3 sm:gap-4">

        {/* Notification Icon */}

        <div
          className={`flex size-10 shrink-0 items-center justify-center rounded-xl ${toneClasses}`}
        >
          <Icon
            className="size-5"
            aria-hidden="true"
          />
        </div>

        {/* Notification Content */}

        <div className="min-w-0 flex-1 space-y-3">

          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0 space-y-1">
              <p className="text-xs font-medium text-muted-foreground">
                {
                  NOTIFICATION_TYPE_LABELS[
                    notification.type
                  ] ?? "Notification"
                }
              </p>

              <h2 className="wrap-break-word font-semibold">
                {notification.title}
              </h2>
            </div>

            {!notification.isRead && (
              <span
                aria-label="Unread notification"
                className="mt-2 size-2 shrink-0 rounded-full bg-primary"
              />
            )}
          </div>

          <p className="whitespace-pre-wrap wrap-break-word text-sm leading-relaxed text-muted-foreground">
            {notification.message}
          </p>

          <p className="text-xs text-muted-foreground">
            {formatDate(
              notification.createdAt
            )}
          </p>

          {/* Notification Actions */}

          <div className="flex flex-wrap items-center gap-2">

            {requestHref && (
              <Button
                asChild
                variant="outline"
                size="sm"
              >
                <Link href={requestHref}>
                  View Request

                  <ArrowUpRight
                    className="size-3.5"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
            )}

            {!notification.isRead ? (
              <Button
                type="button"
                variant="ghost"
                size="sm"
                disabled={
                  disabled ||
                  isMarkingRead
                }
                onClick={() =>
                  onMarkRead(
                    notification._id
                  )
                }
              >
                <Check
                  className="size-4"
                  aria-hidden="true"
                />

                {isMarkingRead
                  ? "Marking..."
                  : "Mark as Read"}
              </Button>
            ) : (
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <Check
                  className="size-3.5"
                  aria-hidden="true"
                />

                Read
              </span>
            )}

          </div>

        </div>
      </div>
    </article>
  );
}