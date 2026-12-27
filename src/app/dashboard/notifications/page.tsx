
import type { Metadata } from "next";

import {
  NotificationCenter,
} from "@/components/dashboard/notifications/notification-center";

// =====================================
// Customer Notification Metadata
// =====================================

export const metadata: Metadata = {
  title: "My Notifications",

  description:
    "Stay informed about your EcoLoop collection requests, pickup schedules, payment updates and recycling activities.",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Customer Notifications Page
// =====================================

export default function CustomerNotificationsPage() {
  return (
    <NotificationCenter role="customer" />
  );
}
