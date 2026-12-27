import {
  Building2,
  MapPin,
  Phone,
  Mail,
  Recycle,
} from "lucide-react";

import type {
  RecyclingCenter,
} from "@/types/recycling-center";

// =====================================
// Recycling Center Card Properties
// =====================================

interface RecyclingCenterCardProps {
  center: RecyclingCenter;

  categoryNames: ReadonlyMap<
    string,
    string
  >;
}

// =====================================
// Recycling Center Card
// =====================================

export function RecyclingCenterCard({
  center,
  categoryNames,
}: RecyclingCenterCardProps) {
  const acceptedCategories =
    center.acceptedCategories.map(
      (categoryId) => ({
        id: categoryId,

        name:
          categoryNames.get(
            categoryId
          ) ??
          "Category information unavailable",
      })
    );

  return (
    <article className="flex min-w-0 flex-col gap-5 rounded-2xl border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">

      {/* Center Identity */}

      <div className="flex items-start gap-4">
        <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Building2
            className="size-6"
            aria-hidden="true"
          />
        </div>

        <div className="min-w-0 flex-1 space-y-2">
          <h2 className="wrap-break-word text-lg font-semibold">
            {center.name}
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-success-muted px-2.5 py-1 text-xs font-medium text-success">
              <span className="size-1.5 rounded-full bg-success" />

              Active
            </span>

            <span className="flex items-center gap-1 text-xs text-muted-foreground">
              <MapPin
                className="size-3.5"
                aria-hidden="true"
              />

              {center.city}
            </span>
          </div>
        </div>
      </div>

      {/* Center Description */}

      {center.description && (
        <p className="wrap-break-word text-sm leading-relaxed text-muted-foreground">
          {center.description}
        </p>
      )}

      {/* Address */}

      <div className="flex items-start gap-3">
        <MapPin
          className="mt-0.5 size-4 shrink-0 text-muted-foreground"
          aria-hidden="true"
        />

        <div className="min-w-0 space-y-1">
          <p className="text-xs font-medium text-muted-foreground">
            Address
          </p>

          <p className="wrap-break-word text-sm">
            {center.address}
          </p>

          <p className="text-sm">
            {center.city}
          </p>
        </div>
      </div>

      {/* Accepted Categories */}

      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <Recycle
            className="size-4 text-primary"
            aria-hidden="true"
          />

          <h3 className="text-sm font-semibold">
            Accepted waste categories
          </h3>
        </div>

        {acceptedCategories.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {acceptedCategories.map(
              (category) => (
                <span
                  key={category.id}
                  className="max-w-full wrap-break-word rounded-full border bg-muted/30 px-3 py-1 text-xs"
                >
                  {category.name}
                </span>
              )
            )}
          </div>
        ) : (
          <p className="text-xs leading-relaxed text-muted-foreground">
            No accepted waste categories
            have been configured.
          </p>
        )}
      </div>

      {/* Contact Information */}

      <div className="mt-auto space-y-3 border-t pt-4">
        <h3 className="text-sm font-semibold">
          Contact information
        </h3>

        {center.phone && (
          <div className="flex items-start gap-3">
            <Phone
              className="mt-0.5 size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />

            <a
              href={`tel:${center.phone.replace(/[^+\d]/g, "")}`}
              className="wrap-break-word text-sm text-primary hover:underline"
            >
              {center.phone}
            </a>
          </div>
        )}

        {center.email && (
          <div className="flex items-start gap-3">
            <Mail
              className="mt-0.5 size-4 shrink-0 text-muted-foreground"
              aria-hidden="true"
            />

            <a
              href={`mailto:${encodeURIComponent(center.email)}`}
              className="min-w-0 wrap-break-word text-sm text-primary hover:underline"
            >
              {center.email}
            </a>
          </div>
        )}

        {!center.phone &&
          !center.email && (
            <p className="text-xs text-muted-foreground">
              Contact information has
              not been provided.
            </p>
          )}
      </div>

    </article>
  );
}