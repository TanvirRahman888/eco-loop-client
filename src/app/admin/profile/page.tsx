
import type { Metadata } from "next";

import {
  AccountProfile,
} from "@/components/dashboard/profile/account-profile";

// =====================================
// Administrator Profile Metadata
// =====================================

export const metadata: Metadata = {
  title: "Administrator Profile",

  description:
    "Manage your EcoLoop administrator account, personal information, password and account security.",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Administrator Profile Page
// =====================================

export default function AdminProfilePage() {
  return (
    <AccountProfile role="admin" />
  );
}
