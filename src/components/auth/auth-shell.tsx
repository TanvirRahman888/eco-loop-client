
import type { ReactNode } from "react";

import Link from "next/link";

import { Leaf } from "lucide-react";

import { BRAND } from "@/config/brand";

import { ROUTES } from "@/config/routes";

// =====================================
// Authentication Shell Properties
// =====================================

interface AuthShellProps {
  children: ReactNode;
}

// =====================================
// Authentication Shell
// =====================================

export function AuthShell({
  children,
}: AuthShellProps) {
  return (
    <div
      className="
        relative isolate flex min-h-svh flex-col
        overflow-hidden bg-emerald-950 text-white
      "
    >
      {/* Background Image */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-20
          bg-[url('/images/auth/auth-background.webp')]
          bg-cover bg-center bg-no-repeat
        "
      />

      {/* Background Overlay */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0 -z-10
          bg-linear-to-br
          from-black/40 via-emerald-950/25 to-black/65
        "
      />

      {/* Authentication Header */}

      <header
        className="
          border-b border-white/15
          bg-white/5 backdrop-blur-xl
        "
      >
        <div
          className="
            mx-auto flex min-h-18 max-w-7xl
            items-center justify-between
            gap-4 px-5 sm:px-8
          "
        >
          <Link
            href={ROUTES.public.home}
            className="inline-flex items-center gap-2.5"
            aria-label="EcoLoop home"
          >
            <span
              className="
                flex size-10 items-center justify-center
                rounded-xl border border-white/25
                bg-white/15
              "
            >
              <Leaf className="size-5 text-emerald-200" />
            </span>

            <span className="text-xl font-bold tracking-tight">
              {BRAND.name}
            </span>
          </Link>

          <nav
            aria-label="Authentication navigation"
            className="flex items-center gap-5 sm:gap-8"
          >
            <Link
              href={ROUTES.public.home}
              className="
                text-sm font-medium text-white/80
                transition-colors hover:text-white
              "
            >
              Home
            </Link>
          </nav>
        </div>
      </header>

      {/* Authentication Content */}

      <main
        id="main-content"
        className="
          flex flex-1 items-center justify-center
          px-4 py-10 sm:px-6 sm:py-14
        "
      >
        <div className="w-full max-w-md">
          {children}
        </div>
      </main>

      {/* Authentication Footer */}

      <footer
        className="
          border-t border-white/15
          bg-black/15 backdrop-blur-xl
        "
      >
        <div
          className="
            mx-auto max-w-7xl px-5 py-5
            text-center
          "
        >
          <p className="text-sm font-medium text-white/90">
            {BRAND.tagline}
          </p>

          <p className="mt-1 text-xs text-white/70">
            &copy; {BRAND.name}. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
