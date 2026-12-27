
import Link from "next/link";

import {
  ClipboardList,
  Users,
  Truck,
  Layers,
  MapPin,
  Building2,
  Wallet,
  Bell,
  UserRound,
  ArrowUpRight,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

import { ROUTES } from "@/config/routes";

// =====================================
// Administrator Quick Action
// =====================================

interface AdminQuickAction {
  title: string;

  description: string;

  href: string;

  icon: LucideIcon;
}

// =====================================
// Administrator Quick Actions
// =====================================

const ADMIN_QUICK_ACTIONS: readonly AdminQuickAction[] =
  [
    {
      title: "Collection Requests",

      description:
        "Review requests and coordinate collection operations.",

      href: ROUTES.admin.requests,

      icon: ClipboardList,
    },

    {
      title: "User Management",

      description:
        "Manage customer accounts and account statuses.",

      href: ROUTES.admin.users,

      icon: Users,
    },

    {
      title: "Operators",

      description:
        "Manage collection operators and their accounts.",

      href: ROUTES.admin.operators,

      icon: Truck,
    },

    {
      title: "Waste Categories",

      description:
        "Configure supported waste types and collection fees.",

      href: ROUTES.admin.wasteCategories,

      icon: Layers,
    },

    {
      title: "Service Areas",

      description:
        "Maintain supported waste collection locations.",

      href: ROUTES.admin.serviceAreas,

      icon: MapPin,
    },

    {
      title: "Recycling Centers",

      description:
        "Manage recycling facilities and their availability.",

      href: ROUTES.admin.recyclingCenters,

      icon: Building2,
    },

    {
      title: "Payments",

      description:
        "Monitor payments and transaction records.",

      href: ROUTES.admin.payments,

      icon: Wallet,
    },

    {
      title: "Notifications",

      description:
        "Review platform notifications and updates.",

      href: ROUTES.admin.notifications,

      icon: Bell,
    },

    {
      title: "My Profile",

      description:
        "Manage your administrator account information.",

      href: ROUTES.admin.profile,

      icon: UserRound,
    },
  ];

// =====================================
// Administrator Quick Actions Component
// =====================================

export function AdminQuickActions() {
  return (
    <section
      aria-labelledby="admin-quick-actions-heading"
      className="space-y-4"
    >
      <div className="space-y-1">
        <h2
          id="admin-quick-actions-heading"
          className="text-xl font-bold tracking-tight"
        >
          Quick actions
        </h2>

        <p className="text-sm text-muted-foreground">
          Access administrative tools and manage
          platform operations.
        </p>
      </div>

      <div
        className="
          grid gap-4 sm:grid-cols-2
          xl:grid-cols-3
        "
      >
        {ADMIN_QUICK_ACTIONS.map((action) => {
          const Icon = action.icon;

          return (
            <Link
              key={action.href}
              href={action.href}
              className="
                group relative flex min-w-0
                flex-col gap-4 rounded-2xl
                border bg-card p-5
                transition-colors duration-200
                hover:border-emerald-500/40
                hover:bg-emerald-500/5
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-ring
                focus-visible:ring-offset-2
                motion-reduce:transition-none
              "
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className="
                    flex size-12 shrink-0
                    items-center justify-center
                    rounded-xl
                    bg-emerald-500/10
                    text-emerald-700
                    dark:text-emerald-400
                  "
                >
                  <Icon
                    className="size-6"
                    aria-hidden="true"
                  />
                </div>

                <ArrowUpRight
                  className="
                    size-4 shrink-0
                    text-muted-foreground
                    transition-colors
                    group-hover:text-emerald-600
                    dark:group-hover:text-emerald-400
                  "
                  aria-hidden="true"
                />
              </div>

              <div className="space-y-2">
                <h3
                  className="
                    wrap-break-word font-semibold
                    tracking-tight
                  "
                >
                  {action.title}
                </h3>

                <p
                  className="
                    text-sm leading-relaxed
                    text-muted-foreground
                  "
                >
                  {action.description}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
