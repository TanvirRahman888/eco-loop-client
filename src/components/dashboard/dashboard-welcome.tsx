
"use client";

import Link from "next/link";

import {
  Leaf,
  ArrowRight,
} from "lucide-react";

import { motion } from "motion/react";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

import { useAuth } from "@/hooks/use-auth";

import {
  DASHBOARD_ROLE_LABELS,
  getDashboardNavigation,
} from "@/config/dashboard-navigation";

import type { UserRole } from "@/types/status";

// =====================================
// Role-Specific Content
// =====================================

const WELCOME_CONTENT: Record<
  UserRole,
  {
    title: string;

    description: string;
  }
> = {
  customer: {
    title: "Make a greener impact",

    description:
      "Manage your waste collection requests, track pickups, and contribute to a cleaner environment.",
  },

  operator: {
    title: "Keep collections moving",

    description:
      "Manage assigned collection requests, coordinate pickups, and record recycling activities.",
  },

  admin: {
    title: "Manage a smarter waste ecosystem",

    description:
      "Oversee collection operations, manage users, and coordinate EcoLoop's waste management resources.",
  },
};

// =====================================
// Welcome Component Properties
// =====================================

interface DashboardWelcomeProps {
  role: UserRole;
}

// =====================================
// Dashboard Welcome
// =====================================

export function DashboardWelcome({
  role,
}: DashboardWelcomeProps) {
  const { user } = useAuth();

  if (!user || user.role !== role) {
    return null;
  }

  const content = WELCOME_CONTENT[role];

  const firstName =
    user.name.trim().split(/\s+/)[0] ||
    "there";

  const quickLinks =
    getDashboardNavigation(role)
      .flatMap((group) => group.items)
      .filter((item) =>
        !item.exact
      )
      .slice(0, 6);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: 0.3,
        ease: "easeOut",
      }}
      className="space-y-8"
    >
      {/* Page Heading */}

      <div className="space-y-2">
        <Badge
          variant="secondary"
          className="rounded-full"
        >
          {DASHBOARD_ROLE_LABELS[role]} dashboard
        </Badge>

        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Welcome, {firstName}!
        </h1>

        <p className="text-sm text-muted-foreground sm:text-base">
          Here is your EcoLoop workspace.
        </p>
      </div>

      {/* Welcome Banner */}

      <section
        className="
          relative isolate overflow-hidden
          rounded-2xl bg-emerald-950
          p-6 text-white sm:p-8 lg:p-10
        "
      >
        <div
          aria-hidden="true"
          className="
            absolute -right-20 -top-20 -z-10
            size-80 rounded-full
            bg-emerald-500/20 blur-3xl
          "
        />

        <Leaf
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -bottom-12 -right-8 -z-10
            size-64 rotate-12
            text-emerald-400/10
          "
        />

        <div className="max-w-2xl space-y-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-300">
            EcoLoop workspace
          </p>

          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {content.title}
          </h2>

          <p className="max-w-lg text-sm leading-relaxed text-emerald-100/85 sm:text-base">
            {content.description}
          </p>
        </div>
      </section>

      {/* Quick Navigation */}

      <section className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold tracking-tight">
            Quick navigation
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Explore your workspace features.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {quickLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-xl focus-visible:outline-2 focus-visible:outline-ring"
              >
                <Card
                  className="
                    h-full transition-colors
                    group-hover:border-primary/50
                    group-hover:bg-primary/5
                  "
                >
                  <CardContent className="flex items-center gap-4 p-5">
                    <div
                      className="
                        flex size-11 shrink-0
                        items-center justify-center
                        rounded-xl bg-primary/10
                        text-primary
                      "
                    >
                      <Icon
                        className="size-5"
                        aria-hidden="true"
                      />
                    </div>

                    <p className="flex-1 text-sm font-semibold">
                      {item.title}
                    </p>

                    <ArrowRight
                      className="
                        size-4 shrink-0
                        text-muted-foreground
                        transition-transform
                        motion-safe:group-hover:translate-x-1
                      "
                      aria-hidden="true"
                    />
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>
    </motion.div>
  );
}
