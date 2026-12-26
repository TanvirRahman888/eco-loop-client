
import {
  ArrowUpRight,
  Leaf,
  Recycle,
  Truck,
} from "lucide-react";

import { BRAND } from "@/config/brand";

import { BrandLogo } from "@/components/brand/brand-logo";

import { Container } from "@/components/layout/container";

import { ThemeSwitcher } from "@/components/shared/theme-switcher";

import { Button } from "@/components/ui/button";

// =====================================
// Foundation Preview Features
// =====================================

const features = [
  {
    title: "Smart Collection",

    description:
      "Simplifying waste pickup and collection management.",

    icon: Truck,
  },

  {
    title: "Responsible Recycling",

    description:
      "Supporting organized waste sorting and recycling.",

    icon: Recycle,
  },

  {
    title: "Sustainable Living",

    description:
      "Encouraging environmentally responsible everyday choices.",

    icon: Leaf,
  },
];

// =====================================
// Foundation Homepage
// =====================================

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col bg-background">

      {/* Header */}

      <header className="border-b bg-card">
        <Container className="flex h-20 items-center justify-between gap-3">
          <BrandLogo />

          <div className="flex items-center gap-3">
            <span className="hidden rounded-full bg-accent px-3 py-1.5 text-xs font-medium text-accent-foreground sm:inline-flex">
              Development preview
            </span>

            <ThemeSwitcher />
          </div>
        </Container>
      </header>

      {/* Main Content */}

      <main
        id="main-content"
        tabIndex={-1}
        className="flex flex-1 flex-col"
      >
        <Container className="py-20 lg:py-28">

          {/* Hero Content */}

          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-2 text-sm font-medium text-primary">
              <Leaf
                aria-hidden="true"
                className="size-4"
              />

              Smart Waste Management
            </div>

            <h1 className="mt-6 text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
              {BRAND.tagline}
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              {BRAND.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Button
                asChild
                size="lg"
                className="min-h-11 px-6"
              >
                <a href="#features">
                  Explore EcoLoop

                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4"
                  />
                </a>
              </Button>

              <span className="inline-flex min-h-11 items-center gap-2 rounded-lg border bg-card px-4 text-sm font-medium text-primary">
                <span
                  aria-hidden="true"
                  className="size-2 rounded-full bg-primary"
                />

                Design system foundation
              </span>
            </div>
          </div>

          {/* Foundation Features */}

          <section
            id="features"
            aria-label="EcoLoop platform features"
            className="mt-16 grid scroll-mt-8 gap-5 md:grid-cols-3"
          >
            {features.map((feature) => {
              const Icon = feature.icon;

              return (
                <article
                  key={feature.title}
                  className="rounded-2xl border bg-card p-6"
                >
                  <div className="flex size-12 items-center justify-center rounded-xl bg-accent text-accent-foreground">
                    <Icon
                      aria-hidden="true"
                      className="size-6"
                    />
                  </div>

                  <h2 className="mt-5 text-lg font-semibold text-card-foreground">
                    {feature.title}
                  </h2>

                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </section>
        </Container>
      </main>

      {/* Footer */}

      <footer className="border-t bg-card">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <BrandLogo size="sm" />

          <p className="text-center text-xs text-muted-foreground sm:text-right">
            {BRAND.title}
          </p>
        </Container>
      </footer>
    </div>
  );
}
