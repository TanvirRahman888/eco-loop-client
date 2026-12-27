
"use client";

import Link from "next/link";

import {
  ArrowRight,
  MapPin,
} from "lucide-react";

import { Button } from "@/components/ui/button";

import {
  ServiceAreaCard,
} from "@/components/home/service-area-card";

import {
  ResourceLoading,
  ResourceError,
  ResourceEmpty,
  ResourceRefresh,
} from "@/components/home/resource-section-state";

import {
  useServiceAreas,
} from "@/hooks/queries/use-resources";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import { ROUTES } from "@/config/routes";

import type {
  ServiceAreaListQuery,
} from "@/types/service-area";

// =====================================
// Homepage Service Area Query
// =====================================

const HOMEPAGE_SERVICE_AREA_QUERY:
  ServiceAreaListQuery = {
    page: 1,

    limit: 6,

    sortBy: "name",

    sortOrder: "asc",
  };

// =====================================
// Service Areas Section
// =====================================

export function ServiceAreasSection() {
  const query =
    useServiceAreas(
      HOMEPAGE_SERVICE_AREA_QUERY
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
      id="service-areas"
      aria-labelledby="service-areas-heading"
      className="
        relative isolate scroll-mt-24
        overflow-hidden bg-muted/40
        py-16 sm:py-20 lg:py-24
      "
    >
      {/* Decorative Background */}

      <div
        className="
          pointer-events-none absolute
          -right-40 -top-40 -z-10
          size-96 rounded-full
          bg-primary/5 blur-3xl
        "
        aria-hidden="true"
      />

      <div
        className="
          mx-auto max-w-360
          space-y-10 px-4
          sm:px-6 lg:px-8
        "
      >
        {/* Section Heading */}

        <div className="mx-auto max-w-2xl space-y-4 text-center">
          <div
            className="
              inline-flex items-center gap-2
              rounded-full bg-primary/10
              px-3 py-1.5 text-xs
              font-semibold text-primary
            "
          >
            <MapPin
              className="size-4"
              aria-hidden="true"
            />

            Collection Coverage
          </div>

          <h2
            id="service-areas-heading"
            className="
              text-3xl font-bold
              tracking-tight
              sm:text-4xl lg:text-5xl
            "
          >
            Find your service area
          </h2>

          <p
            className="
              text-sm leading-relaxed
              text-muted-foreground
              sm:text-base
            "
          >
            Explore the locations where
            EcoLoop provides waste collection
            services and discover whether
            collection is available in your area.
          </p>
        </div>

        {/* Loading */}

        {state.status === "loading" && (
          <ResourceLoading count={6} />
        )}

        {/* Paused Request */}

        {state.status === "pending" && (
          <ResourceEmpty
            title="Waiting for connection"
            description="Available service areas will load when a connection becomes available."
          />
        )}

        {/* API Error */}

        {state.status === "error" && (
          <ResourceError
            title="Unable to load service areas"
            message={state.message}
            onRetry={retry}
            isRetrying={!state.canRetry}
          />
        )}

        {/* Empty State */}

        {state.status === "empty" && (
          <ResourceEmpty
            title="No service areas available"
            description="Available collection locations will appear here as they are added."
          />
        )}

        {/* Dynamic Service Area Cards */}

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
                  (area) => (
                    <ServiceAreaCard
                      key={area._id}
                      area={area}
                    />
                  )
                )}
              </div>
            ) : (
              <ResourceEmpty
                title="No service areas available"
                description="No collection locations were returned by the service."
              />
            )}
          </div>
        )}

        {/* View All Service Areas */}

        <div className="flex justify-center">
          <Button
            asChild
            size="lg"
            variant="outline"
            className="rounded-xl"
          >
            <Link
              href={
                ROUTES.public.serviceAreas
              }
            >
              View All Service Areas

              <ArrowRight
                className="size-4"
                aria-hidden="true"
              />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
