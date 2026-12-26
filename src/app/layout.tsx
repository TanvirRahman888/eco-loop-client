
import type { Metadata } from "next";

import { Geist, Geist_Mono } from "next/font/google";

import "./globals.css";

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
  title: {
    default: "EcoLoop | Smart Waste Collection & Recycling",
    template: "%s | EcoLoop",
  },

  description:
    "EcoLoop connects customers, waste collection operators, and recycling services through a smarter and more sustainable waste management platform.",

  applicationName: "EcoLoop",

  keywords: [
    "EcoLoop",
    "waste management",
    "waste collection",
    "recycling",
    "sustainability",
    "environment",
    "waste pickup",
    "Bangladesh",
  ],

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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        {children}
      </body>
    </html>
  );
}
