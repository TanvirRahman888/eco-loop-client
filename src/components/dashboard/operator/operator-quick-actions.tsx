
import Link from "next/link";

import {
  ClipboardList,
  Recycle,
  Bell,
  UserRound,
  ArrowUpRight,
} from "lucide-react";

import { ROUTES } from "@/config/routes";

// =====================================
// Operator Quick Actions
// =====================================

const QUICK_ACTIONS = [
  {
    title: "Assigned Requests",

    description:
      "Manage your assigned waste collections.",

    href: ROUTES.operator.requests,

    icon: ClipboardList,
  },
  {
    title: "Recycling Centers",

    description:
      "Explore available recycling facilities.",

    href: ROUTES.operator.recyclingCenters,

    icon: Recycle,
  },
  {
    title: "Notifications",

    description:
      "Stay informed about assignment updates.",

    href: ROUTES.operator.notifications,

    icon: Bell,
  },
  {
    title: "My Profile",

    description:
      "Manage your account and personal information.",

    href: ROUTES.operator.profile,

    icon: UserRound,
  },
] as const;

// =====================================
// Operator Quick Actions Section
// =====================================

export function OperatorQuickActions() {
  return (
    <section
      aria-labelledby="operator-quick-actions-heading"
      className="space-y-4"
    >
      <div className="space-y-1">
        <h2
          id="operator-quick-actions-heading"
          className="text-xl font-bold tracking-tight"
        >
          Quick actions
        </h2>

        <p className="text-sm text-muted-foreground">
          Access your operational workspace
          and account features.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        {QUICK_ACTIONS.map(
          ({
            title,
            description,
            href,
            icon: Icon,
          }) => (
            <Link
              key={href}
              href={href}
              className="
                group flex min-w-0
                flex-col gap-4 rounded-2xl
                border bg-card p-5
                shadow-sm transition-all
                duration-300
                hover:border-primary/40
                hover:shadow-md
                motion-safe:hover:-translate-y-1
                focus-visible:outline-2
                focus-visible:outline-ring
              "
            >
              <div className="flex items-start justify-between gap-3">
                <div
                  className="
                    flex size-12 shrink-0
                    items-center justify-center
                    rounded-xl bg-primary/10
                    text-primary
                    transition-colors
                    group-hover:bg-primary
                    group-hover:text-primary-foreground
                  "
                >
                  <Icon
                    className="size-6"
                    aria-hidden="true"
                  />
                </div>

                <ArrowUpRight
                  className="
                    size-4 text-muted-foreground
                    transition-colors
                    group-hover:text-primary
                  "
                  aria-hidden="true"
                />
              </div>

              <div className="space-y-1.5">
                <h3 className="font-semibold">
                  {title}
                </h3>

                <p className="text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            </Link>
          )
        )}
      </div>
    </section>
  );
}
