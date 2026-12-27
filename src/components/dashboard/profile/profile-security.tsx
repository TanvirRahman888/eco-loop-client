"use client";

import {
  useRef,
  useState,
} from "react";

import { useRouter } from "next/navigation";

import {
  ShieldCheck,
  LogOut,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import {
  ConfirmDialog,
} from "@/components/shared/confirm-dialog";

import {
  ProfileSection,
} from "@/components/dashboard/profile/profile-section";

import { useAuth } from "@/hooks/use-auth";

import { ROUTES } from "@/config/routes";

// =====================================
// Profile Security
// =====================================

export function ProfileSecurity() {
  const router = useRouter();

  const { logout } = useAuth();

  const [open, setOpen] =
    useState(false);

  const [isPending, setIsPending] =
    useState(false);

  const submissionLock =
    useRef(false);

  // ===================================
  // Sign Out
  // ===================================

  async function handleLogout() {
    if (submissionLock.current) {
      return;
    }

    submissionLock.current = true;

    setIsPending(true);

    try {
      await logout();

      setOpen(false);

      toast.success(
        "Signed out successfully."
      );

      router.replace(
        ROUTES.auth.login
      );
    } catch {
      toast.error(
        "Unable to sign out. Please try again."
      );
    } finally {
      submissionLock.current = false;

      setIsPending(false);
    }
  }

  return (
    <ProfileSection
      id="profile-security-heading"
      title="Account security"
      description="Manage access to your current account session"
      icon={<ShieldCheck />}
    >
      <div className="space-y-3">
        <h3 className="text-sm font-semibold">
          Current session
        </h3>

        <p className="text-sm leading-relaxed text-muted-foreground">
          Sign out of your current session
          when using a shared or public device.
        </p>

        <ConfirmDialog
          open={open}
          onOpenChange={setOpen}
          title="Sign out of EcoLoop?"
          description="You will need to sign in again to access your account and dashboard."
          confirmText="Sign Out"
          cancelText="Stay Signed In"
          pendingText="Signing out..."
          variant="default"
          isPending={isPending}
          onConfirm={() => {
            void handleLogout();
          }}
          trigger={
            <Button
              type="button"
              variant="outline"
              disabled={isPending}
              className="w-full rounded-xl"
            >
              <LogOut
                className="size-4"
                aria-hidden="true"
              />

              Sign Out
            </Button>
          }
        />
      </div>
    </ProfileSection>
  );
}