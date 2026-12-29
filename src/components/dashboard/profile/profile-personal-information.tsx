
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
  Phone,
  Link2,
  Camera,
  Trash2,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  UserAvatar,
} from "@/components/shared/user-avatar";

import {
  ProfileSection,
} from "@/components/dashboard/profile/profile-section";

import {
  authClient,
} from "@/lib/auth/auth-client";

import {
  updateProfileSchema,
  profileImageSchema,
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

  imageUrl?: string | null;

  address?: string | null;

  onUpdated: () => Promise<void>;
}

// =====================================
// Profile Personal Information
// =====================================

export function ProfilePersonalInformation({
  user,
  phoneNumber,
  imageUrl,
  address,
  onUpdated,
}: ProfilePersonalInformationProps) {
  const initialPhone =
    phoneNumber ?? user.phone ?? "";

  const initialImage =
    imageUrl ?? user.image ?? "";

  const [name, setName] =
    useState(user.name);

  const [phone, setPhone] =
    useState(initialPhone);

  const [image, setImage] =
    useState(initialImage);

  const [error, setError] =
    useState("");

  const [isPending, setIsPending] =
    useState(false);

  const submissionLock =
    useRef(false);

  // ===================================
  // Detect Profile Changes
  // ===================================

  const hasChanges =
    name.trim() !== user.name.trim() ||
    phone.trim() !== initialPhone.trim() ||
    image.trim() !== initialImage.trim();

  const imageValidation =
    profileImageSchema.safeParse(image);

  const previewImage =
    imageValidation.success &&
    imageValidation.data
      ? imageValidation.data
      : undefined;

  // ===================================
  // Reset Form
  // ===================================

  function resetForm() {
    setName(user.name);

    setPhone(initialPhone);

    setImage(initialImage);

    setError("");
  }

  // ===================================
  // Update Personal Information
  // ===================================

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>,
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
      updateProfileSchema.safeParse({
        name,
        phone,
        image,
      });

    if (!result.success) {
      setError(
        result.error.issues[0]?.message ??
          "Enter valid profile information.",
      );

      return;
    }

    submissionLock.current = true;

    setIsPending(true);

    try {
      const response =
        await authClient.updateUser({
          name: result.data.name,

          phone: result.data.phone,

          image: result.data.image || null,
        });

      if (response.error) {
        setError(
          response.error.message ||
            "Unable to update your profile.",
        );

        return;
      }

      toast.success(
        "Profile updated successfully.",
      );

      try {
        await onUpdated();

      } catch {
        toast.error(
          "Your profile was saved, but the latest account information could not be refreshed.",
        );
      }

    } catch {
      setError(
        "The profile update could not be confirmed. Refresh your profile before trying again.",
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
        {/* Profile Picture */}

        <div className="space-y-4">
          <Label htmlFor="profile-image">
            Profile picture
          </Label>

          <div
            className="
              flex flex-wrap items-center gap-5
              rounded-2xl border bg-muted/20
              p-4 sm:p-5
            "
          >
            <div className="relative">
              <UserAvatar
                name={name || user.name}
                imageUrl={previewImage}
                size="xl"
              />

              <div
                className="
                  absolute -bottom-1 -right-1
                  flex size-8 items-center
                  justify-center rounded-full
                  border-2 border-background
                  bg-primary
                  text-primary-foreground
                "
              >
                <Camera
                  className="size-4"
                  aria-hidden="true"
                />
              </div>
            </div>

            <div className="min-w-0 flex-1 space-y-2">
              <p className="text-sm font-semibold">
                Profile picture preview
              </p>

              <p
                className="
                  text-xs leading-relaxed
                  text-muted-foreground
                "
              >
                Add a public HTTPS image URL.
                Your existing Google profile
                picture can also be used.
              </p>

              {image.trim() && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={isPending}
                  onClick={() => {
                    setImage("");

                    setError("");
                  }}
                  className="
                    rounded-lg
                    text-destructive
                    hover:text-destructive
                  "
                >
                  <Trash2
                    className="size-3.5"
                    aria-hidden="true"
                  />

                  Remove picture
                </Button>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="profile-image">
              Profile picture URL
            </Label>

            <div className="relative">
              <Link2
                aria-hidden="true"
                className="
                  pointer-events-none absolute
                  left-3 top-1/2 size-4
                  -translate-y-1/2
                  text-muted-foreground
                "
              />

              <Input
                id="profile-image"
                type="url"
                value={image}
                maxLength={2048}
                disabled={isPending}
                placeholder="https://example.com/profile.jpg"
                aria-invalid={!imageValidation.success}
                onChange={(event) => {
                  setImage(event.target.value);

                  setError("");
                }}
                className="pl-10"
              />
            </div>

            {!imageValidation.success ? (
              <p className="text-xs text-destructive">
                Enter a valid HTTPS image URL.
              </p>
            ) : (
              <p
                className="
                  text-xs text-muted-foreground
                "
              >
                Leave empty to display your initials.
                Changes are applied after saving.
              </p>
            )}
          </div>
        </div>

        <div className="border-t" />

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
            onChange={(event) => {
              setName(event.target.value);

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
              className="
                pointer-events-none absolute
                left-3 top-1/2 size-4
                -translate-y-1/2
                text-muted-foreground
              "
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
              className="
                pointer-events-none absolute
                right-3 top-1/2 size-4
                -translate-y-1/2
                text-muted-foreground
              "
            />
          </div>

          <p className="text-xs text-muted-foreground">
            Email changes are not available
            through this profile form.
          </p>
        </div>

        {/* Phone Number */}

        <div className="space-y-2">
          <Label htmlFor="profile-phone">
            Phone number
          </Label>

          <div className="relative">
            <Phone
              aria-hidden="true"
              className="
                pointer-events-none absolute
                left-3 top-1/2 size-4
                -translate-y-1/2
                text-muted-foreground
              "
            />

            <Input
              id="profile-phone"
              type="tel"
              autoComplete="tel"
              inputMode="tel"
              value={phone}
              maxLength={14}
              disabled={isPending}
              placeholder="017XXXXXXXX"
              onChange={(event) => {
                setPhone(event.target.value);

                setError("");
              }}
              className="pl-10"
            />
          </div>

          <p className="text-xs text-muted-foreground">
            Enter a valid Bangladesh mobile
            number, such as 017XXXXXXXX or
            +88017XXXXXXXX.
          </p>
        </div>

        {/* Existing Address */}

        {address !== undefined && (
          <div className="space-y-2">
            <Label>Address</Label>

            <div
              className="
                min-h-20 wrap-break-word
                whitespace-pre-wrap
                rounded-lg border
                bg-muted/30 p-3 text-sm
              "
            >
              {address?.trim() ||
                "Not provided"}
            </div>
          </div>
        )}

        {/* Form Error */}

        {error && (
          <p
            role="alert"
            className="
              rounded-lg bg-danger-muted
              p-3 text-sm text-destructive
            "
          >
            {error}
          </p>
        )}

        {/* Form Actions */}

        <div className="flex flex-wrap gap-3 border-t pt-5">
          <Button
            type="submit"
            disabled={
              isPending ||
              !hasChanges ||
              !imageValidation.success
            }
            className="rounded-xl"
          >
            {isPending ? (
              <LoaderCircle
                className="
                  size-4 motion-safe:animate-spin
                "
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
