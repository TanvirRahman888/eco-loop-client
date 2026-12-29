
import Link from "next/link";

import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Bot,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  CreditCard,
  Headphones,
  Home,
  Leaf,
  MapPin,
  MessageCircle,
  MessageCircleQuestion,
  Recycle,
  Settings,
  ShieldCheck,
  Sparkles,
  UserRound,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  FAQSection,
} from "@/components/home/faq-section";

import {
  CollectionCTA,
} from "@/components/home/collection-cta";

import { ROUTES } from "@/config/routes";

import {
  createPublicMetadata,
} from "@/lib/public-metadata";

// =====================================
// Page Metadata
// =====================================

export const metadata = createPublicMetadata({
  title: "Contact & Support",

  description:
    "Find helpful resources, waste collection guidance, AI-powered assistance, service coverage and frequently asked questions on EcoLoop.",

  pathname: "/contact",
});

// =====================================
// Support Topics
// =====================================

const SUPPORT_TOPICS = [
  {
    icon: Recycle,

    title: "Waste collection",

    description:
      "Explore accepted waste categories, recycling information and current collection rates.",

    href: ROUTES.public.wasteCategories,

    action: "Explore Waste Categories",

    color:
      "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
  },

  {
    icon: MapPin,

    title: "Service coverage",

    description:
      "Discover available collection locations and check whether EcoLoop operates in your area.",

    href: ROUTES.public.serviceAreas,

    action: "Explore Service Areas",

    color:
      "bg-blue-500/10 text-blue-600 dark:text-blue-400",
  },

  {
    icon: UserRound,

    title: "Account support",

    description:
      "Access your account, review collection requests and manage your personal information.",

    href: ROUTES.auth.login,

    action: "Access Your Account",

    color:
      "bg-violet-500/10 text-violet-600 dark:text-violet-400",
  },
] as const;

// =====================================
// Quick Assistance
// =====================================

const QUICK_ASSISTANCE = [
  {
    icon: ClipboardList,

    title: "Collection requests",

    description:
      "Create and track your waste collection requests.",

    href: ROUTES.customer.requests,
  },

  {
    icon: CreditCard,

    title: "Payments and fees",

    description:
      "Review collection fees and payment information.",

    href: ROUTES.customer.payments,
  },

  {
    icon: Bell,

    title: "Notifications",

    description:
      "Stay informed about your collection progress.",

    href: ROUTES.customer.notifications,
  },

  {
    icon: Settings,

    title: "Account settings",

    description:
      "Manage your customer profile and account details.",

    href: ROUTES.customer.profile,
  },
] as const;

// =====================================
// AI Assistant Features
// =====================================

const AI_FEATURES = [
  "Waste sorting and recycling guidance",

  "Collection request assistance",

  "Payment and service information",

  "English and Bangla conversations",
];

// =====================================
// Contact Page
// =====================================

