
import type { Metadata } from "next";

import { Geist, Geist_Mono } from "next/font/google";

import { BRAND } from "@/config/brand";

import {
  AppProviders,
} from "@/providers/app-providers";

import {
  SkipLink,
} from "@/components/layout/skip-link";

import "./globals.css";

import { ENV } from "@/config/env";

// =====================================
// Application Fonts
// =====================================

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

// =====================================
// Application Metadata
// =====================================

export const metadata: Metadata = {
  metadataBase: new URL(ENV.appUrl),

  title: {
    default: `${BRAND.name} | ${BRAND.title}`,

    template: `%s | ${BRAND.name}`,
  },

  description: BRAND.description,

  applicationName: BRAND.name,

  keywords: [
    BRAND.name,
    "waste management",
    "waste collection",
    "recycling",
    "sustainability",
    "environment",
    "waste pickup",
    "Bangladesh",
  ],

  openGraph: {
    type: "website",

    siteName: BRAND.name,

    locale: "en_BD",

    title: `${BRAND.name} | ${BRAND.title}`,

    description: BRAND.description,

    images: [
      {
        url: "/images/home/hero-background.webp",

        alt: `${BRAND.name} — ${BRAND.tagline}`,
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title: `${BRAND.name} | ${BRAND.title}`,

    description: BRAND.description,

    images: [
      "/images/home/hero-background.webp",
    ],
  },

  robots: {
    index: true,

    follow: true,
  },
};

// =====================================
// Root Application Layout
// =====================================

export default function RootLayout({
  children,
}: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background font-sans text-foreground">
        <AppProviders>
          <SkipLink />

          {children}
        </AppProviders>
      </body>
    </html>
  );
}
