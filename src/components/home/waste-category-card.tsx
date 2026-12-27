
import {
  ArrowUpRight,
  Recycle,
} from "lucide-react";

import {
  WasteCategoryImage,
} from "@/components/home/waste-category-image";

import type {
  WasteCategory,
} from "@/types/waste-category";

// =====================================
// Waste Category Card Properties
// =====================================

interface WasteCategoryCardProps {
  category: WasteCategory;
}

// =====================================
// Currency Formatter
// =====================================

const currencyFormatter =
  new Intl.NumberFormat("en-BD", {
    style: "currency",

    currency: "BDT",

    minimumFractionDigits: 0,

    maximumFractionDigits: 2,
  });

// =====================================
// Waste Category Card
// =====================================

export function WasteCategoryCard({
  category,
}: WasteCategoryCardProps) {
  const examples =
    Array.isArray(category.examples)
      ? category.examples.filter(
          (example) =>
            typeof example === "string" &&
            example.trim().length > 0
        )
      : [];

  const visibleExamples =
    examples.slice(0, 3);

  const remainingExamples =
    examples.length -
    visibleExamples.length;

  const hasValidPrice =
    typeof category.pricePerKg ===
      "number" &&
    Number.isFinite(
      category.pricePerKg
    ) &&
    category.pricePerKg >= 0;

  return (
    <article
      className="
        group flex h-full min-w-0
        flex-col overflow-hidden
        rounded-2xl border bg-card
        shadow-sm transition-all
        duration-300
        hover:border-primary/40
        hover:shadow-lg
        motion-safe:hover:-translate-y-1
      "
    >
      {/* Category Image */}

      <div className="relative">
        <WasteCategoryImage
          src={category.image}
          name={category.name}
        />

        <div
          className="
            absolute left-3 top-3
            flex items-center gap-1.5
            rounded-full border
            border-white/30
            bg-emerald-950/75
            px-3 py-1.5 text-xs
            font-medium text-white
            backdrop-blur-md
          "
        >
          <Recycle
            className="size-3.5"
            aria-hidden="true"
          />

          Waste Collection
        </div>
      </div>

      {/* Category Content */}

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="space-y-3">
          <h3
            className="
              wrap-break-word text-xl
              font-bold tracking-tight
              text-foreground
            "
          >
            {category.name}
          </h3>

          <p
            className="
              line-clamp-3 text-sm
              leading-relaxed
              text-muted-foreground
            "
          >
            {category.description ||
              "Explore responsible collection options for this waste category."}
          </p>
        </div>

        {/* Category Examples */}

        {visibleExamples.length > 0 && (
          <div className="mt-4 space-y-2">
            <p className="text-xs font-semibold text-muted-foreground">
              Common examples
            </p>

            <div className="flex flex-wrap gap-1.5">
              {visibleExamples.map(
                (example, index) => (
                  <span
                    key={`${example}-${index}`}
                    className="
                      rounded-md bg-muted
                      px-2.5 py-1 text-xs
                      font-medium
                      text-muted-foreground
                    "
                  >
                    {example}
                  </span>
                )
              )}

              {remainingExamples > 0 && (
                <span
                  className="
                    rounded-md bg-primary/10
                    px-2.5 py-1 text-xs
                    font-medium text-primary
                  "
                >
                  +{remainingExamples} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Collection Rate */}

        <div className="mt-auto pt-6">
          <div
            className="
              flex items-center
              justify-between gap-3
              border-t pt-4
            "
          >
            <div className="space-y-1">
              <p className="text-xs text-muted-foreground">
                Collection rate
              </p>

              {hasValidPrice ? (
                <p
                  className="
                    text-xl font-bold
                    tracking-tight text-primary
                  "
                >
                  {currencyFormatter.format(
                    category.pricePerKg
                  )}

                  <span
                    className="
                      ml-1 text-xs
                      font-medium
                      text-muted-foreground
                    "
                  >
                    / kg
                  </span>
                </p>
              ) : (
                <p className="text-sm font-medium text-muted-foreground">
                  Rate unavailable
                </p>
              )}
            </div>

            <div
              className="
                flex size-10 shrink-0
                items-center justify-center
                rounded-xl bg-primary/10
                text-primary
              "
              aria-hidden="true"
            >
              <ArrowUpRight className="size-5" />
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
