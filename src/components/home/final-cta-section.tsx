
import Link from "next/link";

import {
  Leaf,
  ArrowRight,
  Recycle,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  CollectionCTA,
} from "@/components/home/collection-cta";

import { ROUTES } from "@/config/routes";

// =====================================
// Final Call to Action
// =====================================

export function FinalCTASection() {
  return (
    <section
      aria-labelledby="final-cta-heading"
      className="
        bg-background py-12
        sm:py-16 lg:py-20
      "
    >
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-8">
        <div
          className="
            relative isolate overflow-hidden
            rounded-3xl bg-emerald-950
            px-6 py-14 text-white
            sm:px-12 sm:py-20
            lg:py-24
          "
        >
          {/* Decorative Elements */}

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -left-32 -top-32 -z-10
              size-96 rounded-full
              bg-emerald-500/20 blur-3xl
            "
          />

          <div
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -bottom-40 -right-32 -z-10
              size-112 rounded-full
              bg-emerald-400/15 blur-3xl
            "
          />

          <Recycle
            aria-hidden="true"
            className="
              pointer-events-none absolute
              -bottom-20 -right-16 -z-10
              size-96 -rotate-12
              text-white/5
            "
          />

          {/* CTA Content */}

          <div className="mx-auto max-w-3xl space-y-6 text-center">
            <div
              className="
                mx-auto inline-flex items-center
                gap-2 rounded-full border
                border-emerald-300/25
                bg-white/10 px-4 py-2
                text-xs font-semibold
                text-emerald-200
              "
            >
              <Leaf
                className="size-4"
                aria-hidden="true"
              />

              Be Part of the Change
            </div>

            <h2
              id="final-cta-heading"
              className="
                text-3xl font-bold
                leading-tight tracking-tight
                sm:text-4xl lg:text-5xl
              "
            >
              Your waste.
              Your responsibility.

              <span className="mt-2 block text-emerald-300">
                Our shared future.
              </span>
            </h2>

            <p className="mx-auto max-w-xl text-sm leading-relaxed text-emerald-100/80 sm:text-base">
              Take the next step towards
              responsible waste management.
              Explore available collection
              services and start your EcoLoop
              journey today.
            </p>

            {/* CTA Actions */}

            <div
              className="
                flex flex-col items-center
                justify-center gap-3
                pt-3 sm:flex-row
              "
            >
              <CollectionCTA
                className="
                  bg-emerald-400
                  text-emerald-950
                  hover:bg-emerald-300
                "
              />

              <Button
                asChild
                variant="outline"
                className="
                  h-12 rounded-xl
                  border-white/30
                  bg-white/10 px-6
                  font-semibold text-white
                  hover:bg-white/20
                  hover:text-white
                "
              >
                <Link
                  href={
                    ROUTES.public.serviceAreas
                  }
                >
                  Explore Service Areas

                  <ArrowRight
                    className="size-4"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
