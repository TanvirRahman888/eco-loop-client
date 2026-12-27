
"use client";

import {
  useEffect,
  type ReactNode,
} from "react";

import { useRouter } from "next/navigation";

import { LoaderCircle } from "lucide-react";

import { useAuth } from "@/hooks/use-auth";

import {
  getSafeRedirect,
} from "@/config/routes";

// =====================================
// Guest Guard Properties
// =====================================

interface GuestGuardProps {
  children: ReactNode;
}

// =====================================
// Guest Route Guard
// =====================================

export function GuestGuard({
  children,
}: GuestGuardProps) {
  const router = useRouter();

  const {
    user,
    status,
    isAuthenticated,
  } = useAuth();

  useEffect(() => {
    if (
      isAuthenticated &&
      user
    ) {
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
    }
  }, [
    isAuthenticated,
    user,
    router,
  ]);

  if (
    status === "loading" ||
    status === "authenticated"
  ) {
    return (
      <div
        className="flex min-h-72 flex-col items-center justify-center gap-3"
        aria-busy="true"
      >
        <LoaderCircle
          className="size-8 motion-safe:animate-spin"
          aria-hidden="true"
        />

        <p role="status" className="text-sm">
          Checking your session...
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
