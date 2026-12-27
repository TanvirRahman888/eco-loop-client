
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
  RecyclingCenterFormDialog,
} from "@/components/dashboard/admin/resources/recycling-centers/recycling-center-form-dialog";

import {
  RecyclingCenterSummary,
  RecyclingCenterDetailDialog,
} from "@/components/dashboard/admin/resources/recycling-centers/recycling-center-detail";

import {
  ErrorState,
} from "@/components/shared/error-state";

import {
  useAdminRecyclingCenters,
} from "@/hooks/queries/use-resources";

import {
  useRecyclingCenterMutations,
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
  RECYCLING_CENTER_SORT_OPTIONS,
  createDefaultResourceFilters,
  buildAdminResourceQuery,
  isValidResourceId,
  type AdminResourceFilters,
} from "@/lib/resources/admin-resource-management";

import {
  createRecyclingCenterSchema,
  updateRecyclingCenterSchema,
  type ValidatedRecyclingCenterForm,
} from "@/lib/validations/admin-recycling-center.validation";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

import type {
  AdminRecyclingCenter,
  RecyclingCenterSortField,
  UpdateRecyclingCenterInput,
} from "@/types/recycling-center";

// =====================================
// Compare Accepted Category Sets
// =====================================

function haveSameCategories(
  first: readonly string[],

  second: readonly string[]
): boolean {
  if (
    first.length !== second.length
  ) {
    return false;
  }

  const firstSet =
    new Set(first);

  return second.every(
    (categoryId) =>
      firstSet.has(categoryId)
  );
}

// =====================================
// Build Recycling Center Update
// =====================================

function buildCenterUpdate(
  values: ValidatedRecyclingCenterForm,

  center: AdminRecyclingCenter
): UpdateRecyclingCenterInput {
  const input:
    UpdateRecyclingCenterInput = {};

  if (values.name !== center.name) {
    input.name = values.name;
  }

  if (values.address !== center.address) {
    input.address = values.address;
  }

  if (values.city !== center.city) {
    input.city = values.city;
  }

  if (values.phone !== center.phone) {
    input.phone = values.phone;
  }

  if (values.email !== center.email) {
    input.email = values.email;
  }

  if (
    values.description !==
    center.description
  ) {
    input.description =
      values.description;
  }

  if (
    values.isActive !==
    center.isActive
  ) {
    input.isActive =
      values.isActive;
  }

  if (
    !haveSameCategories(
      values.acceptedCategories,
      center.acceptedCategories
    )
  ) {
    input.acceptedCategories =
      values.acceptedCategories;
  }

  return input;
}

// =====================================
// Protected Recycling Center Content
// =====================================

