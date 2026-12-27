
"use client";

import { useState } from "react";

import Link from "next/link";

import { usePathname } from "next/navigation";

import {
  Leaf,
  Menu,
  ArrowRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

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
// Public Mobile Navigation
// =====================================

export function PublicMobileNav() {
  const pathname = usePathname();

  const [open, setOpen] =
    useState(false);

  function closeNavigation() {
    setOpen(false);
  }

  return (
    <Sheet
      open={open}
      onOpenChange={setOpen}
    >
      <SheetTrigger asChild>
        <Button
          type="button"
          variant="outline"
          size="icon"
          className="rounded-xl xl:hidden"
          aria-label="Open website navigation"
        >
          <Menu
            className="size-5"
            aria-hidden="true"
          />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="right"
        className="
          flex w-[min(90vw,360px)]
          flex-col gap-0 p-0
        "
      >
        {/* Drawer Header */}

        <SheetHeader className="border-b p-6">
          <SheetTitle className="flex items-center gap-3">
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

            {BRAND.name}
          </SheetTitle>

          <SheetDescription>
            Explore a cleaner, greener future.
          </SheetDescription>
        </SheetHeader>

        {/* Navigation Links */}

        <nav
          aria-label="Mobile website navigation"
          className="
            min-h-0 flex-1 space-y-2
            overflow-y-auto p-4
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
                onClick={closeNavigation}
                aria-current={
                  active
                    ? "page"
                    : undefined
                }
                className={cn(
                  "flex items-center justify-between",
                  "rounded-xl px-4 py-3",
                  "text-sm font-medium",
                  "transition-colors",
                  "focus-visible:outline-2",
                  "focus-visible:outline-ring",

                  active
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                )}
              >
                {item.title}

                <ArrowRight
                  className="size-4"
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </nav>

        {/* Authentication Actions */}

        <div className="space-y-4 border-t p-5">
          <PublicAuthActions
            mobile
            onNavigate={closeNavigation}
          />

          <Link
            href={ROUTES.public.home}
            onClick={closeNavigation}
            className="
              block text-center text-xs
              text-muted-foreground
              hover:text-primary
            "
          >
            {BRAND.tagline}
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
