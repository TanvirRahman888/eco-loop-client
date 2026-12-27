
import Link from "next/link";

import {
  Leaf,
  ArrowLeft,
  House,
  SearchX,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { BRAND } from "@/config/brand";

import { ROUTES } from "@/config/routes";

// =====================================
// Application Not Found Page
// =====================================

export default function NotFound() {
  return (
    <main
      id="main-content"
      className="
        flex min-h-svh items-center
        justify-center bg-background
        px-4 py-12 sm:px-6
      "
    >
      <section
        aria-labelledby="not-found-heading"
        className="
          relative w-full max-w-2xl
          overflow-hidden rounded-3xl
          border bg-card p-6
          text-center shadow-sm
          sm:p-10 lg:p-12
        "
      >
        {/* Decorative Background */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-24 -top-24 size-72
            rounded-full bg-primary/5
            blur-3xl
          "
        />

        <div className="relative space-y-8">

          {/* Brand */}

          <Link
            href={ROUTES.public.home}
            className="inline-flex items-center gap-2"
          >
            <span className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Leaf
                className="size-5"
                aria-hidden="true"
              />
            </span>

            <span className="text-xl font-bold tracking-tight">
              {BRAND.name}
            </span>
          </Link>

          {/* Error Illustration */}

          <div className="flex flex-col items-center gap-4">
            <div
              aria-hidden="true"
              className="
                flex size-20 items-center
                justify-center rounded-3xl
                bg-primary/10 text-primary
              "
            >
              <SearchX className="size-10" />
            </div>

            <p
              aria-hidden="true"
              className="text-7xl font-bold tracking-tighter text-primary sm:text-8xl"
            >
              404
            </p>
          </div>

          {/* Error Information */}

          <div className="space-y-3">
            <h1
              id="not-found-heading"
              className="text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Page not found
            </h1>

            <p className="mx-auto max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              The page you are looking for
              may have been moved, removed
              or is no longer available.
              Explore EcoLoop using the
              links below.
            </p>
          </div>

          {/* Navigation Actions */}

          <div className="flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              asChild
              className="min-h-11 rounded-xl"
            >
              <Link href={ROUTES.public.home}>
                <House
                  className="size-4"
                  aria-hidden="true"
                />

                Back to Home
              </Link>
            </Button>

            <Button
              asChild
              variant="outline"
              className="min-h-11 rounded-xl"
            >
              <Link
                href={ROUTES.public.wasteCategories}
              >
                <ArrowLeft
                  className="size-4"
                  aria-hidden="true"
                />

                Explore Waste Categories
              </Link>
            </Button>
          </div>

          {/* Support */}

          <p className="text-xs leading-relaxed text-muted-foreground">
            Need assistance?{" "}
            <Link
              href={ROUTES.public.contact}
              className="font-medium text-primary underline-offset-4 hover:underline"
            >
              Contact EcoLoop support.
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}
