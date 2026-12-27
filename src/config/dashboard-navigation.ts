
import {
  LayoutDashboard,
  ClipboardList,
  ClipboardPlus,
  Wallet,
  Bell,
  UserRound,
  Users,
  Truck,
  MapPin,
  Recycle,
  Trash2,
  type LucideIcon,
} from "lucide-react";

import { ROUTES } from "@/config/routes";

import type { UserRole } from "@/types/status";

// =====================================
// Dashboard Navigation Contracts
// =====================================

export interface DashboardNavigationItem {
  title: string;

  href: string;

  icon: LucideIcon;

  exact?: boolean;
}

export interface DashboardNavigationGroup {
  title: string;

  items: readonly DashboardNavigationItem[];
}

// =====================================
// Customer Navigation
// =====================================

const CUSTOMER_NAVIGATION: readonly DashboardNavigationGroup[] = [
  {
    title: "Workspace",

    items: [
      {
        title: "Overview",
        href: ROUTES.customer.dashboard,
        icon: LayoutDashboard,
        exact: true,
      },
      {
        title: "My Requests",
        href: ROUTES.customer.requests,
        icon: ClipboardList,
      },
      {
        title: "New Request",
        href: ROUTES.customer.createRequest,
        icon: ClipboardPlus,
      },
      {
        title: "Payments",
        href: ROUTES.customer.payments,
        icon: Wallet,
      },
    ],
  },
  {
    title: "Account",

    items: [
      {
        title: "Notifications",
        href: ROUTES.customer.notifications,
        icon: Bell,
      },
      {
        title: "My Profile",
        href: ROUTES.customer.profile,
        icon: UserRound,
      },
    ],
  },
];

// =====================================
// Operator Navigation
// =====================================

const OPERATOR_NAVIGATION: readonly DashboardNavigationGroup[] = [
  {
    title: "Workspace",

    items: [
      {
        title: "Overview",
        href: ROUTES.operator.dashboard,
        icon: LayoutDashboard,
        exact: true,
      },
      {
        title: "Assigned Requests",
        href: ROUTES.operator.requests,
        icon: ClipboardList,
      },
      {
        title: "Recycling Centers",
        href: ROUTES.operator.recyclingCenters,
        icon: Recycle,
      },
    ],
  },
  {
    title: "Account",

    items: [
      {
        title: "Notifications",
        href: ROUTES.operator.notifications,
        icon: Bell,
      },
      {
        title: "My Profile",
        href: ROUTES.operator.profile,
        icon: UserRound,
      },
    ],
  },
];

// =====================================
// Administrator Navigation
// =====================================

const ADMIN_NAVIGATION: readonly DashboardNavigationGroup[] = [
  {
    title: "Workspace",

    items: [
      {
        title: "Overview",
        href: ROUTES.admin.dashboard,
        icon: LayoutDashboard,
        exact: true,
      },
      {
        title: "Collection Requests",
        href: ROUTES.admin.requests,
        icon: ClipboardList,
      },
      {
        title: "Payments",
        href: ROUTES.admin.payments,
        icon: Wallet,
      },
    ],
  },
  {
    title: "Management",

    items: [
      {
        title: "Users",
        href: ROUTES.admin.users,
        icon: Users,
      },
      {
        title: "Operators",
        href: ROUTES.admin.operators,
        icon: Truck,
      },
      {
        title: "Waste Categories",
        href: ROUTES.admin.wasteCategories,
        icon: Trash2,
      },
      {
        title: "Service Areas",
        href: ROUTES.admin.serviceAreas,
        icon: MapPin,
      },
      {
        title: "Recycling Centers",
        href: ROUTES.admin.recyclingCenters,
        icon: Recycle,
      },
    ],
  },
  {
    title: "Account",

    items: [
      {
        title: "Notifications",
        href: ROUTES.admin.notifications,
        icon: Bell,
      },
      {
        title: "My Profile",
        href: ROUTES.admin.profile,
        icon: UserRound,
      },
    ],
  },
];

// =====================================
// Navigation Registry
// =====================================

export const DASHBOARD_NAVIGATION: Readonly<
  Record<
    UserRole,
    readonly DashboardNavigationGroup[]
  >
> = Object.freeze({
  customer: CUSTOMER_NAVIGATION,

  operator: OPERATOR_NAVIGATION,

  admin: ADMIN_NAVIGATION,
});

// =====================================
// Dashboard Role Labels
// =====================================

export const DASHBOARD_ROLE_LABELS: Readonly<
  Record<UserRole, string>
> = Object.freeze({
  customer: "Customer",

  operator: "Operator",

  admin: "Administrator",
});

// =====================================
// Resolve Role Navigation
// =====================================

export function getDashboardNavigation(
  role: UserRole
) {
  return DASHBOARD_NAVIGATION[role];
}

// =====================================
// Navigation Active State
// =====================================

export function isDashboardNavigationActive(
  pathname: string,
  item: DashboardNavigationItem
): boolean {
  if (item.exact) {
    return pathname === item.href;
  }

  return (
    pathname === item.href ||
    pathname.startsWith(`${item.href}/`)
  );
}

// =====================================
// Resolve Active Navigation Item
// =====================================

export function getActiveDashboardNavigation(
  pathname: string,
  role: UserRole
): DashboardNavigationItem | null {
  const items = getDashboardNavigation(role)
    .flatMap((group) => group.items);

  return (
    items
      .filter((item) =>
        isDashboardNavigationActive(
          pathname,
          item
        )
      )
      .sort(
        (first, second) =>
          second.href.length - first.href.length
      )[0] ?? null
  );
}
