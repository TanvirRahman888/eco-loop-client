import Link from "next/link";

import {
  ClipboardPlus,
  ClipboardList,
  Wallet,
  Bell,
  ArrowUpRight,
} from "lucide-react";

import { ROUTES } from "@/config/routes";

// =====================================
// Customer Quick Actions
// =====================================

const QUICK_ACTIONS = [
  {
    title: "Request Collection",

    description:
      "Schedule a new waste collection.",

    href: ROUTES.customer.createRequest,

    icon: ClipboardPlus,
  },
  {
    title: "My Requests",

    description:
      "View and track your collections.",

    href: ROUTES.customer.requests,

    icon: ClipboardList,
  },
  {
    title: "My Payments",

    description:
      "Review collection fees and payments.",

    href: ROUTES.customer.payments,

    icon: Wallet,
  },
  {
    title: "Notifications",

    description:
      "Stay informed about request updates.",

    href: ROUTES.customer.notifications,

    icon: Bell,
  },
] as const;

// =====================================
// Quick Actions Section
// =====================================

export function CustomerQuickActions() {
  return (
    <section
      aria-labelledby="quick-actions-heading"
      className="space-y-4"
    >
      <div className="space-y-1">
        <h2
          id="quick-actions-heading"
          className="text-xl font-bold tracking-tight"
        >
          Quick actions
        </h2>

        <p className="text-sm text-muted-foreground">
          Access your most important
          collection services.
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