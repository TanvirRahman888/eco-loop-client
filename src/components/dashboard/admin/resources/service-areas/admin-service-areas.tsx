
"use client";

import { useState } from "react";

import { toast } from "sonner";

import {
  AdminResourceManagement,
} from "@/components/dashboard/admin/resources/shared/admin-resource-management";

import {
  AdminResourceManagementSkeleton,
} from "@/components/dashboard/admin/resources/shared/admin-resource-skeleton";

import {
  ServiceAreaFormDialog,
} from "@/components/dashboard/admin/resources/service-areas/service-area-form-dialog";

import {
  ServiceAreaSummary,
  ServiceAreaDetailDialog,
} from "@/components/dashboard/admin/resources/service-areas/service-area-detail";

import {
  ErrorState,
} from "@/components/shared/error-state";

import {
  useAdminServiceAreas,
} from "@/hooks/queries/use-resources";

import {
  useServiceAreaMutations,
} from "@/hooks/mutations/use-resource-mutations";

import {
  useDebouncedValue,
} from "@/hooks/use-debounced-value";

import { useAuth } from "@/hooks/use-auth";

import {
  resolveQueryState,
} from "@/lib/query/query-state";

import {
  isApiError,
} from "@/lib/api/errors";

import {
  ADMIN_RESOURCE_LIMITS,
  SERVICE_AREA_SORT_OPTIONS,
  createDefaultResourceFilters,
  buildAdminResourceQuery,
  isValidResourceId,
  type AdminResourceFilters,
} from "@/lib/resources/admin-resource-management";

import {
  createServiceAreaSchema,
  updateServiceAreaSchema,
  type ServiceAreaFormValues,
} from "@/lib/validations/admin-service-area.validation";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

import type {
  AdminServiceArea,
  ServiceAreaSortField,
} from "@/types/service-area";

// =====================================
// Protected Service Area Content
// =====================================

function ServiceAreasContent({
  scope,
}: {
  scope: ProtectedQueryScope;
}) {
  const [filters, setFilters] =
    useState<
      AdminResourceFilters<ServiceAreaSortField>
    >(() =>
      createDefaultResourceFilters<ServiceAreaSortField>(
        "createdAt"
      )
    );

  const debouncedSearch =
    useDebouncedValue(
      filters.search.trim(),

      ADMIN_RESOURCE_LIMITS.searchDebounceMs
    );

  const isSearchPending =
    filters.search.trim() !==
    debouncedSearch;

  const query =
    useAdminServiceAreas(
      scope,

      buildAdminResourceQuery({
        ...filters,

        search: debouncedSearch,
      })
    );

  const mutations =
    useServiceAreaMutations(scope);

  const state =
    resolveQueryState(query);

  const isMutationPending =
    mutations.create.isPending ||
    mutations.update.isPending ||
    mutations.remove.isPending;

  // ===================================
  // Save Service Area
  // ===================================

  async function saveServiceArea(
    values: ServiceAreaFormValues,

    area?: AdminServiceArea
  ) {
    if (area) {
      if (
        !isValidResourceId(area._id)
      ) {
        throw new Error(
          "Invalid service area identifier."
        );
      }

      const current =
        query.data?.items.find(
          (item) =>
            item._id === area._id
        );

      if (
        !current ||
        current.updatedAt !== area.updatedAt
      ) {
        throw new Error(
          "The service area has changed. Refresh the listing before editing."
        );
      }

      const result =
        updateServiceAreaSchema.safeParse(
          values
        );

      if (!result.success) {
        throw new Error(
          result.error.issues[0]?.message ??
            "Invalid service area information."
        );
      }

      await mutations.update.mutateAsync({
        id: area._id,

        input: result.data,
      });

      toast.success(
        "Service area updated successfully."
      );

      return;
    }

    const result =
      createServiceAreaSchema.safeParse(
        values
      );

    if (!result.success) {
      throw new Error(
        result.error.issues[0]?.message ??
          "Invalid service area information."
      );
    }

    await mutations.create.mutateAsync(
      result.data
    );

    toast.success(
      "Service area created successfully."
    );

    setFilters(
      createDefaultResourceFilters<ServiceAreaSortField>(
        "createdAt"
      )
    );
  }

  // ===================================
  // Authorization Failure
  // ===================================

  if (
    query.isError &&
    isApiError(query.error) &&
    (
      query.error.status === 401 ||
      query.error.status === 403
    )
  ) {
    return (
      <ErrorState
        title="Administrator access required"
        description="Your current session is not authorized to manage service areas."
      />
    );
  }

  // ===================================
  // Resource Management Integration
  // ===================================

  return (
    <AdminResourceManagement<
      AdminServiceArea,
      ServiceAreaSortField
    >
      resourceType="service-area"
      filters={filters}
      defaultSort="createdAt"
      sortOptions={
        SERVICE_AREA_SORT_OPTIONS
      }
      state={state}
      isFetching={query.isFetching}
      isSearchPending={isSearchPending}
      isMutationPending={isMutationPending}
      isQueryError={query.isError}
      onFiltersChange={(changes) => {
        setFilters((previous) => ({
          ...previous,

          ...changes,

          page: 1,
        }));
      }}
      onResetFilters={() => {
        setFilters(
          createDefaultResourceFilters<ServiceAreaSortField>(
            "createdAt"
          )
        );
      }}
      onPageChange={(page) => {
        setFilters((previous) => ({
          ...previous,

          page,
        }));
      }}
      onRefresh={() => {
        void query.refetch();
      }}
      onSetActive={(id, isActive) =>
        mutations.update.mutateAsync({
          id,

          input: {
            isActive,
          },
        })
      }
      onRemove={(id) =>
        mutations.remove.mutateAsync(id)
      }
      renderCreate={(
        disabled,
        runMutation
      ) => (
        <ServiceAreaFormDialog
          disabled={disabled}
          onSave={(values) =>
            runMutation(
              () => saveServiceArea(values)
            )
          }
        />
      )}
      renderEdit={(
        area,
        disabled,
        runMutation
      ) => (
        <ServiceAreaFormDialog
          area={area}
          disabled={disabled}
          onSave={(values, current) =>
            runMutation(
              () =>
                saveServiceArea(
                  values,
                  current
                )
            )
          }
        />
      )}
      renderDetail={(
        area,
        disabled
      ) => (
        <ServiceAreaDetailDialog
          id={area._id}
          scope={scope}
          disabled={disabled}
        />
      )}
      renderSummary={(area) => (
        <ServiceAreaSummary
          area={area}
        />
      )}
    />
  );
}

// =====================================
// Protected Administrator Service Areas
// =====================================

export function AdminServiceAreas() {
  const {
    user,

    scope,

    isAuthenticated,

    isLoading,
  } = useAuth();

  if (isLoading) {
    return (
      <AdminResourceManagementSkeleton />
    );
  }

  if (
    !isAuthenticated ||
    !user ||
    !scope ||
    user.role !== "admin" ||
    scope.role !== "admin" ||
    scope.userId !== user.userId
  ) {
    return (
      <ErrorState
        title="Administrator account required"
        description="A verified administrator account is required to manage service areas."
      />
    );
  }

  return (
    <ServiceAreasContent
      key={`${scope.role}:${scope.userId}`}
      scope={scope}
    />
  );
}
