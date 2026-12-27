
import {
  CalendarClock,
  ClipboardCheck,
  Wallet,
  Recycle,
  MapPin,
  BellRing,
} from "lucide-react";

// =====================================
// EcoLoop Benefits
// =====================================

const BENEFITS = [
  {
    icon: CalendarClock,

    title: "Convenient scheduling",

    description:
      "Submit collection requests with your preferred pickup date, time slot, and location.",
  },
  {
    icon: ClipboardCheck,

    title: "Transparent request tracking",

    description:
      "Follow the progress of your collection request from submission through completion.",
  },
  {
    icon: Wallet,

    title: "Clear collection pricing",

    description:
      "Explore category collection rates and review your confirmed fee before completing payment.",
  },
  {
    icon: Recycle,

    title: "Responsible waste processing",

    description:
      "Support organized recycling through categorized waste collection and processing records.",
  },
  {
    icon: MapPin,

    title: "Defined service coverage",

    description:
      "Explore active service areas and select an available location when requesting collection.",
  },
  {
    icon: BellRing,

    title: "Collection updates",

    description:
      "Stay informed about important changes to your collection requests through platform notifications.",
  },
] as const;

// =====================================
// Why Choose EcoLoop
// =====================================

export function WhyChooseUsSection() {
  return (
    <section
      id="why-ecoloop"
      aria-labelledby="why-ecoloop-heading"
      className="
        scroll-mt-24 bg-background
        py-16 sm:py-20 lg:py-24
      "
    >
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
          {/* Section Introduction */}

          <div className="space-y-5 lg:sticky lg:top-28">
            <span className="inline-flex rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
              Why EcoLoop
            </span>

            <h2
              id="why-ecoloop-heading"
              className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            >
              A smarter approach to
              <span className="block text-primary">
                everyday waste.
              </span>
            </h2>

            <p className="max-w-lg text-base leading-relaxed text-muted-foreground">
              EcoLoop connects collection
              requests, scheduling, payments,
              and recycling information in
              one organized platform.
            </p>

            <div
              className="
                rounded-2xl border
                border-primary/20
                bg-primary/5 p-6
              "
            >
              <Recycle
                className="mb-4 size-9 text-primary"
                aria-hidden="true"
              />

              <p className="text-lg font-semibold leading-relaxed">
                Small responsible actions can
                help create lasting environmental
                change.
              </p>
            </div>
          </div>

          {/* Benefit Cards */}

          <div className="grid gap-4 sm:grid-cols-2">
            {BENEFITS.map(
              ({
                icon: Icon,
                title,
                description,
              }) => (
                <article
                  key={title}
                  className="
                    group flex h-full flex-col
                    rounded-2xl border bg-card
                    p-6 transition-all
                    duration-300
                    hover:border-primary/40
                    hover:shadow-md
                    motion-safe:hover:-translate-y-1
                  "
                >
                  <div
                    className="
                      mb-5 flex size-12
                      items-center justify-center
                      rounded-xl bg-primary/10
                      text-primary
                    "
                  >
                    <Icon
                      className="size-6"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="text-base font-bold">
                    {title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>
                </article>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
