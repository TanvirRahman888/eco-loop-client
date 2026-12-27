
import Link from "next/link";

import {
  MapPin,
  Recycle,
  UserRound,
  ArrowRight,
  MessageCircleQuestion,
  ClipboardList,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  PublicPageHeader,
} from "@/components/public/public-page-header";

import {
  FAQSection,
} from "@/components/home/faq-section";

import {
  CollectionCTA,
} from "@/components/home/collection-cta";

import { ROUTES } from "@/config/routes";
import { createPublicMetadata } from "@/lib/public-metadata";

// =====================================
// Page Metadata
// =====================================

export const metadata = createPublicMetadata({
  title: "Contact & Support",

  description:
    "Find information about EcoLoop collection services, account access, waste categories, service coverage and frequently asked questions.",

  pathname: "/contact",
});

// =====================================
// Support Topics
// =====================================

const SUPPORT_TOPICS = [
  {
    icon: Recycle,

    title: "Waste collection information",

    description:
      "Explore accepted waste categories, common examples and current collection rates.",

    href: ROUTES.public.wasteCategories,

    action: "View Waste Categories",
  },

  {
    icon: MapPin,

    title: "Service availability",

    description:
      "Discover available collection locations and check coverage in your city.",

    href: ROUTES.public.serviceAreas,

    action: "Explore Service Areas",
  },

  {
    icon: UserRound,

    title: "Account and request assistance",

    description:
      "Sign in to access your account, review collection requests and manage available account features.",

    href: ROUTES.auth.login,

    action: "Access Your Account",
  },
] as const;

// =====================================
// Contact Page
// =====================================

export default function ContactPage() {
  return (
    <>
      <PublicPageHeader
        title="Contact & Support"
        eyebrow="We're Here to Help"
        description="Find guidance about EcoLoop services, collection requests, account access and available waste collection locations."
      />

      {/* Support Topics */}

      <section
        aria-labelledby="support-heading"
        className="py-16 sm:py-20"
      >
        <div className="mx-auto max-w-360 space-y-10 px-4 sm:px-6 lg:px-8">

          <div className="mx-auto max-w-2xl space-y-3 text-center">
            <h2
              id="support-heading"
              className="text-3xl font-bold tracking-tight sm:text-4xl"
            >
              How can we help?
            </h2>

            <p className="text-muted-foreground">
              Choose the topic that best matches
              the information you need.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {SUPPORT_TOPICS.map(
              ({
                icon: Icon,
                title,
                description,
                href,
                action,
              }) => (
                <article
                  key={title}
                  className="flex h-full flex-col rounded-2xl border bg-card p-6 shadow-sm"
                >
                  <div className="mb-5 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <Icon
                      className="size-7"
                      aria-hidden="true"
                    />
                  </div>

                  <h3 className="text-lg font-bold">
                    {title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {description}
                  </p>

                  <div className="mt-auto pt-6">
                    <Button
                      asChild
                      variant="outline"
                      className="w-full rounded-xl"
                    >
                      <Link href={href}>
                        {action}

                        <ArrowRight
                          className="size-4"
                          aria-hidden="true"
                        />
                      </Link>
                    </Button>
                  </div>
                </article>
              )
            )}
          </div>

          {/* Request Assistance */}

          <div className="grid gap-5 lg:grid-cols-2">

            <article className="rounded-2xl border bg-primary/5 p-6 sm:p-8">
              <ClipboardList
                className="mb-4 size-8 text-primary"
                aria-hidden="true"
              />

              <h3 className="text-xl font-bold">
                Need a waste collection?
              </h3>

              <p className="mb-6 mt-3 text-sm leading-relaxed text-muted-foreground">
                Submit a collection request using your
                customer account. You can provide your
                waste information and preferred pickup
                details.
              </p>

              <CollectionCTA />
            </article>

            <article className="rounded-2xl border bg-card p-6 sm:p-8">
              <MessageCircleQuestion
                className="mb-4 size-8 text-primary"
                aria-hidden="true"
              />

              <h3 className="text-xl font-bold">
                Direct support
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Direct support contact details are not
                currently published. In the meantime,
                use your dashboard and the frequently
                asked questions below to find available
                service information.
              </p>
            </article>
          </div>
        </div>
      </section>

      <FAQSection showContactLink={false} />
    </>
  );
}