"use client";

import {
  useRef,
  useState,
} from "react";

import { CircleAlert } from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import {
  ErrorState,
} from "@/components/shared/error-state";

import {
  ProfileHeader,
} from "@/components/dashboard/profile/profile-header";

import {
  ProfileSkeleton,
} from "@/components/dashboard/profile/profile-skeleton";

import {
  ProfilePersonalInformation,
} from "@/components/dashboard/profile/profile-personal-information";

import {
  ProfileAccountInformation,
} from "@/components/dashboard/profile/profile-account-information";

import {
  ProfilePasswordForm,
} from "@/components/dashboard/profile/profile-password-form";

import {
  ProfileSecurity,
} from "@/components/dashboard/profile/profile-security";

import {
  authClient,
} from "@/lib/auth/auth-client";

import { useAuth } from "@/hooks/use-auth";

import {
  formatDate,
} from "@/lib/formatters";

import {
  collectionImageUrlSchema,
} from "@/lib/validations/collection-request.validation";

import type {
  UserRole,
} from "@/types/status";

// =====================================
// Account Profile Properties
// =====================================

interface AccountProfileProps {
  role: UserRole;
}

// =====================================
// Shared Account Profile
// =====================================

export function AccountProfile({
  role,
}: AccountProfileProps) {
  const {
    user,

    scope,

    isAuthenticated,

    isLoading,

    refreshSession,
  } = useAuth();

  const sessionQuery =
    authClient.useSession();

  const [isRefreshing, setIsRefreshing] =
    useState(false);

  const refreshLock =
    useRef(false);

  // ===================================
  // Refresh Account Information
  // ===================================

  async function refreshProfile():
    Promise<void> {
    const expectedUserId =
      user?.userId;

    const refreshedUser =
      await refreshSession();

    if (
      !refreshedUser ||
      refreshedUser.userId !==
        expectedUserId
    ) {
      throw new Error(
        "Unable to refresh account information."
      );
    }
  }

  // ===================================
  // Manual Profile Refresh
  // ===================================

  async function handleRefresh() {
    if (refreshLock.current) {
      return;
    }

    refreshLock.current = true;

    setIsRefreshing(true);

    try {
      await refreshProfile();

      toast.success(
        "Profile refreshed successfully."
      );
    } catch {
      toast.error(
        "Unable to refresh your profile."
      );
    } finally {
      refreshLock.current = false;

      setIsRefreshing(false);
    }
  }

  // ===================================
  // Authentication Loading
  // ===================================

  if (
    isLoading ||
    sessionQuery.isPending
  ) {
    return <ProfileSkeleton />;
  }

  // ===================================
  // Verify Account Access
  // ===================================

  if (
    !isAuthenticated ||
    !user ||
    !scope ||
    user.role !== role ||
    scope.role !== role ||
    scope.userId !== user.userId
  ) {
    return (
      <ErrorState
        title="Account profile unavailable"
        description="A verified account session is required to view this profile."
      />
    );
  }

  // ===================================
  // Match Better Auth Session Identity
  // ===================================

  const sessionUser =
    !sessionQuery.error &&
    sessionQuery.data?.user.id ===
      user.userId
      ? sessionQuery.data.user
      : null;

  // ===================================
  // Optional Profile Information
  // ===================================

  const rawImageUrl =
    sessionUser?.image?.trim() ?? "";

  const imageUrl =
    rawImageUrl &&
    collectionImageUrlSchema.safeParse(
      rawImageUrl
    ).success
      ? rawImageUrl
      : undefined;

  const phoneNumber =
    sessionUser?.phoneNumber;

  const createdAt =
    sessionUser?.createdAt
      ? formatDate(
          sessionUser.createdAt
        )
      : undefined;

  // ===================================
  // Account Profile Interface
  // ===================================

  return (
    <div className="min-w-0 space-y-6">
      {/* Profile Identity */}

      <ProfileHeader
        user={user}
        imageUrl={imageUrl}
        isRefreshing={isRefreshing}
        onRefresh={() => {
          void handleRefresh();
        }}
      />

      {/* Session Information Warning */}

      {!sessionUser && (
        <div
          role="alert"
          className="flex flex-wrap items-start justify-between gap-4 rounded-xl border bg-warning-muted p-4"
        >
          <div className="flex items-start gap-3">
            <CircleAlert
              className="mt-0.5 size-5 shrink-0 text-warning"
              aria-hidden="true"
            />

            <div className="space-y-1">
              <p className="text-sm font-medium">
                Additional account information
                is unavailable
              </p>

              <p className="text-xs text-muted-foreground">
                Refresh your session before
                changing account information.
              </p>
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={isRefreshing}
            onClick={() => {
              void handleRefresh();
            }}
          >
            Retry
          </Button>
        </div>
      )}

      {/* Profile Content */}

      <div className="grid min-w-0 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">

        {/* Editable Account Information */}

        <div className="min-w-0 space-y-6">
          {sessionUser && (
            <>
              <ProfilePersonalInformation
                key={`${user.userId}:${user.name}`}
                user={user}
                phoneNumber={phoneNumber}
                onUpdated={refreshProfile}
              />

              <ProfilePasswordForm
                key={user.userId}
                onUpdated={refreshProfile}
              />
            </>
          )}

          {!sessionUser && (
            <ErrorState
              title="Profile editing unavailable"
              description="Your verified Better Auth session must be available before making account changes."
            />
          )}
        </div>

        {/* Account Sidebar */}

        <div className="min-w-0 space-y-6">
          <ProfileAccountInformation
            user={user}
            emailVerified={
              sessionUser?.emailVerified
            }
            createdAt={createdAt}
          />

          <ProfileSecurity />
        </div>

      </div>
    </div>
  );
}