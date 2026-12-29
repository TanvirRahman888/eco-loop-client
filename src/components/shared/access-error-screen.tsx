
"use client";

import type { ReactNode } from "react";

import Link from "next/link";

import {
  Leaf,
  House,
  LockKeyhole,
  ShieldAlert,
  CircleAlert,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { BRAND } from "@/config/brand";

import { ROUTES } from "@/config/routes";

import { cn } from "@/lib/utils";

// =====================================
// Error Screen Configuration
// =====================================

const ERROR_VARIANTS = {
  unauthorized: {
    code: "401",

    icon: LockKeyhole,

    title: "Authentication required",

    description:
      "Please sign in to your EcoLoop account to access this page.",

    color: "text-amber-600 dark:text-amber-400",

    background: "bg-amber-500/10",
  },

  forbidden: {
    code: "403",

    icon: ShieldAlert,

    title: "Access denied",

    description:
      "Your account does not have permission to access this page.",

    color: "text-destructive",

    background: "bg-destructive/10",
  },

  session: {
    code: null,

    icon: CircleAlert,

    title: "Unable to verify your session",

    description:
      "We could not verify your account session. Please check your connection and try again.",

    color: "text-destructive",

    background: "bg-destructive/10",
  },
} as const;

// =====================================
// Component Properties
// =====================================

interface AccessErrorScreenProps {
  variant: keyof typeof ERROR_VARIANTS;

  description?: string;

  action?: ReactNode;
}

// =====================================
// Shared Access Error Screen
// =====================================

export function AccessErrorScreen({
  variant,
  description,
  action,
}: AccessErrorScreenProps) {
  const config = ERROR_VARIANTS[variant];

  const Icon = config.icon;

  return (
    <main
      id="main-content"
      className="
        flex min-h-svh items-center
        justify-center bg-background
        px-4 py-12 sm:px-6
      "
    >
      <section
        aria-labelledby="access-error-heading"
        className="
          relative w-full max-w-xl
          overflow-hidden rounded-3xl
          border bg-card p-6
          text-center shadow-sm
          sm:p-10 lg:p-12
        "
      >
        {/* Decorative Background */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-24 -top-24 size-72
            rounded-full bg-primary/5
            blur-3xl
          "
        />

        <div className="relative space-y-8">
          {/* EcoLoop Brand */}

          <Link
            href={ROUTES.public.home}
            className="inline-flex items-center gap-2"
          >
            <span
              className="
                flex size-10 items-center
                justify-center rounded-xl
                bg-primary text-primary-foreground
              "
            >
              <Leaf
                className="size-5"
                aria-hidden="true"
              />
            </span>

            <span className="text-xl font-bold tracking-tight">
              {BRAND.name}
            </span>
          </Link>

          {/* Error Illustration */}

          <div className="flex flex-col items-center gap-5">
            <div
              aria-hidden="true"
              className={cn(
                "flex size-20 items-center",
                "justify-center rounded-3xl",
                config.background,
                config.color,
              )}
            >
              <Icon className="size-10" />
            </div>

            {config.code && (
              <p
                aria-hidden="true"
                className={cn(
                  "text-7xl font-bold tracking-tighter",
                  "sm:text-8xl",
                  config.color,
                )}
              >
                {config.code}
              </p>
            )}
          </div>

          {/* Error Information */}

          <div className="space-y-3">
            <h1
              id="access-error-heading"
              className="
                text-2xl font-bold
                tracking-tight sm:text-3xl
              "
            >
              {config.title}
            </h1>

            <p
              className="
                mx-auto max-w-md
                text-sm leading-relaxed
                text-muted-foreground
                sm:text-base
              "
            >
              {description ?? config.description}
            </p>
          </div>

          {/* Navigation Actions */}

          <div
            className="
              flex flex-col justify-center
              gap-3 sm:flex-row sm:flex-wrap
            "
          >
            {action}

            <Button
              asChild
              variant="outline"
              className="min-h-11 rounded-xl"
            >
              <Link href={ROUTES.public.home}>
                <House
                  className="size-4"
                  aria-hidden="true"
                />

                Back to Home
              </Link>
            </Button>
          </div>

          {/* Support Link */}

          <div className="border-t pt-6">
            <p className="text-xs text-muted-foreground">
              Need assistance?{" "}

              <Link
                href={ROUTES.public.contact}
                className="
                  font-medium text-primary
                  underline-offset-4 hover:underline
                "
              >
                Contact EcoLoop support.
              </Link>
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
