import {
  PublicPageHeader,
} from "@/components/public/public-page-header";

import {
  WasteCategoryBrowser,
} from "@/components/public/waste-category-browser";

import {
  FinalCTASection,
} from "@/components/home/final-cta-section";
import { createPublicMetadata } from "@/lib/public-metadata";

// =====================================
// Page Metadata
// =====================================

export const metadata = createPublicMetadata({
  title: "Waste Categories",

  description:
    "Explore available waste collection categories, recyclable materials, common examples and collection rates with EcoLoop.",

  pathname: "/waste-categories",
});

// =====================================
// Waste Categories Page
// =====================================

export default function WasteCategoriesPage() {
  return (
    <>
      <PublicPageHeader
        title="Waste Categories"
        eyebrow="Responsible Recycling"
        description="Discover the materials EcoLoop collects, explore common waste examples, and understand the collection rates before requesting your pickup."
      />

      <WasteCategoryBrowser />

      <FinalCTASection />
    </>
  );
}