
"use client";

import Link from "next/link";

import { usePathname } from "next/navigation";

import { Leaf } from "lucide-react";

import {
  ThemeSwitcher,
} from "@/components/shared/theme-switcher";

import {
  PublicMobileNav,
} from "@/components/public/public-mobile-nav";

import {
  PublicAuthActions,
} from "@/components/public/public-auth-actions";

import {
  PUBLIC_NAVIGATION,
  isPublicNavigationActive,
} from "@/config/public-navigation";

import { BRAND } from "@/config/brand";

import { ROUTES } from "@/config/routes";

import { cn } from "@/lib/utils";

// =====================================
// Public Navbar
// =====================================

export function PublicNavbar() {
  const pathname = usePathname();

  return (
    <header
      className="
        sticky top-0 z-40 w-full
        border-b border-border/70
        bg-background/90
        backdrop-blur-xl
      "
    >
      <div
        className="
          mx-auto flex h-18 w-full
          max-w-360 items-center
          justify-between gap-4
          px-4 sm:px-6 lg:px-8
        "
      >
        {/* Website Brand */}

        <Link
          href={ROUTES.public.home}
          aria-label="EcoLoop homepage"
          className="
            flex shrink-0 items-center
            gap-2.5 rounded-lg
            focus-visible:outline-2
            focus-visible:outline-ring
          "
        >
          <span
            className="
              flex size-10 items-center
              justify-center rounded-xl
              bg-primary text-primary-foreground
              shadow-sm
            "
          >
            <Leaf
              className="size-5"
              aria-hidden="true"
            />
          </span>

          <div>
            <span className="text-xl font-bold tracking-tight">
              {BRAND.name}
            </span>

            <span
              className="
                hidden text-[10px] font-medium
                text-muted-foreground sm:block
              "
            >
              Smart Waste Management
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}

        <nav
          aria-label="Main website navigation"
          className="
            hidden items-center
            gap-1 xl:flex
          "
        >
          {PUBLIC_NAVIGATION.map((item) => {
            const active =
              isPublicNavigationActive(
                pathname,
                item
              );

            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={
                  active
                    ? "page"
                    : undefined
                }
                className={cn(
                  "whitespace-nowrap rounded-lg",
                  "px-3 py-2 text-sm font-medium",
                  "transition-colors",
                  "focus-visible:outline-2",
                  "focus-visible:outline-ring",

                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {item.title}
              </Link>
            );
          })}
        </nav>

        {/* Header Actions */}

        <div className="flex shrink-0 items-center gap-2">
          <ThemeSwitcher />

          <div
            className="
              mx-1 hidden h-7 w-px
              bg-border xl:block
            "
            aria-hidden="true"
          />

          <div className="hidden xl:block">
            <PublicAuthActions />
          </div>

          <PublicMobileNav />
        </div>
      </div>
    </header>
  );
}
