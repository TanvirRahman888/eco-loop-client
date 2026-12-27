import type { Metadata } from "next";

import { BRAND } from "@/config/brand";

// =====================================
// Public Metadata Properties
// =====================================

interface PublicMetadataOptions {
  title: string;

  description: string;

  pathname: string;
}

// =====================================
// Public Page Metadata Factory
// =====================================

export function createPublicMetadata({
  title,
  description,
  pathname,
}: PublicMetadataOptions): Metadata {
  const socialTitle =
    `${title} | ${BRAND.name}`;

  const image =
    "/images/home/hero-background.webp";

  return {
    title,

    description,

    alternates: {
      canonical: pathname,
    },

    openGraph: {
      type: "website",

      siteName: BRAND.name,

      locale: "en_BD",

      title: socialTitle,

      description,

      url: pathname,

      images: [
        {
          url: image,

          alt: BRAND.tagline,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",

      title: socialTitle,

      description,

      images: [image],
    },
  };
}