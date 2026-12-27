
"use client";

import { useState } from "react";

import { LoaderCircle } from "lucide-react";

import { toast } from "sonner";

import { Button } from "@/components/ui/button";

import { authClient } from "@/lib/auth/auth-client";

import { ENV } from "@/config/env";

import { ROUTES } from "@/config/routes";

// =====================================
// Component Properties
// =====================================

interface GoogleSignInProps {
  disabled?: boolean;
}

// =====================================
// Google Logo
// =====================================

function GoogleLogo() {
  return (
    <svg
      viewBox="0 0 48 48"
      className="size-5 shrink-0"
      aria-hidden="true"
    >
      <path
        fill="#EA4335"
        d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"
      />

      <path
        fill="#4285F4"
        d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.24 5.48-4.76 7.18l7.73 6C44.42 38.04 46.98 31.86 46.98 24.55z"
      />

      <path
        fill="#FBBC05"
        d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.28-3.13.78-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19z"
      />

      <path
        fill="#34A853"
        d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6C30.03 37.65 27.25 38.5 24 38.5c-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"
      />
    </svg>
  );
}

// =====================================
// Google Sign-In
// =====================================

export function GoogleSignIn({
  disabled = false,
}: GoogleSignInProps) {
  const [isPending, setIsPending] =
    useState(false);

  async function handleGoogleSignIn() {
    if (isPending || disabled) {
      return;
    }

    setIsPending(true);

    try {
      const callbackURL = new URL(
        ROUTES.auth.login,
        ENV.appUrl
      );

      const redirect = new URLSearchParams(
        window.location.search
      ).get("redirect");

      if (redirect) {
        callbackURL.searchParams.set(
          "redirect",
          redirect
        );
      }

      const result =
        await authClient.signIn.social({
          provider: "google",

          callbackURL:
            callbackURL.toString(),

          errorCallbackURL:
            `${ENV.appUrl}${ROUTES.auth.login}?error=oauth`,
        });

      if (result.error) {
        toast.error(
          "Unable to continue with Google. Please try again."
        );
      }
    } catch {
      toast.error(
        "Google authentication is temporarily unavailable."
      );
    } finally {
      setIsPending(false);
    }
  }

  return (
    <Button
      type="button"
      variant="outline"
      disabled={disabled || isPending}
      onClick={handleGoogleSignIn}
      aria-busy={isPending}
      className="
        h-12 w-full rounded-xl
        border-white/30 bg-white/10
        font-medium text-white
        backdrop-blur-md
        hover:bg-white/20 hover:text-white
        dark:border-white/30
        dark:bg-white/10
      "
    >
      {isPending ? (
        <LoaderCircle
          className="size-5 motion-safe:animate-spin"
          aria-hidden="true"
        />
      ) : (
        <GoogleLogo />
      )}

      {isPending
        ? "Connecting to Google..."
        : "Continue with Google"}
    </Button>
  );
}
