"use client";

import { useState, type FormEvent } from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

import { PasswordRequirements } from "@/components/auth/password-requirements";

import {
  UserRound,
  Mail,
  UserRoundPlus,
  LoaderCircle,
  AlertCircle,
  CircleCheck,
  CircleX,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";

import { AuthCard } from "@/components/auth/auth-card";

import { PasswordInput } from "@/components/auth/password-input";

import { GoogleSignIn } from "@/components/auth/google-sign-in";

import { authClient } from "@/lib/auth/auth-client";

import { useAuth } from "@/hooks/use-auth";

import { ROUTES, getSafeRedirect } from "@/config/routes";

import {
  passwordSchema,
  registerSchema,
  type RegisterFormValues,
} from "@/lib/validations/auth.validation";

// =====================================
// Registration Error Types
// =====================================

type RegisterErrors = Partial<Record<keyof RegisterFormValues, string>>;

// =====================================
// Initial Registration Values
// =====================================

const INITIAL_VALUES: RegisterFormValues = {
  name: "",

  email: "",

  password: "",

  confirmPassword: "",
};

// =====================================
// Registration Form
// =====================================

export function RegisterForm() {
  const router = useRouter();

  const { refreshSession } = useAuth();

  const [values, setValues] = useState<RegisterFormValues>(INITIAL_VALUES);

  const [errors, setErrors] = useState<RegisterErrors>({});

  const [formError, setFormError] = useState<string | null>(null);

  const [isPending, setIsPending] = useState(false);

  // ===================================
  // Real-Time Password Validation
  // ===================================

  const isPasswordValid = passwordSchema.safeParse(values.password).success;

  const hasPasswordInput = values.password.length > 0;

  const hasConfirmPasswordInput = values.confirmPassword.length > 0;

  const passwordsMatch =
    hasConfirmPasswordInput && values.password === values.confirmPassword;

  const hasPasswordError =
    Boolean(errors.password) || (hasPasswordInput && !isPasswordValid);

  const hasConfirmPasswordError =
    Boolean(errors.confirmPassword) ||
    (hasConfirmPasswordInput && !passwordsMatch);

  // ===================================
  // Update Registration Field
  // ===================================

  function updateField<TField extends keyof RegisterFormValues>(
    field: TField,
    value: RegisterFormValues[TField],
  ) {
    setValues((previous) => ({
      ...previous,

      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,

      [field]: undefined,

      ...(field === "password" ? { confirmPassword: undefined } : {}),
    }));

    setFormError(null);
  }

  // ===================================
  // Handle Registration
  // ===================================

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (isPending) {
      return;
    }

    setErrors({});

    setFormError(null);

    const parsed = registerSchema.safeParse(values);

    if (!parsed.success) {
      const fieldErrors: RegisterErrors = {};

      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as keyof RegisterFormValues;

        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      }

      setErrors(fieldErrors);

      return;
    }

    setIsPending(true);

    try {
      const result = await authClient.signUp.email({
        name: parsed.data.name,

        email: parsed.data.email,

        password: parsed.data.password,
      });

      if (result.error) {
        const message =
          result.error.status === 429
            ? "Too many attempts. Please try again later."
            : "Unable to create your account. Please check your information or try signing in.";

        setFormError(message);

        toast.error(message);

        return;
      }

      setValues((previous) => ({
        ...previous,

        password: "",

        confirmPassword: "",
      }));

      const user = await refreshSession();

      if (!user) {
        setFormError(
          "Registration was accepted, but your session could not be verified. Please try signing in.",
        );

        return;
      }

      toast.success(`Welcome to EcoLoop, ${user.name}!`);

      const params = new URLSearchParams(window.location.search);

      router.replace(getSafeRedirect(params.get("redirect"), user.role));
    } catch {
      setFormError(
        "Registration could not be confirmed. Please check your connection or try signing in before submitting again.",
      );
    } finally {
      setIsPending(false);
    }
  }

  const inputClassName = `
    h-12 rounded-xl border-white/30
    bg-white/5 pl-10 text-white
    placeholder:text-white/50
    focus-visible:border-emerald-300
    focus-visible:ring-emerald-300/25
  `;

  return (
    <AuthCard
      title="Create an account"
      description="Join EcoLoop and build a cleaner tomorrow."
    >
      <form
        noValidate
        onSubmit={handleSubmit}
        className="space-y-4"
        aria-busy={isPending}
      >
        {/* Form Error */}

        {formError && (
          <div
            role="alert"
            className="
              flex items-start gap-2.5
              rounded-xl border border-red-300/30
              bg-red-950/40 p-3
              text-sm text-red-100
            "
          >
            <AlertCircle
              className="mt-0.5 size-4 shrink-0"
              aria-hidden="true"
            />

            <span>{formError}</span>
          </div>
        )}

        {/* Full Name */}

        <div className="space-y-2">
          <Label htmlFor="register-name" className="text-white/90">
            Full name
          </Label>

          <div className="relative">
            <UserRound
              aria-hidden="true"
              className="
                pointer-events-none absolute
                left-3 top-1/2 size-4
                -translate-y-1/2 text-white/65
              "
            />

            <Input
              id="register-name"
              name="name"
              autoComplete="name"
              required
              placeholder="Enter your full name"
              value={values.name}
              disabled={isPending}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "register-name-error" : undefined}
              onChange={(event) => updateField("name", event.target.value)}
              className={inputClassName}
            />
          </div>

          {errors.name && (
            <p
              id="register-name-error"
              role="alert"
              className="text-xs text-red-200"
            >
              {errors.name}
            </p>
          )}
        </div>

        {/* Email Address */}

        <div className="space-y-2">
          <Label htmlFor="register-email" className="text-white/90">
            Email address
          </Label>

          <div className="relative">
            <Mail
              aria-hidden="true"
              className="
                pointer-events-none absolute
                left-3 top-1/2 size-4
                -translate-y-1/2 text-white/65
              "
            />

            <Input
              id="register-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              value={values.email}
              disabled={isPending}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email ? "register-email-error" : undefined
              }
              onChange={(event) => updateField("email", event.target.value)}
              className={inputClassName}
            />
          </div>

          {errors.email && (
            <p
              id="register-email-error"
              role="alert"
              className="text-xs text-red-200"
            >
              {errors.email}
            </p>
          )}
        </div>

        {/* Password */}

        <div className="space-y-2">
          <Label htmlFor="register-password" className="text-white/90">
            Password
          </Label>

          <PasswordInput
            id="register-password"
            name="password"
            autoComplete="new-password"
            required
            placeholder="Create a password"
            value={values.password}
            disabled={isPending}
            aria-invalid={hasPasswordError}
            aria-describedby="register-password-requirements"
            onChange={(event) => updateField("password", event.target.value)}
            className={cn(
              hasPasswordError &&
                "border-red-400/80 focus-visible:border-red-400 focus-visible:ring-red-400/20",

              isPasswordValid &&
                "border-green-400/80 focus-visible:border-green-400 focus-visible:ring-green-400/20",
            )}
          />

          <PasswordRequirements
            id="register-password-requirements"
            password={values.password}
          />
        </div>

        {/* Confirm Password */}

        <div className="space-y-2">
          <Label htmlFor="register-confirm-password" className="text-white/90">
            Confirm password
          </Label>

          <PasswordInput
            id="register-confirm-password"
            name="confirmPassword"
            autoComplete="new-password"
            required
            placeholder="Confirm your password"
            value={values.confirmPassword}
            disabled={isPending}
            aria-invalid={hasConfirmPasswordError}
            aria-describedby={
              hasConfirmPasswordInput || errors.confirmPassword
                ? "register-confirm-password-feedback"
                : undefined
            }
            onChange={(event) =>
              updateField("confirmPassword", event.target.value)
            }
            className={cn(
              hasConfirmPasswordError &&
                "border-red-400/80 focus-visible:border-red-400 focus-visible:ring-red-400/20",

              passwordsMatch &&
                "border-green-400/80 focus-visible:border-green-400 focus-visible:ring-green-400/20",
            )}
          />

          {(hasConfirmPasswordInput || errors.confirmPassword) && (
            <div
              id="register-confirm-password-feedback"
              aria-live="polite"
              className={cn(
                "flex items-center gap-1.5 text-xs",

                passwordsMatch ? "text-green-300" : "text-red-200",
              )}
            >
              {passwordsMatch ? (
                <CircleCheck className="size-3.5 shrink-0" aria-hidden="true" />
              ) : (
                <CircleX className="size-3.5 shrink-0" aria-hidden="true" />
              )}

              <span>
                {passwordsMatch
                  ? "Passwords match."
                  : errors.confirmPassword || "Passwords do not match."}
              </span>
            </div>
          )}
        </div>

        {/* Submit Button */}

        <Button
          type="submit"
          disabled={isPending || !isPasswordValid || !passwordsMatch}
          className="
            h-12 w-full rounded-xl
            bg-emerald-700 font-semibold
            text-white shadow-lg
            shadow-emerald-950/20
            hover:bg-emerald-600
          "
        >
          {isPending ? (
            <LoaderCircle
              className="size-4 motion-safe:animate-spin"
              aria-hidden="true"
            />
          ) : (
            <UserRoundPlus className="size-4" aria-hidden="true" />
          )}

          {isPending ? "Creating your account..." : "Create account"}
        </Button>

        {/* Social Authentication Divider */}

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-white/20" />

          <span className="text-xs text-white/65">Or continue with</span>

          <div className="h-px flex-1 bg-white/20" />
        </div>

        <GoogleSignIn disabled={isPending} />

        {/* Login Link */}

        <p className="text-center text-sm text-white/80">
          Already have an account?{" "}
          <Link
            href={ROUTES.auth.login}
            className="
              font-semibold text-emerald-200
              hover:text-white hover:underline
            "
          >
            Sign in
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}
