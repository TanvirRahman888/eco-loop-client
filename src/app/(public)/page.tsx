import {
  createPublicMetadata,
} from "@/lib/public-metadata";

import { HeroSection } from "@/components/home/hero-section";

import { WasteCategoriesSection } from "@/components/home/waste-categories-section";

import { HowItWorksSection } from "@/components/home/how-it-works-section";

import { WhyChooseUsSection } from "@/components/home/why-choose-us-section";

import { ServiceAreasSection } from "@/components/home/service-areas-section";

import { SustainabilitySection } from "@/components/home/sustainability-section";

import { FAQSection } from "@/components/home/faq-section";

import { FinalCTASection } from "@/components/home/final-cta-section";

// =====================================
// Homepage Metadata
// =====================================

export const metadata = createPublicMetadata({
  title: "Smart Waste Collection & Recycling",

  description:
    "Schedule responsible waste collection, explore recyclable waste categories, discover available service areas, and contribute to a cleaner tomorrow with EcoLoop.",

  pathname: "/",
});

// =====================================
// EcoLoop Homepage
// =====================================

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <WasteCategoriesSection />

      <HowItWorksSection />

      <WhyChooseUsSection />

      <ServiceAreasSection />

      <SustainabilitySection />

      <FAQSection />

      <FinalCTASection />
    </>
  );
}
