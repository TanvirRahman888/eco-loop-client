"use client";

import {
  useRef,
  useState,
  type FormEvent,
} from "react";

import {
  UserRound,
  Mail,
  LockKeyhole,
  Save,
  LoaderCircle,
  RotateCcw,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  ProfileSection,
} from "@/components/dashboard/profile/profile-section";

import {
  authClient,
} from "@/lib/auth/auth-client";

import {
  updateProfileNameSchema,
} from "@/lib/validations/profile.validation";

import type {
  CurrentUser,
} from "@/types/auth";

// =====================================
// Personal Information Properties
// =====================================

interface ProfilePersonalInformationProps {
  user: CurrentUser;

  phoneNumber?: string | null;

  address?: string | null;

  onUpdated: () => Promise<void>;
}

// =====================================
// Profile Personal Information
// =====================================

export function ProfilePersonalInformation({
  user,
  phoneNumber,
  address,
  onUpdated,
}: ProfilePersonalInformationProps) {
  const [name, setName] =
    useState(user.name);

  const [error, setError] =
    useState("");

  const [isPending, setIsPending] =
    useState(false);

  const submissionLock =
    useRef(false);

  const hasChanges =
    name.trim() !== user.name.trim();

  // ===================================
  // Reset Form
  // ===================================

  function resetForm() {
    setName(user.name);

    setError("");
  }

  // ===================================
  // Update Personal Information
  // ===================================

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (
      submissionLock.current ||
      !hasChanges
    ) {
      return;
    }

    setError("");

    const result =
      updateProfileNameSchema.safeParse({
        name,
      });

    if (!result.success) {
      setError(
        result.error.issues[0]?.message ??
          "Enter a valid name."
      );

      return;
    }

    submissionLock.current = true;

    setIsPending(true);

    try {
      const response =
        await authClient.updateUser({
          name: result.data.name,
        });

      if (response.error) {
        setError(
          response.error.message ||
            "Unable to update your profile."
        );

        return;
      }

      toast.success(
        "Profile updated successfully."
      );

      try {
        await onUpdated();
      } catch {
        toast.error(
          "Your profile was saved, but the latest account information could not be refreshed."
        );
      }
    } catch {
      setError(
        "The profile update could not be confirmed. Refresh your profile before trying again."
      );
    } finally {
      submissionLock.current = false;

      setIsPending(false);
    }
  }

  return (
    <ProfileSection
      id="profile-personal-heading"
      title="Personal information"
      description="Manage information associated with your EcoLoop account"
      icon={<UserRound />}
    >
      <form
        noValidate
        onSubmit={handleSubmit}
        className="space-y-6"
      >
        {/* Full Name */}

        <div className="space-y-2">
          <Label htmlFor="profile-full-name">
            Full name
          </Label>

          <Input
            id="profile-full-name"
            autoComplete="name"
            value={name}
            maxLength={100}
            disabled={isPending}
            aria-invalid={Boolean(error)}
            onChange={(event) => {
              setName(
                event.target.value
              );

              setError("");
            }}
          />

          <p className="text-xs text-muted-foreground">
            This name appears throughout
            your EcoLoop account.
          </p>
        </div>

        {/* Email Address */}

        <div className="space-y-2">
          <Label htmlFor="profile-email">
            Email address
          </Label>

          <div className="relative">
            <Mail
              aria-hidden="true"
              className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />

            <Input
              id="profile-email"
              type="email"
              value={user.email}
              readOnly
              className="bg-muted/30 pl-10 pr-10"
            />

            <LockKeyhole
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground"
            />
          </div>

          <p className="text-xs text-muted-foreground">
            Email changes are not available
            through this profile form.
          </p>
        </div>

        {/* Phone Number */}

        {phoneNumber !== undefined && (
          <div className="space-y-2">
            <Label htmlFor="profile-phone">
              Phone number
            </Label>

            <Input
              id="profile-phone"
              type="tel"
              value={phoneNumber ?? ""}
              readOnly
              placeholder="Not provided"
              className="bg-muted/30"
            />
          </div>
        )}

        {/* Address */}

        {address !== undefined && (
          <div className="space-y-2">
            <Label>Address</Label>

            <div className="min-h-20 wrap-break-word whitespace-pre-wrap rounded-lg border bg-muted/30 p-3 text-sm">
              {address?.trim() ||
                "Not provided"}
            </div>
          </div>
        )}

        {/* Form Error */}

        {error && (
          <p
            role="alert"
            className="rounded-lg bg-danger-muted p-3 text-sm text-destructive"
          >
            {error}
          </p>
        )}

        {/* Form Actions */}

        <div className="flex flex-wrap gap-3 border-t pt-5">
          <Button
            type="submit"
            disabled={
              isPending || !hasChanges
            }
            className="rounded-xl"
          >
            {isPending ? (
              <LoaderCircle
                className="size-4 motion-safe:animate-spin"
                aria-hidden="true"
              />
            ) : (
              <Save
                className="size-4"
                aria-hidden="true"
              />
            )}

            {isPending
              ? "Saving..."
              : "Save Changes"}
          </Button>

          <Button
            type="button"
            variant="outline"
            disabled={
              isPending || !hasChanges
            }
            onClick={resetForm}
            className="rounded-xl"
          >
            <RotateCcw
              className="size-4"
              aria-hidden="true"
            />

            Reset
          </Button>
        </div>
      </form>
    </ProfileSection>
  );
}