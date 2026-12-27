
import {
  MapPin,
  Building2,
  CircleCheck,
} from "lucide-react";

import type {
  ServiceArea,
} from "@/types/service-area";

// =====================================
// Service Area Card Properties
// =====================================

interface ServiceAreaCardProps {
  area: ServiceArea;
}

// =====================================
// Service Area Card
// =====================================

export function ServiceAreaCard({
  area,
}: ServiceAreaCardProps) {
  return (
    <article
      className="
        group flex h-full min-w-0
        flex-col rounded-2xl border
        bg-card p-5 shadow-sm
        transition-all duration-300
        hover:border-primary/40
        hover:shadow-md
        motion-safe:hover:-translate-y-1
        sm:p-6
      "
    >
      {/* Service Area Identity */}

      <div className="flex items-start gap-4">
        <div
          className="
            flex size-12 shrink-0
            items-center justify-center
            rounded-xl bg-primary/10
            text-primary
          "
        >
          <MapPin
            className="size-6"
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0 space-y-1">
          <h3
            className="
              wrap-break-word text-lg
              font-bold tracking-tight
            "
          >
            {area.name}
          </h3>

          <p
            className="
              flex items-center gap-1.5
              text-sm text-muted-foreground
            "
          >
            <Building2
              className="size-3.5 shrink-0"
              aria-hidden="true"
            />

            <span className="wrap-break-word">
              {area.city}
            </span>
          </p>
        </div>
      </div>

      {/* Area Description */}

      <p
        className="
          mt-4 line-clamp-3
          text-sm leading-relaxed
          text-muted-foreground
        "
      >
        {area.description ||
          "Explore waste collection services available in this area."}
      </p>

      {/* Availability */}

      <div className="mt-auto pt-5">
        <div className="border-t pt-4">
          {area.isActive === true ? (
            <div
              className="
                flex items-center gap-2
                text-xs font-medium
                text-emerald-700
                dark:text-emerald-400
              "
            >
              <CircleCheck
                className="size-4"
                aria-hidden="true"
              />

              Collection available
            </div>
          ) : (
            <p className="text-xs font-medium text-muted-foreground">
              Check current availability
            </p>
          )}
        </div>
      </div>
    </article>
  );
}
