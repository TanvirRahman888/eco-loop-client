
import type { Metadata } from "next";

import {
  NotificationCenter,
} from "@/components/dashboard/notifications/notification-center";

// =====================================
// Administrator Notification Metadata
// =====================================

export const metadata: Metadata = {
  title: "Administrator Notifications",

  description:
    "View EcoLoop administrator notifications and stay informed about collection operations and platform activities.",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Administrator Notifications Page
// =====================================

export default function AdminNotificationsPage() {
  return (
    <NotificationCenter role="admin" />
  );
}
