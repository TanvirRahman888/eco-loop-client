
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
  WasteCategoryFormDialog,
} from "@/components/dashboard/admin/resources/waste-categories/waste-category-form-dialog";

import {
  WasteCategorySummary,
  WasteCategoryDetailDialog,
} from "@/components/dashboard/admin/resources/waste-categories/waste-category-detail";

import {
  ErrorState,
} from "@/components/shared/error-state";

import {
  useAdminWasteCategories,
} from "@/hooks/queries/use-resources";

import {
  useWasteCategoryMutations,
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
  WASTE_CATEGORY_SORT_OPTIONS,
  createDefaultResourceFilters,
  buildAdminResourceQuery,
  isValidResourceId,
  type AdminResourceFilters,
} from "@/lib/resources/admin-resource-management";

import {
  createWasteCategorySchema,
  updateWasteCategorySchema,
  type ValidatedWasteCategoryForm,
} from "@/lib/validations/admin-waste-category.validation";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

import type {
  AdminWasteCategory,
  WasteCategorySortField,
} from "@/types/waste-category";

// =====================================
// Protected Waste Category Content
// =====================================

function WasteCategoriesContent({
  scope,
}: {
  scope: ProtectedQueryScope;
}) {
  const [filters, setFilters] =
    useState<
      AdminResourceFilters<WasteCategorySortField>
    >(() =>
      createDefaultResourceFilters<WasteCategorySortField>(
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
    useAdminWasteCategories(
      scope,

      buildAdminResourceQuery({
        ...filters,

        search: debouncedSearch,
      })
    );

  const mutations =
    useWasteCategoryMutations(scope);

  const state =
    resolveQueryState(query);

  const isMutationPending =
    mutations.create.isPending ||
    mutations.update.isPending ||
    mutations.remove.isPending;

  // ===================================
  // Save Waste Category
  // ===================================

  async function saveCategory(
    values: ValidatedWasteCategoryForm,

    category?: AdminWasteCategory
  ) {
    if (category) {
      if (
        !isValidResourceId(category._id)
      ) {
        throw new Error(
          "Invalid waste category identifier."
        );
      }

      const current =
        query.data?.items.find(
          (item) =>
            item._id === category._id
        );

      if (
        !current ||
        current.updatedAt !== category.updatedAt
      ) {
        throw new Error(
          "The category has changed. Refresh the listing before editing."
        );
      }

      const result =
        updateWasteCategorySchema.safeParse({
          ...values,

          imagePublicId:
            values.image === category.image
              ? category.imagePublicId
              : null,
        });

      if (!result.success) {
        throw new Error(
          result.error.issues[0]?.message ??
            "Invalid category information."
        );
      }

      await mutations.update.mutateAsync({
        id: category._id,

        input: result.data,
      });

      toast.success(
        "Waste category updated successfully."
      );

      return;
    }

    const result =
      createWasteCategorySchema.safeParse({
        ...values,

        imagePublicId: null,
      });

    if (!result.success) {
      throw new Error(
        result.error.issues[0]?.message ??
          "Invalid category information."
      );
    }

    await mutations.create.mutateAsync(
      result.data
    );

    toast.success(
      "Waste category created successfully."
    );

    setFilters(
      createDefaultResourceFilters<WasteCategorySortField>(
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
        description="Your current session is not authorized to manage waste categories."
      />
    );
  }

  // ===================================
  // Resource Management Integration
  // ===================================

  return (
    <AdminResourceManagement<
      AdminWasteCategory,
      WasteCategorySortField
    >
      resourceType="waste-category"
      filters={filters}
      defaultSort="createdAt"
      sortOptions={
        WASTE_CATEGORY_SORT_OPTIONS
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
          createDefaultResourceFilters<WasteCategorySortField>(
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
        <WasteCategoryFormDialog
          disabled={disabled}
          onSave={(values) =>
            runMutation(
              () => saveCategory(values)
            )
          }
        />
      )}
      renderEdit={(
        category,
        disabled,
        runMutation
      ) => (
        <WasteCategoryFormDialog
          category={category}
          disabled={disabled}
          onSave={(values, current) =>
            runMutation(
              () =>
                saveCategory(
                  values,
                  current
                )
            )
          }
        />
      )}
      renderDetail={(
        category,
        disabled
      ) => (
        <WasteCategoryDetailDialog
          id={category._id}
          scope={scope}
          disabled={disabled}
        />
      )}
      renderSummary={(category) => (
        <WasteCategorySummary
          category={category}
        />
      )}
    />
  );
}

// =====================================
// Protected Waste Category Management
// =====================================

export function AdminWasteCategories() {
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
        description="A verified administrator account is required to manage waste categories."
      />
    );
  }

  return (
    <WasteCategoriesContent
      key={`${scope.role}:${scope.userId}`}
      scope={scope}
    />
  );
}
