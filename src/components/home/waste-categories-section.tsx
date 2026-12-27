
"use client";

import Link from "next/link";

import {
  ArrowRight,
  Recycle,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  WasteCategoryCard,
} from "@/components/home/waste-category-card";

import {
  ResourceLoading,
  ResourceError,
  ResourceEmpty,
  ResourceRefresh,
} from "@/components/home/resource-section-state";

import {
  useWasteCategories,
} from "@/hooks/queries/use-resources";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import { ROUTES } from "@/config/routes";

import type {
  WasteCategoryListQuery,
} from "@/types/waste-category";

// =====================================
// Homepage Category Query
// =====================================

const HOMEPAGE_CATEGORY_QUERY:
  WasteCategoryListQuery = {
    page: 1,

    limit: 6,

    sortBy: "name",

    sortOrder: "asc",
  };

// =====================================
// Waste Categories Section
// =====================================

export function WasteCategoriesSection() {
  const query =
    useWasteCategories(
      HOMEPAGE_CATEGORY_QUERY
    );

  const state =
    resolveQueryState(query, {
      isEmpty: (data) =>
        data.items.length === 0,
    });

  function retry() {
    void query.refetch();
  }

  return (
    <section
      id="waste-categories"
      aria-labelledby="waste-categories-heading"
      className="
        scroll-mt-24 bg-background
        py-16 sm:py-20 lg:py-24
      "
    >
      <div
        className="
          mx-auto max-w-360
          space-y-10 px-4
          sm:px-6 lg:px-8
        "
      >
        {/* Section Heading */}

        <div
          className="
            flex flex-col gap-5
            sm:flex-row sm:items-end
            sm:justify-between
          "
        >
          <div className="max-w-2xl space-y-3">
            <div
              className="
                inline-flex items-center gap-2
                rounded-full bg-primary/10
                px-3 py-1.5 text-xs
                font-semibold text-primary
              "
            >
              <Recycle
                className="size-4"
                aria-hidden="true"
              />

              Responsible Recycling
            </div>

            <h2
              id="waste-categories-heading"
              className="
                text-3xl font-bold
                tracking-tight sm:text-4xl
                lg:text-5xl
              "
            >
              Explore waste categories
            </h2>

            <p
              className="
                max-w-xl text-sm
                leading-relaxed
                text-muted-foreground
                sm:text-base
              "
            >
              Discover the different materials
              EcoLoop collects and helps
              process responsibly.
            </p>
          </div>

          <Button
            asChild
            variant="outline"
            className="
              w-fit shrink-0 rounded-xl
            "
          >
            <Link
              href={
                ROUTES.public.wasteCategories
              }
            >
              View All Categories

              <ArrowRight
                className="size-4"
                aria-hidden="true"
              />
            </Link>
          </Button>
        </div>

        {/* Initial Loading */}

        {state.status === "loading" && (
          <ResourceLoading
            count={6}
            withImage
          />
        )}

        {/* Paused Request */}

        {state.status === "pending" && (
          <ResourceEmpty
            title="Waiting for connection"
            description="Waste categories will load when a connection becomes available."
          />
        )}

        {/* API Error */}

        {state.status === "error" && (
          <ResourceError
            title="Unable to load waste categories"
            message={state.message}
            onRetry={retry}
            isRetrying={!state.canRetry}
          />
        )}

        {/* Empty Resources */}

        {state.status === "empty" && (
          <ResourceEmpty
            title="No waste categories available"
            description="Collection categories will appear here when they become available."
          />
        )}

        {/* Successfully Loaded Data */}

        {state.status === "success" && (
          <div className="space-y-4">
            <ResourceRefresh
              isRefreshing={
                state.isRefreshing
              }
              error={
                state.refreshError
              }
              onRetry={retry}
            />

            {state.data.items.length > 0 ? (
              <div
                className="
                  grid gap-5
                  sm:grid-cols-2
                  lg:grid-cols-3
                "
              >
                {state.data.items.map(
                  (category) => (
                    <WasteCategoryCard
                      key={category._id}
                      category={category}
                    />
                  )
                )}
              </div>
            ) : (
              <ResourceEmpty
                title="No categories available"
                description="No waste categories were returned by the collection service."
              />
            )}
          </div>
        )}
      </div>
    </section>
  );
}