export default function ContactPage() {
  return (
    <>
      {/* ================================= */}
      {/* Hero Section */}
      {/* ================================= */}

      <section
        aria-labelledby="contact-heading"
        className="
          relative isolate overflow-hidden
          bg-[#0d3926] text-white
        "
      >
        {/* Decorative Background */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -right-32 -top-48 size-150
            rounded-full bg-emerald-400/10
            blur-3xl
          "
        />

        <div
          aria-hidden="true"
          className="
            pointer-events-none absolute
            -bottom-40 -left-32 size-100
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
                flex items-center gap-1.5
                transition-colors
                hover:text-white
              "
            >
              <Home
                className="size-4"
                aria-hidden="true"
              />

              Home
            </Link>

            <ChevronRight
              className="size-3.5"
              aria-hidden="true"
            />

            <span
              aria-current="page"
              className="text-white"
            >
              Contact & Support
            </span>
          </nav>

          <div
            className="
              grid items-center gap-12
              lg:grid-cols-[1.1fr_0.9fr]
              lg:gap-20
            "
          >
            {/* Hero Content */}

            <div className="space-y-6">
              <span
                className="
                  inline-flex items-center
                  gap-2 rounded-full
                  border border-white/15
                  bg-white/10 px-4 py-2
                  text-xs font-semibold
                  text-emerald-200
                "
              >
                <Headphones
                  className="size-4"
                  aria-hidden="true"
                />

                We&apos;re here to help
              </span>

              <h1
                id="contact-heading"
                className="
                  max-w-3xl text-4xl
                  font-bold leading-tight
                  tracking-tight sm:text-5xl
                  lg:text-6xl xl:text-7xl
                "
              >
                How can we help

                <span
                  className="
                    block text-emerald-300
                  "
                >
                  you today?
                </span>
              </h1>

              <p
                className="
                  max-w-xl text-base
                  leading-relaxed
                  text-emerald-50/75
                  sm:text-lg
                "
              >
                Find the answers, guidance and
                resources you need to manage
                your waste responsibly and
                make the most of EcoLoop.
              </p>

              <div
                className="
                  flex flex-wrap gap-3 pt-2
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
                  <Link href="#support-topics">
                    Explore support

                    <ArrowRight
                      className="size-4"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>

                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="
                    rounded-xl
                    border-white/25
                    bg-transparent text-white
                    hover:bg-white/10
                    hover:text-white
                  "
                >
                  <Link href="#faq">
                    Browse FAQs
                  </Link>
                </Button>
              </div>

              <div
                className="
                  flex flex-wrap items-center
                  gap-x-6 gap-y-3 pt-4
                  text-sm text-emerald-100/75
                "
              >
                <span
                  className="
                    inline-flex items-center
                    gap-2
                  "
                >
                  <ShieldCheck
                    className="size-4"
                    aria-hidden="true"
                  />

                  Secure account access
                </span>

                <span
                  className="
                    inline-flex items-center
                    gap-2
                  "
                >
                  <Sparkles
                    className="size-4"
                    aria-hidden="true"
                  />

                  AI-powered guidance
                </span>
              </div>
            </div>

            {/* Hero Illustration */}

            <div
              aria-hidden="true"
              className="
                relative mx-auto flex
                aspect-square w-full
                max-w-100 items-center
                justify-center
              "
            >
              <div
                className="
                  absolute inset-0
                  rounded-full
                  border border-white/10
                "
              />

              <div
                className="
                  absolute inset-8
                  rounded-full
                  border border-white/10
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
                  relative flex size-44
                  items-center justify-center
                  rounded-[2.5rem]
                  border border-white/20
                  bg-white/10 shadow-2xl
                  backdrop-blur-md
                  sm:size-56
                "
              >
                <MessageCircle
                  className="
                    size-24 text-emerald-200
                    sm:size-32
                  "
                  strokeWidth={1.4}
                />
              </div>

              <div
                className="
                  absolute right-2 top-12
                  flex size-16 items-center
                  justify-center rounded-2xl
                  border border-white/15
                  bg-emerald-500/20
                  shadow-xl backdrop-blur-md
                  sm:right-8
                "
              >
                <Headphones
                  className="
                    size-8 text-emerald-200
                  "
                />
              </div>

              <div
                className="
                  absolute bottom-12 left-2
                  flex size-16 items-center
                  justify-center rounded-2xl
                  border border-white/15
                  bg-emerald-500/20
                  shadow-xl backdrop-blur-md
                  sm:left-8
                "
              >
                <Bot
                  className="
                    size-8 text-emerald-200
                  "
                />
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
                <CheckCircle2
                  className="size-7"
                />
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
      {/* Support Topics */}
      {/* ================================= */}

      <section
        id="support-topics"
        aria-labelledby="support-heading"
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
                text-xs font-semibold
                text-primary
              "
            >
              Support center
            </span>

            <h2
              id="support-heading"
              className="
                text-3xl font-bold
                tracking-tight
                sm:text-4xl lg:text-5xl
              "
            >
              Find the right assistance
            </h2>

            <p
              className="
                leading-relaxed
                text-muted-foreground
              "
            >
              Everything you need to manage
              your waste collection journey
              with confidence.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {SUPPORT_TOPICS.map(
              ({
                icon: Icon,
                title,
                description,
                href,
                action,
                color,
              }) => (
                <article
                  key={title}
                  className="
                    group flex h-full
                    flex-col rounded-3xl
                    border bg-card p-6
                    shadow-sm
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
                      items-center
                      justify-center
                      rounded-2xl
                      ${color}
                    `}
                  >
                    <Icon
                      className="size-7"
                      aria-hidden="true"
                    />
                  </div>

                  <h3
                    className="
                      text-xl font-bold
                      tracking-tight
                    "
                  >
                    {title}
                  </h3>

                  <p
                    className="
                      mt-3 text-sm
                      leading-relaxed
                      text-muted-foreground
                    "
                  >
                    {description}
                  </p>

                  <div className="mt-auto pt-8">
                    <Link
                      href={href}
                      className="
                        inline-flex items-center
                        gap-2 text-sm
                        font-semibold
                        text-primary
                        hover:underline
                        underline-offset-4
                      "
                    >
                      {action}

                      <ArrowUpRight
                        className="
                          size-4
                          transition-transform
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
        </div>
      </section>

      {/* ================================= */}
      {/* AI Assistant Section */}
      {/* ================================= */}

      <section
        aria-labelledby="ai-support-heading"
        className="pb-16 sm:pb-24"
      >
        <div
          className="
            mx-auto max-w-360
            px-4 sm:px-6 lg:px-8
          "
        >
          <div
            className="
              relative overflow-hidden
              rounded-3xl border
              border-primary/15
              bg-linear-to-br
              from-primary/10
              via-card to-card
              p-6 sm:p-10 lg:p-14
            "
          >
            <div
              aria-hidden="true"
              className="
                pointer-events-none absolute
                -right-24 -top-24 size-80
                rounded-full bg-primary/10
                blur-3xl
              "
            />

            <div
              className="
                relative grid items-center
                gap-10 lg:grid-cols-2
                lg:gap-16
              "
            >
              {/* AI Information */}

              <div className="space-y-6">
                <div
                  className="
                    flex size-16 items-center
                    justify-center rounded-2xl
                    bg-primary
                    text-primary-foreground
                    shadow-lg
                  "
                >
                  <Bot
                    className="size-9"
                    aria-hidden="true"
                  />
                </div>

                <span
                  className="
                    inline-flex items-center
                    gap-2 rounded-full
                    bg-primary/10 px-3 py-1.5
                    text-xs font-semibold
                    text-primary
                  "
                >
                  <Sparkles
                    className="size-3.5"
                    aria-hidden="true"
                  />

                  Smart assistance
                </span>

                <h2
                  id="ai-support-heading"
                  className="
                    text-3xl font-bold
                    tracking-tight
                    sm:text-4xl lg:text-5xl
                  "
                >
                  Meet your EcoLoop

                  <span
                    className="
                      block text-primary
                    "
                  >
                    AI Assistant
                  </span>
                </h2>

                <p
                  className="
                    leading-relaxed
                    text-muted-foreground
                  "
                >
                  Need help understanding waste
                  collection or recycling?
                  Get AI-powered guidance directly
                  from your customer dashboard.
                </p>

                <ul className="space-y-3">
                  {AI_FEATURES.map((feature) => (
                    <li
                      key={feature}
                      className="
                        flex items-start gap-3
                        text-sm
                      "
                    >
                      <CheckCircle2
                        className="
                          mt-0.5 size-5
                          shrink-0 text-primary
                        "
                        aria-hidden="true"
                      />

                      {feature}
                    </li>
                  ))}
                </ul>

                <Button
                  asChild
                  size="lg"
                  className="rounded-xl"
                >
                  <Link
                    href={ROUTES.customer.dashboard}
                  >
                    Access AI Assistant

                    <ArrowRight
                      className="size-4"
                      aria-hidden="true"
                    />
                  </Link>
                </Button>

                <p
                  className="
                    text-xs
                    text-muted-foreground
                  "
                >
                  A customer account is required.
                  AI-generated answers may contain
                  mistakes.
                </p>
              </div>

              {/* Illustrative Chat Preview */}

              <div
                className="
                  mx-auto w-full max-w-lg
                  overflow-hidden
                  rounded-3xl border
                  bg-background shadow-xl
                "
              >
                <div
                  className="
                    flex items-center gap-3
                    bg-primary px-5 py-4
                    text-primary-foreground
                  "
                >
                  <div
                    className="
                      flex size-11 items-center
                      justify-center rounded-xl
                      bg-white/15
                    "
                  >
                    <Bot
                      className="size-6"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="font-semibold">
                      EcoLoop AI Assistant
                    </p>

                    <p className="text-xs opacity-80">
                      Example conversation
                    </p>
                  </div>

                  <Sparkles
                    className="size-5"
                    aria-hidden="true"
                  />
                </div>

                <div
                  className="
                    space-y-5 bg-muted/20
                    p-5 sm:p-6
                  "
                >
                  <div
                    className="
                      flex items-start gap-3
                    "
                  >
                    <div
                      className="
                        flex size-8 shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        bg-primary/10
                        text-primary
                      "
                    >
                      <Bot
                        className="size-4"
                        aria-hidden="true"
                      />
                    </div>

                    <div
                      className="
                        rounded-2xl
                        rounded-tl-sm
                        border bg-card p-3
                        text-sm leading-relaxed
                      "
                    >
                      Hello! I&apos;m your EcoLoop
                      AI Assistant. How can I
                      help you today?
                    </div>
                  </div>

                  <div
                    className="
                      flex justify-end
                    "
                  >
                    <div
                      className="
                        max-w-[85%]
                        rounded-2xl
                        rounded-tr-sm
                        bg-primary p-3
                        text-sm
                        text-primary-foreground
                      "
                    >
                      How do I request
                      waste collection?
                    </div>
                  </div>

                  <div
                    className="
                      flex items-start gap-3
                    "
                  >
                    <div
                      className="
                        flex size-8 shrink-0
                        items-center
                        justify-center
                        rounded-xl
                        bg-primary/10
                        text-primary
                      "
                    >
                      <Bot
                        className="size-4"
                        aria-hidden="true"
                      />
                    </div>

                    <div
                      className="
                        space-y-3 rounded-2xl
                        rounded-tl-sm
                        border bg-card p-4
                        text-sm leading-relaxed
                      "
                    >
                      <p>
                        Open your customer
                        dashboard and create
                        a new collection
                        request.
                      </p>

                      <p>
                        Select waste categories,
                        enter estimated weights
                        and provide your
                        preferred pickup details.
                      </p>

                      <Link
                        href={
                          ROUTES.customer.createRequest
                        }
                        className="
                          inline-flex
                          items-center gap-1.5
                          font-medium
                          text-primary underline
                          underline-offset-4
                        "
                      >
                        Create collection request

                        <ArrowUpRight
                          className="size-3.5"
                          aria-hidden="true"
                        />
                      </Link>
                    </div>
                  </div>
                </div>

                <div
                  className="
                    border-t bg-background
                    p-4 text-center
                    text-xs
                    text-muted-foreground
                  "
                >
                  Illustrative preview.
                  Open your customer dashboard
                  to start a conversation.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================= */}
      {/* Quick Assistance */}
      {/* ================================= */}

      <section
        aria-labelledby="quick-assistance-heading"
        className="
          border-y bg-muted/20
          py-16 sm:py-20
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
              grid gap-10
              lg:grid-cols-[0.8fr_1.2fr]
              lg:gap-16
            "
          >
            <div className="space-y-5">
              <div
                className="
                  flex size-14 items-center
                  justify-center rounded-2xl
                  bg-primary/10 text-primary
                "
              >
                <Headphones
                  className="size-7"
                  aria-hidden="true"
                />
              </div>

              <span
                className="
                  inline-flex rounded-full
                  bg-primary/10 px-3 py-1.5
                  text-xs font-semibold
                  text-primary
                "
              >
                Customer resources
              </span>

              <h2
                id="quick-assistance-heading"
                className="
                  text-3xl font-bold
                  tracking-tight
                  sm:text-4xl lg:text-5xl
                "
              >
                Quick access to
                essential services
              </h2>

              <p
                className="
                  max-w-md leading-relaxed
                  text-muted-foreground
                "
              >
                Manage your requests, payments,
                notifications and account
                information from one convenient
                place.
              </p>

              <Button
                asChild
                variant="outline"
                className="rounded-xl"
              >
                <Link
                  href={ROUTES.customer.dashboard}
                >
                  Customer dashboard

                  <ArrowRight
                    className="size-4"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {QUICK_ASSISTANCE.map(
                ({
                  icon: Icon,
                  title,
                  description,
                  href,
                }) => (
                  <Link
                    key={title}
                    href={href}
                    className="
                      group flex flex-col
                      gap-4 rounded-2xl
                      border bg-card p-6
                      shadow-sm
                      transition-all
                      hover:border-primary/40
                      hover:shadow-md
                      focus-visible:outline-none
                      focus-visible:ring-2
                      focus-visible:ring-ring
                    "
                  >
                    <div
                      className="
                        flex items-center
                        justify-between
                      "
                    >
                      <div
                        className="
                          flex size-11
                          items-center
                          justify-center
                          rounded-xl
                          bg-primary/10
                          text-primary
                        "
                      >
                        <Icon
                          className="size-5"
                          aria-hidden="true"
                        />
                      </div>

                      <ArrowUpRight
                        className="
                          size-4
                          text-muted-foreground
                          transition-colors
                          group-hover:text-primary
                        "
                        aria-hidden="true"
                      />
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-semibold">
                        {title}
                      </h3>

                      <p
                        className="
                          text-sm
                          leading-relaxed
                          text-muted-foreground
                        "
                      >
                        {description}
                      </p>
                    </div>
                  </Link>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ================================= */}
      {/* Collection and Direct Assistance */}
      {/* ================================= */}

      <section
        aria-label="Additional assistance"
        className="py-16 sm:py-20"
      >
        <div
          className="
            mx-auto grid max-w-360
            gap-6 px-4 sm:px-6
            lg:grid-cols-2 lg:px-8
          "
        >
          <article
            className="
              rounded-3xl border
              bg-primary/5 p-6 sm:p-10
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
              <ClipboardList
                className="size-7"
                aria-hidden="true"
              />
            </div>

            <h2
              className="
                text-2xl font-bold
                tracking-tight
              "
            >
              Ready to request a collection?
            </h2>

            <p
              className="
                mb-7 mt-4 leading-relaxed
                text-muted-foreground
              "
            >
              Start your next waste collection
              request by selecting your waste
              categories and providing your
              preferred pickup details.
            </p>

            <CollectionCTA />
          </article>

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
                rounded-2xl bg-primary/10
                text-primary
              "
            >
              <MessageCircleQuestion
                className="size-7"
                aria-hidden="true"
              />
            </div>

            <h2
              className="
                text-2xl font-bold
                tracking-tight
              "
            >
              Still have questions?
            </h2>

            <p
              className="
                mt-4 leading-relaxed
                text-muted-foreground
              "
            >
              Explore our frequently asked
              questions or use the EcoLoop AI
              Assistant from your customer
              dashboard.
            </p>

            <p
              className="
                mt-3 text-sm
                text-muted-foreground
              "
            >
              Direct support contact details
              are not currently published.
            </p>

            <Button
              asChild
              variant="outline"
              className="mt-7 rounded-xl"
            >
              <Link href="#faq">
                Explore help articles

                <ArrowRight
                  className="size-4"
                  aria-hidden="true"
                />
              </Link>
            </Button>
          </article>
        </div>
      </section>

      {/* ================================= */}
      {/* FAQ Section */}
      {/* ================================= */}

      <FAQSection showContactLink={false} />

      {/* ================================= */}
      {/* Sustainability Banner */}
      {/* ================================= */}

      <section
        aria-labelledby="contact-cta-heading"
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
                max-w-2xl space-y-5
              "
            >
              <div
                className="
                  mx-auto flex size-16
                  items-center justify-center
                  rounded-2xl bg-white/10
                "
              >
                <Leaf
                  className="
                    size-8 text-emerald-200
                  "
                  aria-hidden="true"
                />
              </div>

              <h2
                id="contact-cta-heading"
                className="
                  text-3xl font-bold
                  tracking-tight sm:text-4xl
                "
              >
                Together for a cleaner tomorrow.
              </h2>

              <p
                className="
                  leading-relaxed
                  text-emerald-50/75
                "
              >
                Every responsible action
                makes a difference. Start
                your sustainable waste
                management journey with EcoLoop.
              </p>

              <Button
                asChild
                size="lg"
                className="
                  mt-2 rounded-xl
                  bg-white text-emerald-950
                  hover:bg-emerald-50
                "
              >
                <Link
                  href={ROUTES.public.wasteCategories}
                >
                  Explore EcoLoop

                  <ArrowRight
                    className="size-4"
                    aria-hidden="true"
                  />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
