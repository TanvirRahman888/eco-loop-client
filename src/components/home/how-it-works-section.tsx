
import {
  ClipboardList,
  CalendarCheck,
  Truck,
  Recycle,
  ArrowRight,
} from "lucide-react";

import {
  CollectionCTA,
} from "@/components/home/collection-cta";

// =====================================
// Collection Process Steps
// =====================================

const PROCESS_STEPS = [
  {
    number: "01",

    icon: ClipboardList,

    title: "Submit a request",

    description:
      "Choose your waste categories, provide estimated quantities, and enter your preferred pickup location and date.",
  },
  {
    number: "02",

    icon: CalendarCheck,

    title: "Schedule your pickup",

    description:
      "Your request is reviewed and assigned to a collection operator who coordinates your pickup schedule.",
  },
  {
    number: "03",

    icon: Truck,

    title: "Collection and payment",

    description:
      "Your waste is collected and weighed. Review the confirmed collection fee and complete your payment.",
  },
  {
    number: "04",

    icon: Recycle,

    title: "Responsible recycling",

    description:
      "Follow the recycling process and track your collection request through to completion.",
  },
] as const;

// =====================================
// How It Works Section
// =====================================

export function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-it-works-heading"
      className="
        scroll-mt-24 bg-muted/30
        py-16 sm:py-20 lg:py-24
      "
    >
      <div className="mx-auto max-w-360 space-y-12 px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}

        <div className="mx-auto max-w-2xl space-y-4 text-center">
          <span className="inline-flex rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
            How It Works
          </span>

          <h2
            id="how-it-works-heading"
            className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl"
          >
            Waste collection made simple
          </h2>

          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            From submitting your first request to
            completing the recycling process,
            EcoLoop keeps every step connected.
          </p>
        </div>

        {/* Process Steps */}

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {PROCESS_STEPS.map(
            (
              {
                number,
                icon: Icon,
                title,
                description,
              },
              index
            ) => (
              <article
                key={number}
                className="
                  group relative flex h-full
                  flex-col rounded-2xl border
                  bg-card p-6 shadow-sm
                  transition-colors
                  hover:border-primary/40
                  lg:p-7
                "
              >
                <div className="mb-6 flex items-center justify-between">
                  <div
                    className="
                      flex size-14 items-center
                      justify-center rounded-2xl
                      bg-primary/10 text-primary
                      transition-colors
                      group-hover:bg-primary
                      group-hover:text-primary-foreground
                    "
                  >
                    <Icon
                      className="size-7"
                      aria-hidden="true"
                    />
                  </div>

                  <span className="text-4xl font-bold text-primary/20">
                    {number}
                  </span>
                </div>

                <h3 className="text-lg font-bold tracking-tight">
                  {title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>

                {index <
                  PROCESS_STEPS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="
                      absolute -right-4 top-12
                      z-10 hidden size-7
                      items-center justify-center
                      rounded-full border
                      bg-background text-primary
                      xl:flex
                    "
                  >
                    <ArrowRight className="size-4" />
                  </div>
                )}
              </article>
            )
          )}
        </div>

        {/* Collection CTA */}

        <div className="flex justify-center">
          <CollectionCTA />
        </div>
      </div>
    </section>
  );
}
