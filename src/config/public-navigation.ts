
import { ROUTES } from "@/config/routes";

// =====================================
// Public Navigation Contract
// =====================================

export interface PublicNavigationItem {
  title: string;

  href: string;

  exact?: boolean;
}

// =====================================
// Main Website Navigation
// =====================================

export const PUBLIC_NAVIGATION:
  readonly PublicNavigationItem[] = [
    {
      title: "Home",
      href: ROUTES.public.home,
      exact: true,
    },
    {
      title: "About",
      href: ROUTES.public.about,
    },
    {
      title: "Services",
      href: ROUTES.public.services,
    },
    {
      title: "Waste Categories",
      href: ROUTES.public.wasteCategories,
    },
    {
      title: "Service Areas",
      href: ROUTES.public.serviceAreas,
    },
    {
      title: "Contact",
      href: ROUTES.public.contact,
    },
  ];

// =====================================
// Public Navigation Active State
// =====================================

export function isPublicNavigationActive(
  pathname: string,

  item: PublicNavigationItem,
): boolean {
  if (item.exact) {
    return pathname === item.href;
  }

  return (
    pathname === item.href ||
    pathname.startsWith(`${item.href}/`)
  );
}
