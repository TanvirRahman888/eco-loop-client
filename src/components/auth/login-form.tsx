
"use client";

import {
  useState,
  type FormEvent,
} from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import {
  Mail,
  LogIn,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";

import { Checkbox } from "@/components/ui/checkbox";

import {
  AuthCard,
} from "@/components/auth/auth-card";

import {
  PasswordInput,
} from "@/components/auth/password-input";

import {
  GoogleSignIn,
} from "@/components/auth/google-sign-in";

import { authClient } from "@/lib/auth/auth-client";

import { useAuth } from "@/hooks/use-auth";

import {
  ROUTES,
  getSafeRedirect,
} from "@/config/routes";

import {
  loginSchema,
  type LoginFormValues,
} from "@/lib/validations/auth.validation";

// =====================================
// Form Error Types
// =====================================

type LoginErrors = Partial<
  Record<keyof LoginFormValues, string>
>;

// =====================================
// Initial Form Values
// =====================================

const INITIAL_VALUES: LoginFormValues = {
  email: "",

  password: "",

  rememberMe: true,
};

// =====================================
// Login Form
// =====================================

export function LoginForm() {
  const router = useRouter();

  const { refreshSession } = useAuth();

  const [values, setValues] =
    useState<LoginFormValues>(
      INITIAL_VALUES
    );

  const [errors, setErrors] =
    useState<LoginErrors>({});

  const [formError, setFormError] =
    useState<string | null>(null);

  const [isPending, setIsPending] =
    useState(false);

  // ===================================
  // Update Form Field
  // ===================================

  function updateField<
    TField extends keyof LoginFormValues
  >(
    field: TField,
    value: LoginFormValues[TField]
  ) {
    setValues((previous) => ({
      ...previous,

      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,

      [field]: undefined,
    }));

    setFormError(null);
  }

  // ===================================
  // Handle Login
  // ===================================

  async function handleSubmit(
    event: FormEvent<HTMLFormElement>
  ) {
    event.preventDefault();

    if (isPending) {
      return;
    }

    setErrors({});

    setFormError(null);

    const parsed =
      loginSchema.safeParse(values);

    if (!parsed.success) {
      const fieldErrors: LoginErrors = {};

      for (const issue of parsed.error.issues) {
        const field =
          issue.path[0] as keyof LoginFormValues;

        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      }

      setErrors(fieldErrors);

      return;
    }

    setIsPending(true);

    try {
      const result =
        await authClient.signIn.email({
          email: parsed.data.email,

          password: parsed.data.password,

          rememberMe:
            parsed.data.rememberMe,
        });

      if (result.error) {
        const message =
          result.error.status === 429
            ? "Too many attempts. Please try again later."
            : result.error.status === 403
              ? "Your account cannot sign in. Please contact support."
              : "Unable to sign in. Please check your credentials.";

        setFormError(message);

        toast.error(message);

        return;
      }

      setValues((previous) => ({
        ...previous,

        password: "",
      }));

      const user =
        await refreshSession();

      if (!user) {
        setFormError(
          "Unable to verify your application session. Please try again."
        );

        return;
      }

      toast.success(
        `Welcome back, ${user.name}!`
      );

      const params =
        new URLSearchParams(
          window.location.search
        );

      router.replace(
        getSafeRedirect(
          params.get("redirect"),
          user.role
        )
      );
    } catch {
      setFormError(
        "Unable to complete sign in. Please check your connection."
      );
    } finally {
      setIsPending(false);
    }
  }

  return (
    <AuthCard
      title="Welcome back"
      description="Sign in to your EcoLoop account."
    >
      <form
        noValidate
        onSubmit={handleSubmit}
        className="space-y-5"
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

        {/* Email */}

        <div className="space-y-2">
          <Label
            htmlFor="login-email"
            className="text-white/90"
          >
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
              id="login-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="you@example.com"
              value={values.email}
              disabled={isPending}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={
                errors.email
                  ? "login-email-error"
                  : undefined
              }
              onChange={(event) =>
                updateField(
                  "email",
                  event.target.value
                )
              }
              className="
                h-12 rounded-xl
                border-white/30 bg-white/5
                pl-10 text-white
                placeholder:text-white/50
                focus-visible:border-emerald-300
                focus-visible:ring-emerald-300/25
              "
            />
          </div>

          {errors.email && (
            <p
              id="login-email-error"
              className="text-xs text-red-200"
              role="alert"
            >
              {errors.email}
            </p>
          )}
        </div>

        {/* Password */}

        <div className="space-y-2">
          <Label
            htmlFor="login-password"
            className="text-white/90"
          >
            Password
          </Label>

          <PasswordInput
            id="login-password"
            name="password"
            autoComplete="current-password"
            required
            placeholder="Enter your password"
            value={values.password}
            disabled={isPending}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password
                ? "login-password-error"
                : undefined
            }
            onChange={(event) =>
              updateField(
                "password",
                event.target.value
              )
            }
          />

          {errors.password && (
            <p
              id="login-password-error"
              role="alert"
              className="text-xs text-red-200"
            >
              {errors.password}
            </p>
          )}
        </div>

        {/* Remember Me */}

        <div className="flex items-center gap-2.5">
          <Checkbox
            id="remember-me"
            checked={values.rememberMe}
            disabled={isPending}
            onCheckedChange={(checked) =>
              updateField(
                "rememberMe",
                checked === true
              )
            }
            className="
              border-white/50
              data-[state=checked]:border-emerald-500
              data-[state=checked]:bg-emerald-600
              data-[state=checked]:text-white
            "
          />

          <Label
            htmlFor="remember-me"
            className="
              cursor-pointer text-sm
              font-normal text-white/85
            "
          >
            Remember me
          </Label>
        </div>

        {/* Submit Button */}

        <Button
          type="submit"
          disabled={isPending}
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
            <LogIn
              className="size-4"
              aria-hidden="true"
            />
          )}

          {isPending
            ? "Signing in..."
            : "Sign in"}
        </Button>

        {/* Social Authentication Divider */}

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-white/20" />

          <span className="text-xs text-white/65">
            Or continue with
          </span>

          <div className="h-px flex-1 bg-white/20" />
        </div>

        <GoogleSignIn disabled={isPending} />

        {/* Registration Link */}

        <p className="text-center text-sm text-white/80">
          Don&apos;t have an account?{" "}

          <Link
            href={ROUTES.auth.register}
            className="
              font-semibold text-emerald-200
              hover:text-white hover:underline
            "
          >
            Create an account
          </Link>
        </p>
      </form>
    </AuthCard>
  );
}
