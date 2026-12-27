import {
  PublicPageHeader,
} from "@/components/public/public-page-header";

import {
  ServiceAreaBrowser,
} from "@/components/public/service-area-browser";

import {
  FinalCTASection,
} from "@/components/home/final-cta-section";
import { createPublicMetadata } from "@/lib/public-metadata";

// =====================================
// Page Metadata
// =====================================

export const metadata = createPublicMetadata({
  title: "Service Areas",

  description:
    "Explore active EcoLoop waste collection service areas and discover available collection locations in your city.",

  pathname: "/service-areas",
});

// =====================================
// Service Areas Page
// =====================================

export default function ServiceAreasPage() {
  return (
    <>
      <PublicPageHeader
        title="Service Areas"
        eyebrow="Collection Coverage"
        description="Discover where EcoLoop provides waste collection services. Search available locations and check collection coverage in your city."
      />

      <ServiceAreaBrowser />

      <FinalCTASection />
    </>
  );
}