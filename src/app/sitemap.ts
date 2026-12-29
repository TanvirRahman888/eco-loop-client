
import type { MetadataRoute } from "next";

import { ENV } from "@/config/env";

import { ROUTES } from "@/config/routes";

// =====================================
// Public Sitemap Routes
// =====================================

const PUBLIC_PAGES = [
  ROUTES.public.home,

  ROUTES.public.about,

  ROUTES.public.services,

  ROUTES.public.wasteCategories,

  ROUTES.public.serviceAreas,

  ROUTES.public.contact,
] as const;

// =====================================
// Application Sitemap
// =====================================

export default function sitemap():
  MetadataRoute.Sitemap {
  return PUBLIC_PAGES.map((pathname) => ({
    url: new URL(
      pathname,
      ENV.appUrl,
    ).href,
  }));
}
