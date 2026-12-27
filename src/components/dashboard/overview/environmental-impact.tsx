import {
  Leaf,
  Recycle,
  Scale,
  PackageCheck,
  Trash2,
} from "lucide-react";

import {
  StatCard,
} from "@/components/shared/stat-card";

import {
  formatWeight,
  formatPercentage,
} from "@/lib/formatters";

// =====================================
// Environmental Impact Properties
// =====================================

interface EnvironmentalImpactProps {
  impact: {
    totalCollectedWeight: number;

    totalRecyclableWeight: number;

    totalNonRecyclableWeight: number;

    totalProcessedWeight: number;

    recyclingRate: number;
  };
}

// =====================================
// Environmental Impact Overview
// =====================================

export function EnvironmentalImpact({
  impact,
}: EnvironmentalImpactProps) {
  const {
    totalCollectedWeight,
    totalRecyclableWeight,
    totalNonRecyclableWeight,
    totalProcessedWeight,
    recyclingRate,
  } = impact;

  const validRate =
    Number.isFinite(recyclingRate) &&
    recyclingRate >= 0 &&
    recyclingRate <= 100;

  return (
    <section
      aria-labelledby="environmental-impact-heading"
      className="space-y-5"
    >
      {/* Section Heading */}

      <div className="space-y-1">
        <h2
          id="environmental-impact-heading"
          className="text-xl font-bold tracking-tight"
        >
          Environmental impact
        </h2>

        <p className="text-sm text-muted-foreground">
          Recorded waste collection and
          recycling information.
        </p>
      </div>

      {/* Environmental Statistics */}

      <div className="grid gap-4 sm:grid-cols-2 2xl:grid-cols-4">
        <StatCard
          title="Total Collected"
          value={formatWeight(totalCollectedWeight)}
          description="Recorded collected waste"
          icon={<Scale />}
          tone="info"
        />

        <StatCard
          title="Recyclable Waste"
          value={formatWeight(totalRecyclableWeight)}
          description="Recorded recyclable materials"
          icon={<Recycle />}
          tone="success"
        />

        <StatCard
          title="Non-Recyclable Waste"
          value={formatWeight(totalNonRecyclableWeight)}
          description="Recorded non-recyclable materials"
          icon={<Trash2 />}
          tone="warning"
        />

        <StatCard
          title="Processed Waste"
          value={formatWeight(totalProcessedWeight)}
          description="Total recorded processed weight"
          icon={<PackageCheck />}
          tone="default"
        />
      </div>

      {/* Recycling Rate */}

      <div
        className="
          rounded-2xl border bg-card
          p-6 shadow-sm
        "
      >
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div
              className="
                flex size-12 items-center
                justify-center rounded-xl
                bg-primary/10 text-primary
              "
            >
              <Leaf
                className="size-6"
                aria-hidden="true"
              />
            </div>

            <div className="space-y-1">
              <h3 className="font-semibold">
                Recycling rate
              </h3>

              <p className="text-xs text-muted-foreground">
                Based on recorded recycling data
              </p>
            </div>
          </div>

          <p className="text-2xl font-bold text-primary tabular-nums">
            {validRate
              ? formatPercentage(recyclingRate)
              : "—"}
          </p>
        </div>

        {validRate && (
          <div
            role="progressbar"
            aria-label="Recycling rate"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={recyclingRate}
            className="
              mt-5 h-3 overflow-hidden
              rounded-full bg-muted
            "
          >
            <div
              className="
                h-full rounded-full
                bg-primary transition-all
                duration-500
                motion-reduce:transition-none
              "
              style={{
                width: `${recyclingRate}%`,
              }}
            />
          </div>
        )}
      </div>
    </section>
  );
}