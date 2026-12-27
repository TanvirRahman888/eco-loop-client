import {
  createPublicMetadata,
} from "@/lib/public-metadata";

import {
  Leaf,
  Target,
  Eye,
  Users,
  Recycle,
  HeartHandshake,
} from "lucide-react";

import {
  PublicPageHeader,
} from "@/components/public/public-page-header";

import {
  HowItWorksSection,
} from "@/components/home/how-it-works-section";

import {
  WhyChooseUsSection,
} from "@/components/home/why-choose-us-section";

import {
  SustainabilitySection,
} from "@/components/home/sustainability-section";

import {
  FinalCTASection,
} from "@/components/home/final-cta-section";

// =====================================
// Page Metadata
// =====================================

export const metadata = createPublicMetadata({
  title: "About EcoLoop",

  description:
    "Learn about EcoLoop's mission, vision, responsible waste collection platform and commitment to cleaner communities.",

  pathname: "/about",
});

// =====================================
// Platform Values
// =====================================

const VALUES = [
  {
    icon: Leaf,

    title: "Environmental responsibility",

    description:
      "Encourage responsible waste separation, collection and recycling practices.",
  },

  {
    icon: Users,

    title: "Community participation",

    description:
      "Help households and communities participate in organized waste management.",
  },

  {
    icon: Recycle,

    title: "Circular thinking",

    description:
      "Support recycling and responsible material processing wherever possible.",
  },

  {
    icon: HeartHandshake,

    title: "Transparency",

    description:
      "Connect customers and operators through clear requests, collection updates and pricing information.",
  },
] as const;

// =====================================
// About Page
// =====================================

export default function AboutPage() {
  return (
    <>
      <PublicPageHeader
        title="About EcoLoop"
        eyebrow="Our Story"
        description="A smarter approach to waste collection and recycling, built around responsible actions, connected communities and a cleaner tomorrow."
      />

      {/* Platform Introduction */}

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-360 gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:items-center lg:px-8">

          <div className="space-y-5">

            <span className="inline-flex rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
              Who We Are
            </span>

            <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Connecting people with
              <span className="block text-primary">
                responsible waste solutions.
              </span>
            </h2>

            <p className="leading-relaxed text-muted-foreground">
              EcoLoop is a smart waste collection and
              recycling management platform that connects
              customers, collection operators and recycling
              services.
            </p>

            <p className="leading-relaxed text-muted-foreground">
              The platform brings together waste categories,
              collection scheduling, request tracking,
              payments and recycling records to support
              more organized waste management.
            </p>
          </div>

          {/* Mission And Vision */}

          <div className="grid gap-5">

            <article className="rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
              <Target
                className="mb-4 size-9 text-primary"
                aria-hidden="true"
              />

              <h3 className="text-xl font-bold">
                Our Mission
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Make responsible waste collection easier,
                more transparent and accessible through
                organized digital services.
              </p>
            </article>

            <article className="rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
              <Eye
                className="mb-4 size-9 text-primary"
                aria-hidden="true"
              />

              <h3 className="text-xl font-bold">
                Our Vision
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Contribute to cleaner communities where
                responsible waste management and recycling
                become part of everyday life.
              </p>
            </article>

          </div>
        </div>
      </section>

      {/* Platform Values */}

      <section
        aria-labelledby="values-heading"
        className="bg-muted/30 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-360 space-y-10 px-4 sm:px-6 lg:px-8">

          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <span className="inline-flex rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
              What We Believe
            </span>

            <h2
              id="values-heading"
              className="text-3xl font-bold tracking-tight sm:text-4xl"
            >
              Our core values
            </h2>

            <p className="text-muted-foreground">
              The principles that guide EcoLoop.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {VALUES.map(
              ({
                icon: Icon,
                title,
                description,
              }) => (
                <article
                  key={title}
                  className="rounded-2xl border bg-card p-6 shadow-sm"
                >
                  <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                    <Icon
                      className="size-6"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="font-bold">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </article>
              )
            )}
          </div>
        </div>
      </section>

      <HowItWorksSection />

      <WhyChooseUsSection />

      <SustainabilitySection />

      <FinalCTASection />
    </>
  );
}