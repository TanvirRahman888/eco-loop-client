import Link from "next/link";

import {
  ChevronRight,
  House,
  Leaf,
} from "lucide-react";

import { ROUTES } from "@/config/routes";

// =====================================
// Public Page Header Properties
// =====================================

interface PublicPageHeaderProps {
  title: string;
  description: string;
  eyebrow?: string;
}

// =====================================
// Public Page Header
// =====================================

export function PublicPageHeader({
  title,
  description,
  eyebrow = "Explore EcoLoop",
}: PublicPageHeaderProps) {
  return (
    <section
      className="
        relative isolate overflow-hidden
        border-b bg-muted/30
        py-12 sm:py-16 lg:py-20
      "
    >
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -right-32 -top-40 -z-10
          size-112 rounded-full
          bg-primary/10 blur-3xl
        "
      />

      <Leaf
        aria-hidden="true"
        className="
          pointer-events-none absolute
          -bottom-24 -right-16 -z-10
          size-80 -rotate-12
          text-primary/5
        "
      />

      <div className="mx-auto max-w-360 space-y-6 px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-sm">
            <li>
              <Link
                href={ROUTES.public.home}
                className="flex items-center gap-2 text-muted-foreground hover:text-primary"
              >
                <House
                  className="size-4"
                  aria-hidden="true"
                />

                Home
              </Link>
            </li>

            <li aria-hidden="true">
              <ChevronRight className="size-4 text-muted-foreground" />
            </li>

            <li
              aria-current="page"
              className="font-medium text-foreground"
            >
              {title}
            </li>
          </ol>
        </nav>

        <div className="max-w-3xl space-y-4">
          <span className="inline-flex rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
            {eyebrow}
          </span>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            {title}
          </h1>

          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}