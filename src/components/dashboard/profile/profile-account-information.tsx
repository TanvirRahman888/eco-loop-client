import {
  ShieldCheck,
  LockKeyhole,
} from "lucide-react";

import {
  ProfileSection,
} from "@/components/dashboard/profile/profile-section";

import type {
  CurrentUser,
} from "@/types/auth";

// =====================================
// Account Information Properties
// =====================================

interface ProfileAccountInformationProps {
  user: CurrentUser;

  emailVerified?: boolean;

  createdAt?: string;
}

// =====================================
// Role Display Labels
// =====================================

const ROLE_LABELS = {
  customer: "Customer",

  operator: "Operator",

  admin: "Administrator",
} as const;

// =====================================
// Account Information Field
// =====================================

function AccountField({
  label,
  value,
}: {
  label: string;

  value: string;
}) {
  return (
    <div className="space-y-1.5">
      <dt className="text-xs font-medium text-muted-foreground">
        {label}
      </dt>

      <dd className="wrap-break-word text-sm font-semibold">
        {value || "—"}
      </dd>
    </div>
  );
}

// =====================================
// Profile Account Information
// =====================================

export function ProfileAccountInformation({
  user,
  emailVerified,
  createdAt,
}: ProfileAccountInformationProps) {
  return (
    <ProfileSection
      id="profile-account-heading"
      title="Account information"
      description="Your account identity and access permissions"
      icon={<ShieldCheck />}
    >
      <dl className="space-y-5">
        <AccountField
          label="Account role"
          value={ROLE_LABELS[user.role]}
        />

        <AccountField
          label="Account status"
          value={
            user.accountStatus === "ACTIVE"
              ? "Active"
              : "Inactive"
          }
        />

        <AccountField
          label="Email verification"
          value={
            emailVerified === undefined
              ? "Unavailable"
              : emailVerified
                ? "Verified"
                : "Not verified"
          }
        />

        {createdAt && (
          <AccountField
            label="Member since"
            value={createdAt}
          />
        )}

        <AccountField
          label="Account ID"
          value={user.userId}
        />
      </dl>

      <div className="flex items-start gap-3 rounded-xl border bg-muted/40 p-4">
        <LockKeyhole
          className="mt-0.5 size-4 shrink-0 text-primary"
          aria-hidden="true"
        />

        <p className="text-xs leading-relaxed text-muted-foreground">
          Account roles and access permissions
          are managed by the platform.
          They cannot be changed from
          your personal profile.
        </p>
      </div>
    </ProfileSection>
  );
}