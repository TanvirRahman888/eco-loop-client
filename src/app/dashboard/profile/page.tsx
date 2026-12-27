import type { Metadata } from "next";

import {
  AccountProfile,
} from "@/components/dashboard/profile/account-profile";

// =====================================
// Profile Metadata
// =====================================

export const metadata: Metadata = {
  title: "My Profile",

  description:
    "Manage your EcoLoop account and personal information.",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Customer Profile Page
// =====================================

export default function CustomerProfilePage() {
  return (
    <AccountProfile role="customer" />
  );
}