"use client";

import {
  useRef,
  useState,
  type FormEvent,
} from "react";

import {
  KeyRound,
  LoaderCircle,
  ShieldCheck,
  Check,
  Circle,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import {
  Checkbox,
} from "@/components/ui/checkbox";

import {
  ProfileSection,
} from "@/components/dashboard/profile/profile-section";

import {
  authClient,
} from "@/lib/auth/auth-client";

import {
  getPasswordRequirements,
} from "@/lib/validations/auth.validation";

import {
  changePasswordSchema,
  type ChangePasswordFormValues,
} from "@/lib/validations/profile.validation";

// =====================================
// Initial Password Form
// =====================================

const INITIAL_FORM:
  ChangePasswordFormValues = {
    currentPassword: "",

    newPassword: "",

    confirmPassword: "",

    revokeOtherSessions: true,
  };

// =====================================
// Password Form Properties
// =====================================

interface ProfilePasswordFormProps {
  onUpdated: () => Promise<void>;
}

// =====================================
// Profile Password Form
// =====================================

export function ProfilePasswordForm({
  onUpdated,
}: ProfilePasswordFormProps) {
  const [form, setForm] =
    useState<ChangePasswordFormValues>({
      ...INITIAL_FORM,
    });

  const [error, setError] =
    useState("");

  const [isPending, setIsPending] =
    useState(false);

  const submissionLock =
    useRef(false);

  const requirements =
    getPasswordRequirements(
      form.newPassword
    );

  // ===================================
  // Update Form
  // ===================================

  function updateForm(
    changes: Partial<ChangePasswordFormValues>
  ) {
    setForm((previous) => ({
      ...previous,

      ...changes,
    }));

    setError("");
  }

  // ===================================
  // Change Password
  // ===================================

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (submissionLock.current) {
      return;
    }

    setError("");

    const result =
      changePasswordSchema.safeParse(
        form
      );

    if (!result.success) {
      setError(
        result.error.issues[0]?.message ??
          "Check your password information."
      );

      return;
    }

    submissionLock.current = true;

    setIsPending(true);

    try {
      const response =
        await authClient.changePassword({
          currentPassword:
            result.data.currentPassword,

          newPassword:
            result.data.newPassword,

          revokeOtherSessions:
            result.data.revokeOtherSessions,
        });

      if (response.error) {
        setForm((previous) => ({
          ...previous,

          currentPassword: "",
        }));

        setError(
          "Unable to change your password. Check your current password and ensure that your account supports password authentication."
        );

        return;
      }

      setForm({
        ...INITIAL_FORM,
      });

      toast.success(
        "Password changed successfully."
      );

      try {
        await onUpdated();
      } catch {
        toast.error(
          "Your password was changed. Sign in again if your session is no longer available."
        );
      }
    } catch {
      setForm({
        ...INITIAL_FORM,
      });

      setError(
        "The password change could not be confirmed. Check your account session before trying again."
      );
    } finally {
      submissionLock.current = false;

      setIsPending(false);
    }
  }

  return (
    <ProfileSection
      id="profile-password-heading"
      title="Change password"
      description="Update your password to help protect your account"
      icon={<KeyRound />}
    >
      <form
        noValidate
        onSubmit={handleSubmit}
        className="space-y-5"
      >
        {/* Account Compatibility */}

        <p className="rounded-xl border bg-muted/30 p-4 text-xs leading-relaxed text-muted-foreground">
          Password changing is available
          for accounts that have an existing
          password. Accounts created only
          through Google may not have a
          current password.
        </p>

        {/* Current Password */}

        <div className="space-y-2">
          <Label htmlFor="current-password">
            Current password
          </Label>

          <Input
            id="current-password"
            type="password"
            autoComplete="current-password"
            value={form.currentPassword}
            maxLength={128}
            disabled={isPending}
            onChange={(event) =>
              updateForm({
                currentPassword:
                  event.target.value,
              })
            }
          />
        </div>

        {/* New Password */}

        <div className="space-y-2">
          <Label htmlFor="new-password">
            New password
          </Label>

          <Input
            id="new-password"
            type="password"
            autoComplete="new-password"
            value={form.newPassword}
            maxLength={128}
            disabled={isPending}
            onChange={(event) =>
              updateForm({
                newPassword:
                  event.target.value,
              })
            }
          />
        </div>

        {/* Password Requirements */}

        <div className="space-y-3 rounded-xl border bg-muted/30 p-4">
          <p className="text-xs font-semibold">
            Password requirements
          </p>

          <ul className="space-y-2">
            {requirements.map(
              (requirement) => (
                <li
                  key={requirement.id}
                  className="flex items-center gap-2 text-xs"
                >
                  {requirement.valid ? (
                    <Check
                      className="size-4 shrink-0 text-success"
                      aria-hidden="true"
                    />
                  ) : (
                    <Circle
                      className="size-3 shrink-0 text-muted-foreground"
                      aria-hidden="true"
                    />
                  )}

                  <span
                    className={
                      requirement.valid
                        ? "text-success"
                        : "text-muted-foreground"
                    }
                  >
                    {requirement.label}
                  </span>
                </li>
              )
            )}
          </ul>
        </div>

        {/* Confirm Password */}

        <div className="space-y-2">
          <Label htmlFor="confirm-new-password">
            Confirm new password
          </Label>

          <Input
            id="confirm-new-password"
            type="password"
            autoComplete="new-password"
            value={form.confirmPassword}
            maxLength={128}
            disabled={isPending}
            onChange={(event) =>
              updateForm({
                confirmPassword:
                  event.target.value,
              })
            }
          />
        </div>

        {/* Revoke Other Sessions */}

        <div className="flex items-start gap-3 rounded-xl border p-4">
          <Checkbox
            id="revoke-other-sessions"
            checked={
              form.revokeOtherSessions
            }
            disabled={isPending}
            onCheckedChange={(checked) =>
              updateForm({
                revokeOtherSessions:
                  checked === true,
              })
            }
          />

          <div className="space-y-2">
            <Label htmlFor="revoke-other-sessions">
              Sign out other sessions
            </Label>

            <p className="text-xs leading-relaxed text-muted-foreground">
              Revoke your other active
              sessions after changing
              your password.
            </p>
          </div>
        </div>

        {/* Submission Error */}

        {error && (
          <p
            role="alert"
            className="rounded-lg bg-danger-muted p-3 text-sm text-destructive"
          >
            {error}
          </p>
        )}

        {/* Submit */}

        <Button
          type="submit"
          disabled={
            isPending ||
            !form.currentPassword ||
            !form.newPassword ||
            !form.confirmPassword
          }
          className="w-full rounded-xl sm:w-auto"
        >
          {isPending ? (
            <LoaderCircle
              className="size-4 motion-safe:animate-spin"
              aria-hidden="true"
            />
          ) : (
            <ShieldCheck
              className="size-4"
              aria-hidden="true"
            />
          )}

          {isPending
            ? "Changing Password..."
            : "Change Password"}
        </Button>
      </form>
    </ProfileSection>
  );
}