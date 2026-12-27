import type { MetadataRoute } from "next";

import { ENV } from "@/config/env";

// =====================================
// Robots Configuration
// =====================================

export default function robots():
  MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",

      allow: "/",
    },

    sitemap: new URL(
      "/sitemap.xml",
      ENV.appUrl
    ).href,
  };
}