function RecyclingCentersContent({
  scope,
}: {
  scope: ProtectedQueryScope;
}) {
  const [filters, setFilters] =
    useState<
      AdminResourceFilters<RecyclingCenterSortField>
    >(() =>
      createDefaultResourceFilters<RecyclingCenterSortField>(
        "createdAt"
      )
    );

  // ===================================
  // Debounced Resource Search
  // ===================================

  const debouncedSearch =
    useDebouncedValue(
      filters.search.trim(),

      ADMIN_RESOURCE_LIMITS.searchDebounceMs
    );

  const isSearchPending =
    filters.search.trim() !==
    debouncedSearch;

  // ===================================
  // Protected Recycling Center Query
  // ===================================

  const query =
    useAdminRecyclingCenters(
      scope,

      buildAdminResourceQuery({
        ...filters,

        search: debouncedSearch,
      })
    );

  const state =
    resolveQueryState(query);

  // ===================================
  // Recycling Center Mutations
  // ===================================

  const mutations =
    useRecyclingCenterMutations(
      scope
    );

  const isMutationPending =
    mutations.create.isPending ||
    mutations.update.isPending ||
    mutations.remove.isPending;

  // ===================================
  // Save Recycling Center
  // ===================================

  async function saveCenter(
    values: ValidatedRecyclingCenterForm,

    center?: AdminRecyclingCenter
  ): Promise<void> {
    // ===============================
    // Update Existing Center
    // ===============================

    if (center) {
      if (
        !isValidResourceId(
          center._id
        )
      ) {
        throw new Error(
          "Invalid recycling center identifier."
        );
      }

      const current =
        query.data?.items.find(
          (item) =>
            item._id === center._id
        );

      if (
        !current ||
        current.updatedAt !==
          center.updatedAt
      ) {
        throw new Error(
          "The recycling center has changed. Close the form and refresh the listing before editing."
        );
      }

      const input =
        buildCenterUpdate(
          values,
          center
        );

      if (
        Object.keys(input).length === 0
      ) {
        toast.info(
          "No recycling center changes to save."
        );

        return;
      }

      const result =
        updateRecyclingCenterSchema.safeParse(
          input
        );

      if (!result.success) {
        throw new Error(
          result.error.issues[0]?.message ??
            "Invalid recycling center information."
        );
      }

      const updatedCenter =
        await mutations.update.mutateAsync({
          id: center._id,

          input: result.data,
        });

      if (
        !updatedCenter ||
        updatedCenter._id !==
          center._id
      ) {
        throw new Error(
          "The recycling center update response could not be verified. Refresh the listing."
        );
      }

      toast.success(
        "Recycling center updated successfully."
      );

      return;
    }

    // ===============================
    // Create New Center
    // ===============================

    const result =
      createRecyclingCenterSchema.safeParse(
        values
      );

    if (!result.success) {
      throw new Error(
        result.error.issues[0]?.message ??
          "Invalid recycling center information."
      );
    }

    const createdCenter =
      await mutations.create.mutateAsync(
        result.data
      );

    if (
      !createdCenter ||
      !isValidResourceId(
        createdCenter._id
      )
    ) {
      throw new Error(
        "The recycling center creation response could not be verified. Refresh the listing before trying again."
      );
    }

    toast.success(
      "Recycling center created successfully."
    );

    setFilters(
      createDefaultResourceFilters<RecyclingCenterSortField>(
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
        description="Your current session is not authorized to manage recycling centers."
      />
    );
  }

  // ===================================
  // Resource Management Integration
  // ===================================

  return (
    <AdminResourceManagement<
      AdminRecyclingCenter,
      RecyclingCenterSortField
    >
      resourceType="recycling-center"
      filters={filters}
      defaultSort="createdAt"
      sortOptions={
        RECYCLING_CENTER_SORT_OPTIONS
      }
      state={state}
      isFetching={query.isFetching}
      isSearchPending={isSearchPending}
      isMutationPending={
        isMutationPending
      }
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
          createDefaultResourceFilters<RecyclingCenterSortField>(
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
        <RecyclingCenterFormDialog
          scope={scope}
          disabled={disabled}
          onSave={(values) =>
            runMutation(
              () => saveCenter(values)
            )
          }
        />
      )}
      renderEdit={(
        center,
        disabled,
        runMutation
      ) => (
        <RecyclingCenterFormDialog
          scope={scope}
          center={center}
          disabled={disabled}
          onSave={(values, originalCenter) =>
            runMutation(
              () =>
                saveCenter(
                  values,
                  originalCenter
                )
            )
          }
        />
      )}
      renderDetail={(
        center,
        disabled
      ) => (
        <RecyclingCenterDetailDialog
          id={center._id}
          scope={scope}
          disabled={disabled}
        />
      )}
      renderSummary={(center) => (
        <RecyclingCenterSummary
          center={center}
        />
      )}
    />
  );
}

// =====================================
// Protected Recycling Center Management
// =====================================

export function AdminRecyclingCenters() {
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
        description="A verified administrator account is required to manage recycling centers."
      />
    );
  }

  return (
    <RecyclingCentersContent
      key={`${scope.role}:${scope.userId}`}
      scope={scope}
    />
  );
}
