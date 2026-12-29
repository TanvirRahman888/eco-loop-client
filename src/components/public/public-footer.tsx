
import Link from "next/link";

import {
  Leaf,
  ArrowUpRight,
  Recycle,
} from "lucide-react";

import { BRAND } from "@/config/brand";

import { ROUTES } from "@/config/routes";

// =====================================
// Footer Navigation
// =====================================


const FOOTER_GROUPS = [
  {
    title: "Explore",

    links: [
      {
        title: "Home",

        href: ROUTES.public.home,
      },
      {
        title: "Services",

        href: ROUTES.public.services,
      },
      {
        title: "Waste Categories",

        href: ROUTES.public.wasteCategories,
      },
      {
        title: "Service Areas",

        href: ROUTES.public.serviceAreas,
      },
    ],
  },
  {
    title: "Company",

    links: [
      {
        title: "About EcoLoop",

        href: ROUTES.public.about,
      },
      {
        title: "Contact Us",

        href: ROUTES.public.contact,
      },
    ],
  },
  {
    title: "Get Started",

    links: [
      {
        title: "Create an Account",

        href: ROUTES.auth.register,
      },
      {
        title: "Sign In",

        href: ROUTES.auth.login,
      },
    ],
  },
] as const;


// =====================================
// Public Website Footer
// =====================================

export function PublicFooter() {
  return (
    <footer
      className="
        relative overflow-hidden
        bg-emerald-950 text-white
      "
    >
      {/* Decorative Background */}

      <div
        className="
          pointer-events-none absolute
          -right-32 -top-32 size-96
          rounded-full bg-emerald-500/10
          blur-3xl
        "
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-360 px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}

        <div
          className="
            grid gap-10 py-14
            sm:grid-cols-2
            lg:grid-cols-[1.5fr_1fr_1fr_1fr]
            lg:py-16
          "
        >
          {/* Brand and Description */}

          <div className="space-y-5">
            <Link
              href={ROUTES.public.home}
              className="inline-flex items-center gap-3"
            >
              <span
                className="
                  flex size-11 items-center
                  justify-center rounded-xl
                  border border-white/20
                  bg-white/10
                "
              >
                <Leaf
                  className="size-6 text-emerald-300"
                  aria-hidden="true"
                />
              </span>

              <span className="text-2xl font-bold tracking-tight">
                {BRAND.name}
              </span>
            </Link>

            <p
              className="
                max-w-sm text-sm leading-relaxed
                text-emerald-100/75
              "
            >
              EcoLoop connects communities with
              responsible waste collection and
              recycling services to help build
              a cleaner and more sustainable future.
            </p>

            <div
              className="
                inline-flex items-center gap-2
                rounded-full border
                border-emerald-400/20
                bg-emerald-400/10 px-3 py-1.5
                text-xs font-medium
                text-emerald-200
              "
            >
              <Recycle
                className="size-4"
                aria-hidden="true"
              />

              Committed to sustainability
            </div>
          </div>

          {/* Footer Link Groups */}

          {FOOTER_GROUPS.map((group) => (
            <nav
              key={group.title}
              aria-label={`Footer ${group.title}`}
              className="space-y-4"
            >
              <h2 className="text-sm font-semibold text-white">
                {group.title}
              </h2>

              <ul className="space-y-3">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="
                        group inline-flex items-center
                        gap-1.5 text-sm
                        text-emerald-100/70
                        transition-colors
                        hover:text-emerald-300
                        focus-visible:outline-2
                        focus-visible:outline-emerald-300
                      "
                    >
                      {link.title}

                      <ArrowUpRight
                        className="
                          size-3 opacity-0
                          transition-opacity
                          group-hover:opacity-100
                          group-focus-visible:opacity-100
                        "
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* Footer Bottom */}

        <div
          className="
            flex flex-col items-center
            justify-between gap-3
            border-t border-white/10
            py-6 text-center text-xs
            text-emerald-100/65
            sm:flex-row sm:text-left
          "
        >
          <p>
            © {BRAND.name}. All rights reserved.
          </p>

          <p className="flex items-center gap-2">
            <Leaf
              className="size-3.5 text-emerald-300"
              aria-hidden="true"
            />

            {BRAND.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
