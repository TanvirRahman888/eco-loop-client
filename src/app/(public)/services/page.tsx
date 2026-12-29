import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  Bot,
  CheckCircle2,
  ChevronRight,
  ClipboardCheck,
  ClipboardList,
  CreditCard,
  Home,
  Leaf,
  MapPin,
  Recycle,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Truck,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import { CollectionCTA } from "@/components/home/collection-cta";

import { FAQSection } from "@/components/home/faq-section";

import { ROUTES } from "@/config/routes";

import { createPublicMetadata } from "@/lib/public-metadata";

// =====================================
// Page Metadata
// =====================================

export const metadata = createPublicMetadata({
  title: "Our Services",

  description:
    "Explore EcoLoop waste collection, recycling, collection tracking, transparent fees and AI-powered waste management assistance.",

  pathname: "/services",
});

// =====================================
// Available Services
// =====================================

const SERVICES = [
  {
    icon: Truck,

    title: "Waste collection",

    description:
      "Submit waste collection requests from your customer account. Select waste categories and provide your preferred pickup details.",

    href: ROUTES.customer.createRequest,

    action: "Request a collection",

    color: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },
  {
    icon: Recycle,

    title: "Responsible recycling",

    description:
      "Support responsible material recovery through EcoLoop's collection and recycling workflows for accepted recyclable waste.",

    href: ROUTES.public.wasteCategories,

    action: "Explore recyclable materials",

    color: "bg-green-500/10 text-green-600 dark:text-green-400",
  },
  {
    icon: Leaf,

    title: "Organic waste management",

    description:
      "Explore accepted biodegradable waste categories and learn how to prepare organic materials for responsible collection.",

    href: ROUTES.public.wasteCategories,

    action: "Explore waste categories",

    color: "bg-lime-500/10 text-lime-600 dark:text-lime-400",
  },
  {
    icon: Smartphone,

    title: "Electronic waste",

    description:
      "Find information about accepted electronic waste and prepare discarded electronic materials for appropriate handling.",

    href: ROUTES.public.wasteCategories,

    action: "View accepted materials",

    color: "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
  {
    icon: ClipboardList,

    title: "Collection tracking",

    description:
      "Follow your collection requests from submission through approval, scheduling, collection, payment and completion.",

    href: ROUTES.customer.requests,

    action: "Track your requests",

    color: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },
  {
    icon: Bot,

    title: "AI-powered assistance",

    description:
      "Get EcoLoop-related guidance about waste sorting, recycling, collection requests and payment information in English or Bangla.",

    href: ROUTES.customer.dashboard,

    action: "Access AI Assistant",

    color: "bg-amber-500/10 text-amber-600 dark:text-amber-400",
  },
] as const;

// =====================================
// Collection Workflow
// =====================================

const COLLECTION_STEPS = [
  {
    number: "01",

    icon: Recycle,

    title: "Choose your waste",

    description:
      "Explore active waste categories and select the materials you want to submit for collection.",
  },
  {
    number: "02",

    icon: ClipboardList,

    title: "Submit your request",

    description:
      "Enter estimated weights, collection address and your preferred pickup date and time slot.",
  },
  {
    number: "03",

    icon: Truck,

    title: "Collection and confirmation",

    description:
      "After approval and scheduling, your assigned operator collects the waste, records actual weights and confirms the final collection fee.",
  },
  {
    number: "04",

    icon: ClipboardCheck,

    title: "Payment and recycling",

    description:
      "Pay the confirmed collection fee when eligible. Your collected materials can then proceed through the recycling and completion workflow.",
  },
] as const;

// =====================================
// Platform Benefits
// =====================================

const SERVICE_BENEFITS = [
  {
    icon: ShieldCheck,

    title: "Secure account access",

    description:
      "Role-based access keeps customer and management features separate.",
  },
  {
    icon: CreditCard,

    title: "Transparent fees",

    description:
      "Review available category rates and confirmed collection fees.",
  },
  {
    icon: MapPin,

    title: "Service coverage",

    description: "Explore active service areas before requesting a collection.",
  },
  {
    icon: Sparkles,

    title: "Helpful guidance",

    description:
      "Find waste management information through EcoLoop's AI assistant and support resources.",
  },
] as const;

// =====================================
// Services Page
// =====================================

export default function ServicesPage() {
  return (
    <>
      {/* ================================= */}
      {/* Hero Section */}
      {/* ================================= */}

      <section
        aria-labelledby="services-heading"
        className="
          relative isolate overflow-hidden
          bg-[#063b2b] text-white
        "
      >
        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-40 -top-48 size-160
            rounded-full bg-emerald-400/10
            blur-3xl
          "
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -bottom-48 -left-40 size-120
            rounded-full bg-green-400/10
            blur-3xl
          "
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            inset-0 opacity-[0.035]
            [background-image:linear-gradient(to_right,white_1px,transparent_1px),linear-gradient(to_bottom,white_1px,transparent_1px)]
            [background-size:48px_48px]
          "
        />

        <div
          className="
            relative mx-auto max-w-360
            px-4 py-12 sm:px-6
            sm:py-16 lg:px-8 lg:py-24
          "
        >
          {/* Breadcrumb */}

          <nav
            aria-label="Breadcrumb"
            className="
              mb-10 flex items-center
              gap-2 text-sm text-white/60
            "
          >
            <Link
              href={ROUTES.public.home}
              className="
                inline-flex items-center gap-1.5
                transition-colors hover:text-white
              "
            >
              <Home className="size-4" aria-hidden="true" />
              Home
            </Link>

            <ChevronRight className="size-4" aria-hidden="true" />

            <span aria-current="page" className="text-white">
              Services
            </span>
          </nav>

          <div
            className="
              grid items-center gap-12
              lg:grid-cols-[1.2fr_0.8fr]
              lg:gap-20
            "
          >
            {/* Hero Information */}

            <div className="space-y-6">
              <span
                className="
                  inline-flex items-center gap-2
                  rounded-full border border-white/15
                  bg-white/10 px-4 py-2
                  text-xs font-semibold
                  text-emerald-200
                "
              >
                <Leaf className="size-4" aria-hidden="true" />
                Sustainable waste solutions
              </span>

              <h1
                id="services-heading"
                className="
                  max-w-4xl text-4xl
                  font-bold leading-tight
                  tracking-tight sm:text-5xl
                  lg:text-6xl xl:text-7xl
                "
              >
                Better waste management.
                <span
                  className="
                    block text-emerald-300
                  "
                >
                  A greener tomorrow.
                </span>
              </h1>

              <p
                className="
                  max-w-2xl text-base
                  leading-relaxed
                  text-emerald-50/75
                  sm:text-lg
                "
              >
                Convenient waste collection, responsible recycling and
                transparent waste management — all through one connected
                platform.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <Button
                  asChild
                  size="lg"
                  className="
                    rounded-xl bg-emerald-400
                    text-emerald-950
                    hover:bg-emerald-300
                  "
                >
                  <Link href={ROUTES.customer.createRequest}>
                    Request a collection
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="
                    rounded-xl border-white/25
                    bg-transparent text-white
                    hover:bg-white/10
                    hover:text-white
                  "
                >
                  <Link href="#our-services">Explore services</Link>
                </Button>
              </div>
            </div>

            {/* Hero Illustration */}

            <div
              aria-hidden="true"
              className="
                relative mx-auto flex
                aspect-square w-full max-w-96
                items-center justify-center
              "
            >
              <div
                className="
                  absolute inset-0
                  rounded-full border border-white/10
                "
              />

              <div
                className="
                  absolute inset-8
                  rounded-full border border-white/15
                "
              />

              <div
                className="
                  absolute inset-16
                  rounded-full bg-white/5
                "
              />

              <div
                className="
                  relative flex size-40
                  items-center justify-center
                  rounded-[2.5rem]
                  border border-white/20
                  bg-white/10 shadow-2xl
                  backdrop-blur-md
                  sm:size-52
                "
              >
                <Recycle
                  className="
                    size-24 text-emerald-200
                    sm:size-32
                  "
                  strokeWidth={1.3}
                />
              </div>

              <div
                className="
                  absolute right-2 top-12
                  flex size-16 items-center
                  justify-center rounded-2xl
                  border border-white/15
                  bg-emerald-500/20 shadow-xl
                  backdrop-blur-md
                "
              >
                <Truck className="size-8 text-emerald-200" />
              </div>

              <div
                className="
                  absolute bottom-12 left-2
                  flex size-16 items-center
                  justify-center rounded-2xl
                  border border-white/15
                  bg-emerald-500/20 shadow-xl
                  backdrop-blur-md
                "
              >
                <Leaf className="size-8 text-emerald-200" />
              </div>

              <div
                className="
                  absolute bottom-8 right-12
                  flex size-14 items-center
                  justify-center rounded-full
                  bg-emerald-300
                  text-emerald-950
                  shadow-xl
                "
              >
                <CheckCircle2 className="size-7" />
              </div>

              <Sparkles
                className="
                  absolute left-10 top-10
                  size-7 text-emerald-300
                "
              />
            </div>
          </div>
        </div>
      </section>

      {/* ================================= */}
      {/* Service Cards */}
      {/* ================================= */}

      <section
        id="our-services"
        aria-labelledby="offer-heading"
        className="
          scroll-mt-24 py-16
          sm:py-20 lg:py-24
        "
      >
        <div
          className="
            mx-auto max-w-360
            px-4 sm:px-6 lg:px-8
          "
        >
          <div
            className="
              mx-auto mb-12 max-w-2xl
              space-y-4 text-center
            "
          >
            <span
              className="
                inline-flex rounded-full
                bg-primary/10 px-4 py-2
                text-xs font-semibold text-primary
              "
            >
              What we offer
            </span>

            <h2
              id="offer-heading"
              className="
                text-3xl font-bold tracking-tight
                sm:text-4xl lg:text-5xl
              "
            >
              Solutions for responsible living
            </h2>

            <p
              className="
                leading-relaxed text-muted-foreground
              "
            >
              Discover the tools and services that make responsible waste
              management more accessible.
            </p>
          </div>

          <div
            className="
              grid gap-6
              md:grid-cols-2 lg:grid-cols-3
            "
          >
            {SERVICES.map(
              ({ icon: Icon, title, description, href, action, color }) => (
                <article
                  key={title}
                  className="
                    group flex h-full flex-col
                    rounded-3xl border bg-card
                    p-6 shadow-sm
                    transition-all duration-300
                    hover:border-primary/30
                    hover:shadow-lg
                    motion-safe:hover:-translate-y-1
                    sm:p-8
                  "
                >
                  <div
                    className={`
                      mb-6 flex size-14
                      items-center justify-center
                      rounded-2xl ${color}
                    `}
                  >
                    <Icon className="size-7" aria-hidden="true" />
                  </div>

                  <h3
                    className="
                      text-xl font-bold tracking-tight
                    "
                  >
                    {title}
                  </h3>

                  <p
                    className="
                      mt-3 text-sm leading-relaxed
                      text-muted-foreground
                    "
                  >
                    {description}
                  </p>

                  <div className="mt-auto pt-8">
                    <Link
                      href={href}
                      className="
                        inline-flex items-center gap-2
                        text-sm font-semibold
                        text-primary hover:underline
                        underline-offset-4
                      "
                    >
                      {action}

                      <ArrowUpRight
                        className="
                          size-4 transition-transform
                          motion-safe:group-hover:-translate-y-0.5
                          motion-safe:group-hover:translate-x-0.5
                        "
                        aria-hidden="true"
                      />
                    </Link>
                  </div>
                </article>
              ),
            )}
          </div>

          <p
            className="
              mt-6 text-center text-xs
              leading-relaxed text-muted-foreground
            "
          >
            Collection availability depends on active waste categories, service
            areas and request approval. Customer account features require
            authentication.
          </p>
        </div>
      </section>

      {/* ================================= */}
      {/* Collection Workflow */}
      {/* ================================= */}

      <section
        aria-labelledby="workflow-heading"
        className="
          border-y bg-muted/20
          py-16 sm:py-20 lg:py-24
        "
      >
        <div
          className="
            mx-auto max-w-360
            px-4 sm:px-6 lg:px-8
          "
        >
          <div
            className="
              mx-auto mb-12 max-w-2xl
              space-y-4 text-center
            "
          >
            <span
              className="
                inline-flex rounded-full
                bg-primary/10 px-4 py-2
                text-xs font-semibold text-primary
              "
            >
              How it works
            </span>

            <h2
              id="workflow-heading"
              className="
                text-3xl font-bold tracking-tight
                sm:text-4xl lg:text-5xl
              "
            >
              From waste to a better future
            </h2>

            <p className="text-muted-foreground">
              Understand your collection journey from the first request to
              completion.
            </p>
          </div>

          <div
            className="
              grid gap-6
              sm:grid-cols-2 xl:grid-cols-4
            "
          >
            {COLLECTION_STEPS.map(
              ({ number, icon: Icon, title, description }) => (
                <article
                  key={number}
                  className="
                    relative overflow-hidden
                    rounded-3xl border bg-card
                    p-6 sm:p-7
                  "
                >
                  <span
                    aria-hidden="true"
                    className="
                      absolute right-4 top-3
                      text-6xl font-black
                      text-primary/10
                    "
                  >
                    {number}
                  </span>

                  <div
                    className="
                      relative mb-6 flex size-14
                      items-center justify-center
                      rounded-2xl bg-primary/10
                      text-primary
                    "
                  >
                    <Icon className="size-7" aria-hidden="true" />
                  </div>

                  <h3 className="relative text-lg font-bold">{title}</h3>

                  <p
                    className="
                      relative mt-3 text-sm
                      leading-relaxed
                      text-muted-foreground
                    "
                  >
                    {description}
                  </p>
                </article>
              ),
            )}
          </div>

          <div
            className="
              mt-10 flex flex-col
              items-center gap-3 text-center
            "
          >
            <CollectionCTA />

            <p
              className="
                text-xs text-muted-foreground
              "
            >
              Pickup preferences are subject to collection approval and
              scheduling.
            </p>
          </div>
        </div>
      </section>

      {/* ================================= */}
      {/* Pricing and Service Coverage */}
      {/* ================================= */}

      <section
        aria-label="Collection fees and coverage"
        className="py-16 sm:py-20 lg:py-24"
      >
        <div
          className="
            mx-auto grid max-w-360
            gap-6 px-4 sm:px-6
            lg:grid-cols-2 lg:px-8
          "
        >
          {/* Transparent Pricing */}

          <article
            className="
              relative overflow-hidden
              rounded-3xl border
              bg-linear-to-br
              from-primary/10 via-card to-card
              p-6 sm:p-10
            "
          >
            <div
              className="
                mb-6 flex size-14
                items-center justify-center
                rounded-2xl bg-primary/10
                text-primary
              "
            >
              <CreditCard className="size-7" aria-hidden="true" />
            </div>

            <h2
              className="
                text-2xl font-bold tracking-tight
                sm:text-3xl
              "
            >
              Transparent collection fees
            </h2>

            <p
              className="
                mt-4 leading-relaxed
                text-muted-foreground
              "
            >
              Explore current collection rates for active waste categories. Your
              initial estimate is based on the waste information provided with
              your collection request.
            </p>

            <p
              className="
                mt-3 text-sm leading-relaxed
                text-muted-foreground
              "
            >
              The final fee is confirmed after collection using recorded actual
              weights and the applicable saved category rates.
            </p>

            <Button asChild className="mt-7 rounded-xl">
              <Link href={ROUTES.public.wasteCategories}>
                View collection rates
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </article>

          {/* Service Areas */}

          <article
            className="
              rounded-3xl border bg-card
              p-6 shadow-sm sm:p-10
            "
          >
            <div
              className="
                mb-6 flex size-14
                items-center justify-center
                rounded-2xl bg-blue-500/10
                text-blue-600 dark:text-blue-400
              "
            >
              <MapPin className="size-7" aria-hidden="true" />
            </div>

            <h2
              className="
                text-2xl font-bold tracking-tight
                sm:text-3xl
              "
            >
              Find services in your area
            </h2>

            <p
              className="
                mt-4 leading-relaxed
                text-muted-foreground
              "
            >
              Browse EcoLoop&apos;s active service areas to discover available
              collection locations before submitting a request.
            </p>

            <p
              className="
                mt-3 text-sm leading-relaxed
                text-muted-foreground
              "
            >
              Service coverage does not guarantee immediate pickup. Collection
              requests remain subject to approval and scheduling.
            </p>

            <Button asChild variant="outline" className="mt-7 rounded-xl">
              <Link href={ROUTES.public.serviceAreas}>
                Explore service areas
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </article>
        </div>
      </section>

      {/* ================================= */}
      {/* Platform Benefits */}
      {/* ================================= */}

      <section
        aria-labelledby="benefits-heading"
        className="
          border-y bg-muted/20
          py-16 sm:py-20
        "
      >
        <div
          className="
            mx-auto grid max-w-360
            items-center gap-10
            px-4 sm:px-6
            lg:grid-cols-[0.8fr_1.2fr]
            lg:gap-16 lg:px-8
          "
        >
          <div className="space-y-5">
            <span
              className="
                inline-flex rounded-full
                bg-primary/10 px-4 py-2
                text-xs font-semibold text-primary
              "
            >
              The EcoLoop experience
            </span>

            <h2
              id="benefits-heading"
              className="
                text-3xl font-bold tracking-tight
                sm:text-4xl lg:text-5xl
              "
            >
              Designed for a simpler, more sustainable experience.
            </h2>

            <p
              className="
                max-w-lg leading-relaxed
                text-muted-foreground
              "
            >
              EcoLoop brings collection management, service information and
              helpful recycling resources together in one application.
            </p>

            <Button asChild variant="outline" className="rounded-xl">
              <Link href={ROUTES.public.about}>
                Learn about EcoLoop
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {SERVICE_BENEFITS.map(({ icon: Icon, title, description }) => (
              <article
                key={title}
                className="
                    rounded-2xl border
                    bg-card p-6 shadow-sm
                  "
              >
                <div
                  className="
                      mb-4 flex size-11
                      items-center justify-center
                      rounded-xl bg-primary/10
                      text-primary
                    "
                >
                  <Icon className="size-5" aria-hidden="true" />
                </div>

                <h3 className="font-semibold">{title}</h3>

                <p
                  className="
                      mt-2 text-sm leading-relaxed
                      text-muted-foreground
                    "
                >
                  {description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================================= */}
      {/* Frequently Asked Questions */}
      {/* ================================= */}

      <FAQSection />

      {/* ================================= */}
      {/* Final Call to Action */}
      {/* ================================= */}

      <section
        aria-labelledby="services-cta-heading"
        className="py-12 sm:py-16"
      >
        <div
          className="
            mx-auto max-w-360
            px-4 sm:px-6 lg:px-8
          "
        >
          <div
            className="
              relative isolate overflow-hidden
              rounded-3xl bg-[#14532d]
              px-6 py-12 text-center
              text-white sm:px-10 sm:py-16
            "
          >
            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -right-20 -top-28 size-80
                rounded-full bg-white/5
              "
            />

            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -bottom-40 -left-24 size-100
                rounded-full bg-white/5
              "
            />

            <div
              className="
                relative mx-auto
                max-w-2xl space-y-6
              "
            >
              <div
                className="
                  mx-auto flex size-16
                  items-center justify-center
                  rounded-2xl bg-white/10
                "
              >
                <Leaf className="size-8 text-emerald-200" aria-hidden="true" />
              </div>

              <h2
                id="services-cta-heading"
                className="
                  text-3xl font-bold tracking-tight
                  sm:text-4xl lg:text-5xl
                "
              >
                Small actions. Lasting impact.
              </h2>

              <p
                className="
                  leading-relaxed
                  text-emerald-50/75
                "
              >
                Take the next step toward responsible waste management.
                Together, we can contribute to a cleaner and greener future.
              </p>

              <div
                className="
                  flex flex-wrap
                  justify-center gap-3
                "
              >
                <Button
                  asChild
                  size="lg"
                  className="
                    rounded-xl bg-white
                    text-emerald-950
                    hover:bg-emerald-50
                  "
                >
                  <Link href={ROUTES.customer.createRequest}>
                    Request a collection
                    <ArrowRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="
                    rounded-xl border-white/25
                    bg-transparent text-white
                    hover:bg-white/10
                    hover:text-white
                  "
                >
                  <Link href={ROUTES.public.contact}>Get assistance</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
