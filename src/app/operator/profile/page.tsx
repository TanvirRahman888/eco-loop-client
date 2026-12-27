import type { Metadata } from "next";

import {
  AccountProfile,
} from "@/components/dashboard/profile/account-profile";

// =====================================
// Operator Profile Metadata
// =====================================

export const metadata: Metadata = {
  title: "Operator Profile",

  description:
    "Manage your EcoLoop operator account, personal information and account security.",

  robots: {
    index: false,

    follow: false,
  },
};

// =====================================
// Operator Profile Page
// =====================================

export default function OperatorProfilePage() {
  return (
    <AccountProfile role="operator" />
  );
}