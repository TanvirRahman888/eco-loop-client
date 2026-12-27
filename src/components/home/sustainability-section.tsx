
import Image from "next/image";

import {
  Leaf,
  Recycle,
  TreePine,
  HandHeart,
} from "lucide-react";

// =====================================
// Environmental Principles
// =====================================

const PRINCIPLES = [
  {
    icon: Recycle,

    title: "Separate responsibly",

    description:
      "Sort recyclable materials to support more organized collection and processing.",
  },
  {
    icon: TreePine,

    title: "Reduce unnecessary waste",

    description:
      "Encourage reuse and recycling to reduce the amount of material discarded.",
  },
  {
    icon: HandHeart,

    title: "Build cleaner communities",

    description:
      "Make responsible waste management part of everyday household and community life.",
  },
] as const;

// =====================================
// Sustainability Section
// =====================================

export function SustainabilitySection() {
  return (
    <section
      id="sustainability"
      aria-labelledby="sustainability-heading"
      className="
        scroll-mt-24 bg-background
        py-16 sm:py-20 lg:py-24
      "
    >
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          {/* Sustainability Image */}

          <div
            className="
              relative isolate
              min-h-90 overflow-hidden
              rounded-3xl bg-emerald-950
              sm:min-h-115 lg:min-h-145
            "
          >
            <Image
              src="/images/home/sustainability.webp"
              alt="Environmental conservation and sustainable living"
              fill
              sizes="
                (max-width: 1024px) 100vw,
                50vw
              "
              className="object-cover"
            />

            <div
              aria-hidden="true"
              className="
                absolute inset-0
                bg-linear-to-t
                from-emerald-950/90
                via-transparent
                to-transparent
              "
            />

            <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
              <div
                className="
                  mb-4 inline-flex size-12
                  items-center justify-center
                  rounded-2xl border
                  border-white/30 bg-white/15
                  backdrop-blur-md
                "
              >
                <Leaf
                  className="size-6 text-emerald-200"
                  aria-hidden="true"
                />
              </div>

              <p className="max-w-sm text-2xl font-bold leading-tight sm:text-3xl">
                Together for a cleaner tomorrow.
              </p>

              <p className="mt-3 text-sm text-emerald-100">
                Responsible actions. Shared impact.
              </p>
            </div>
          </div>

          {/* Sustainability Content */}

          <div className="space-y-8">
            <div className="space-y-4">
              <span className="inline-flex rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                Our Environmental Commitment
              </span>

              <h2
                id="sustainability-heading"
                className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
              >
                Every collection is
                <span className="block text-primary">
                  a chance for change.
                </span>
              </h2>

              <p className="text-base leading-relaxed text-muted-foreground">
                Responsible waste management
                begins with everyday choices.
                EcoLoop aims to make organized
                collection and recycling easier
                for the communities it serves.
              </p>
            </div>

            {/* Environmental Principles */}

            <div className="space-y-5">
              {PRINCIPLES.map(
                ({
                  icon: Icon,
                  title,
                  description,
                }) => (
                  <div
                    key={title}
                    className="flex items-start gap-4"
                  >
                    <div
                      className="
                        flex size-12 shrink-0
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

                    <div className="space-y-1.5">
                      <h3 className="font-semibold">
                        {title}
                      </h3>

                      <p className="text-sm leading-relaxed text-muted-foreground">
                        {description}
                      </p>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
