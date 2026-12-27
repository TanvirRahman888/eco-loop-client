
"use client";

import Link from "next/link";

import {
  ArrowRight,
  ClipboardPlus,
  LoaderCircle,
  LayoutDashboard,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { useAuth } from "@/hooks/use-auth";

import {
  ROUTES,
  getDashboardRoute,
} from "@/config/routes";

import { cn } from "@/lib/utils";

// =====================================
// Collection CTA Properties
// =====================================

interface CollectionCTAProps {
  className?: string;
}

// =====================================
// Authentication-Aware Collection CTA
// =====================================

export function CollectionCTA({
  className,
}: CollectionCTAProps) {
  const {
    user,
    isAuthenticated,
    isLoading,
    status,
  } = useAuth();

  const buttonClassName = cn(
    "h-12 rounded-xl px-6",
    "bg-emerald-600 font-semibold",
    "text-white hover:bg-emerald-700",
    className
  );

  // ===================================
  // Authentication Loading
  // ===================================

  if (isLoading) {
    return (
      <Button
        disabled
        aria-busy="true"
        className={buttonClassName}
      >
        <LoaderCircle
          className="size-4 motion-safe:animate-spin"
          aria-hidden="true"
        />

        Checking session...
      </Button>
    );
  }

  // ===================================
  // Authenticated Customer
  // ===================================

  if (
    isAuthenticated &&
    user?.role === "customer"
  ) {
    return (
      <Button
        asChild
        className={buttonClassName}
      >
        <Link
          href={
            ROUTES.customer.createRequest
          }
        >
          <ClipboardPlus
            className="size-4"
            aria-hidden="true"
          />

          Request Collection

          <ArrowRight
            className="size-4"
            aria-hidden="true"
          />
        </Link>
      </Button>
    );
  }

  // ===================================
  // Operator or Administrator
  // ===================================

  if (isAuthenticated && user) {
    return (
      <Button
        asChild
        className={buttonClassName}
      >
        <Link
          href={getDashboardRoute(
            user.role
          )}
        >
          <LayoutDashboard
            className="size-4"
            aria-hidden="true"
          />

          Open Dashboard

          <ArrowRight
            className="size-4"
            aria-hidden="true"
          />
        </Link>
      </Button>
    );
  }

  // ===================================
  // Guest or Session Error
  // ===================================

  const loginHref =
    `${ROUTES.auth.login}?redirect=${
      encodeURIComponent(
        ROUTES.customer.createRequest
      )
    }`;

  return (
    <Button
      asChild
      className={buttonClassName}
    >
      <Link href={loginHref}>
        <ClipboardPlus
          className="size-4"
          aria-hidden="true"
        />

        {status === "error"
          ? "Access Your Account"
          : "Request Collection"}

        <ArrowRight
          className="size-4"
          aria-hidden="true"
        />
      </Link>
    </Button>
  );
}
