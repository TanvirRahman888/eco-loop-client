import Link from "next/link";

import { MessageCircleQuestion, ArrowRight } from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

import { Button } from "@/components/ui/button";

import { ROUTES } from "@/config/routes";

// =====================================
// Frequently Asked Questions
// =====================================

const FAQ_ITEMS = [
  {
    id: "request-collection",

    question: "How do I request waste collection?",

    answer:
      "Create an EcoLoop customer account and sign in. Choose the new collection request option, select your waste categories, provide estimated quantities, and enter your preferred pickup details. Submit the request for review.",
  },
  {
    id: "accepted-waste",

    question: "What types of waste can I submit?",

    answer:
      "EcoLoop accepts waste according to the active categories listed on the website. Each category provides a description, examples, and its collection rate. Review these categories before submitting your request.",
  },
  {
    id: "collection-fee",

    question: "How is the collection fee calculated?",

    answer:
      "The estimated fee is calculated using your selected waste categories, their collection rates, and estimated weights. After collection, the actual weights are recorded and the final fee is confirmed before payment.",
  },
  {
    id: "service-coverage",

    question: "Is EcoLoop available in my area?",

    answer:
      "Visit the Service Areas page to explore the currently active collection locations. You can select an available service area when submitting a collection request.",
  },
  {
    id: "track-request",

    question: "Can I track my collection request?",

    answer:
      "Yes. Your customer dashboard provides access to your collection requests and their progress, including approval, scheduling, collection, payment, recycling, and completion.",
  },
  {
    id: "cancel-request",

    question: "Can I cancel a collection request?",

    answer:
      "Cancellation depends on the current status of your request. Open the request details in your dashboard to check whether cancellation is available.",
  },
  {
    id: "account-required",

    question: "Do I need an account to use EcoLoop?",

    answer:
      "You can browse public waste categories and service areas without an account. An authenticated customer account is required to submit collection requests, manage payments, and track collection progress.",
  },
  {
    id: "payment",

    question: "When do I pay for my collection?",

    answer:
      "Payment becomes available after the collection operator records the actual collected waste and confirms the final collection fee. Follow the payment instructions provided in your customer dashboard.",
  },
] as const;

// =====================================
// FAQ Section
// =====================================

interface FAQSectionProps {
  showContactLink?: boolean;
}

export function FAQSection({ showContactLink = true }: FAQSectionProps) {
  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="
        scroll-mt-24 bg-muted/30
        py-16 sm:py-20 lg:py-24
      "
    >
      <div className="mx-auto max-w-360 px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          {/* Section Introduction */}

          <div className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div
              className="
                flex size-14 items-center
                justify-center rounded-2xl
                bg-primary/10 text-primary
              "
            >
              <MessageCircleQuestion className="size-7" aria-hidden="true" />
            </div>

            <span className="inline-flex rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
              Help & Information
            </span>

            <h2
              id="faq-heading"
              className="text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            >
              Frequently asked
              <span className="block text-primary">questions</span>
            </h2>

            <p className="max-w-md text-base leading-relaxed text-muted-foreground">
              Find helpful information about waste collection, scheduling,
              service coverage, and using your EcoLoop account.
            </p>

            {showContactLink && (
              <Button asChild variant="outline" className="rounded-xl">
                <Link href={ROUTES.public.contact}>
                  Contact Us
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </Button>
            )}
          </div>

          {/* FAQ Accordion */}

          <Accordion
            type="single"
            collapsible
            defaultValue="request-collection"
            className="w-full space-y-3"
          >
            {FAQ_ITEMS.map((item) => (
              <AccordionItem
                key={item.id}
                value={item.id}
                className="
                  overflow-hidden rounded-xl
                  border bg-card px-5
                  last:border-b
                  data-[state=open]:border-primary/30
                  sm:px-6
                "
              >
                <AccordionTrigger
                  className="
                    py-5 text-left text-sm
                    font-semibold leading-relaxed
                    hover:text-primary
                    hover:no-underline
                    sm:text-base
                  "
                >
                  {item.question}
                </AccordionTrigger>

                <AccordionContent
                  className="
                    pb-5 text-sm
                    leading-relaxed
                    text-muted-foreground
                  "
                >
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
}
