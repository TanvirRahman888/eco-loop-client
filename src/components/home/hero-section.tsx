
"use client";

import Link from "next/link";

import {
  Leaf,
  ArrowDown,
  Recycle,
  Truck,
  ShieldCheck,
} from "lucide-react";

import { motion } from "motion/react";

import { Button } from "@/components/ui/button";

import {
  CollectionCTA,
} from "@/components/home/collection-cta";

// =====================================
// Hero Highlights
// =====================================

const HERO_HIGHLIGHTS = [
  {
    icon: Truck,

    label: "Scheduled collection",
  },
  {
    icon: Recycle,

    label: "Responsible recycling",
  },
  {
    icon: ShieldCheck,

    label: "Collection tracking",
  },
] as const;

// =====================================
// Homepage Hero Section
// =====================================

export function HeroSection() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="
        relative isolate flex
        min-h-[680px] items-center
        overflow-hidden bg-emerald-950
        text-white lg:min-h-[720px]
      "
    >
      {/* Background Photograph */}

      <div
        aria-hidden="true"
        className="
          absolute inset-0 -z-20
          bg-[url('/images/home/hero-background.webp')]
          bg-cover bg-center bg-no-repeat
        "
      />

      {/* Contrast Overlay */}

      <div
        aria-hidden="true"
        className="
          absolute inset-0 -z-10
          bg-linear-to-r
          from-emerald-950/95
          via-emerald-950/75
          to-emerald-950/20
        "
      />

      {/* Hero Content */}

      <div
        className="
          mx-auto w-full max-w-360
          px-4 py-20 sm:px-6
          lg:px-8 lg:py-28
        "
      >
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
            ease: "easeOut",
          }}
          className="max-w-3xl space-y-7"
        >
          {/* Eyebrow */}

          <div
            className="
              inline-flex items-center gap-2
              rounded-full border
              border-emerald-300/30
              bg-white/10 px-4 py-2
              text-xs font-medium
              text-emerald-100
              backdrop-blur-md sm:text-sm
            "
          >
            <Leaf
              className="size-4 text-emerald-300"
              aria-hidden="true"
            />

            Smart Waste Collection & Recycling
          </div>

          {/* Main Heading */}

          <h1
            id="hero-heading"
            className="
              text-4xl font-bold
              leading-[1.1] tracking-tight
              sm:text-5xl md:text-6xl
              xl:text-7xl
            "
          >
            A cleaner today.

            <span className="mt-2 block text-emerald-300">
              A greener tomorrow.
            </span>
          </h1>

          {/* Description */}

          <p
            className="
              max-w-xl text-base
              leading-relaxed
              text-emerald-50/85
              sm:text-lg
            "
          >
            Schedule waste collection,
            track your requests, and
            contribute to responsible
            recycling with EcoLoop.
            Together, we can build
            cleaner communities.
          </p>

          {/* Primary Actions */}

          <div
            className="
              flex flex-col gap-3
              pt-2 sm:flex-row
              sm:items-center
            "
          >
            <CollectionCTA />

            <Button
              asChild
              variant="outline"
              className="
                h-12 rounded-xl
                border-white/40
                bg-white/10 px-6
                font-semibold text-white
                backdrop-blur-md
                hover:bg-white/20
                hover:text-white
              "
            >
              <Link href="/#waste-categories">
                Explore Services

                <ArrowDown
                  className="size-4"
                  aria-hidden="true"
                />
              </Link>
            </Button>
          </div>

          {/* Service Highlights */}

          <div
            className="
              flex flex-wrap gap-x-6
              gap-y-4 border-t
              border-white/15 pt-6
            "
          >
            {HERO_HIGHLIGHTS.map(
              ({ icon: Icon, label }) => (
                <div
                  key={label}
                  className="
                    flex items-center gap-2
                    text-xs text-emerald-100
                    sm:text-sm
                  "
                >
                  <Icon
                    className="size-5 text-emerald-300"
                    aria-hidden="true"
                  />

                  {label}
                </div>
              )
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
