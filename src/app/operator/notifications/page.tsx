import type { Metadata } from "next";

import {
  NotificationCenter,
} from "@/components/dashboard/notifications/notification-center";

// =====================================
// Notification Page Metadata
// =====================================

export const metadata: Metadata = {
  title: "Operator Notifications",

  description:
    "View EcoLoop operator notifications and stay updated with assigned collection activities.",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Operator Notifications Page
// =====================================

export default function OperatorNotificationsPage() {
  return (
    <NotificationCenter role="operator" />
  );
}