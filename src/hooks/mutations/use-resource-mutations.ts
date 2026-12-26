
"use client";

import {
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";

import {
  QUERY_KEYS,
} from "@/lib/query/query-keys";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

import {
  ApiError,
} from "@/lib/api/errors";

import {
  adminWasteCategoryService,
} from "@/services/waste-category.service";

import {
  adminServiceAreaService,
} from "@/services/service-area.service";

import {
  adminRecyclingCenterService,
} from "@/services/recycling-center.service";

import type {
  CreateWasteCategoryInput,
  UpdateWasteCategoryInput,
} from "@/types/waste-category";

import type {
  CreateServiceAreaInput,
  UpdateServiceAreaInput,
} from "@/types/service-area";

import type {
  CreateRecyclingCenterInput,
  UpdateRecyclingCenterInput,
} from "@/types/recycling-center";

// =====================================
// Administrator Scope Validation
// =====================================

function requireAdminScope(
  scope: ProtectedQueryScope
): void {
  if (
    !scope.userId ||
    scope.role !== "admin"
  ) {
    throw new ApiError({
      kind: "AUTHENTICATION",

      message:
        "Administrator access is required.",
    });
  }
}

// =====================================
// Resource Mutation Factory
// =====================================

interface ResourceMutationService<
  TCreate,

  TUpdate,

  TCreated,

  TUpdated,

  TRemoved
> {
  create(
    input: TCreate
  ): Promise<TCreated>;

  update(
    id: string,

    input: TUpdate
  ): Promise<TUpdated>;

  remove(
    id: string
  ): Promise<TRemoved>;
}

// =====================================
// Shared Resource Mutation Hooks
// =====================================

function useResourceMutations<
  TCreate,

  TUpdate,

  TCreated,

  TUpdated,

  TRemoved
>(
  scope: ProtectedQueryScope,

  service: ResourceMutationService<
    TCreate,
    TUpdate,
    TCreated,
    TUpdated,
    TRemoved
  >,

  resourceKey: readonly unknown[],

  publicKey?: readonly unknown[]
) {
  const queryClient =
    useQueryClient();

  const keys =
    QUERY_KEYS.protected.forScope(
      scope
    );

  async function invalidateResources() {
    const invalidations = [
      queryClient.invalidateQueries({
        queryKey: resourceKey,
      }),

      queryClient.invalidateQueries({
        queryKey: keys.dashboard.all,
      }),
    ];

    if (publicKey) {
      invalidations.push(
        queryClient.invalidateQueries({
          queryKey: publicKey,
        })
      );
    }

    await Promise.all(invalidations);
  }

  const create = useMutation({
    mutationFn: (input: TCreate) => {
      requireAdminScope(scope);

      return service.create(input);
    },

    onSuccess: invalidateResources,

    retry: false,
  });

  const update = useMutation({
    mutationFn: ({
      id,
      input,
    }: {
      id: string;

      input: TUpdate;
    }) => {
      requireAdminScope(scope);

      return service.update(
        id,
        input
      );
    },

    onSuccess: invalidateResources,

    retry: false,
  });

  const remove = useMutation({
    mutationFn: (id: string) => {
      requireAdminScope(scope);

      return service.remove(id);
    },

    onSuccess: invalidateResources,

    retry: false,
  });

  return {
    create,

    update,

    remove,
  };
}

// =====================================
// Waste Category Mutations
// =====================================

export function useWasteCategoryMutations(
  scope: ProtectedQueryScope
) {
  const keys =
    QUERY_KEYS.protected.forScope(
      scope
    );

  return useResourceMutations(
    scope,

    {
      create: (
        input: CreateWasteCategoryInput
      ) =>
        adminWasteCategoryService.create(
          input
        ),

      update: (
        id: string,

        input: UpdateWasteCategoryInput
      ) =>
        adminWasteCategoryService.update(
          id,
          input
        ),

      remove:
        adminWasteCategoryService.remove,
    },

    keys.wasteCategories.all,

    QUERY_KEYS.public.wasteCategories.all
  );
}

// =====================================
// Service Area Mutations
// =====================================

export function useServiceAreaMutations(
  scope: ProtectedQueryScope
) {
  const keys =
    QUERY_KEYS.protected.forScope(
      scope
    );

  return useResourceMutations(
    scope,

    {
      create: (
        input: CreateServiceAreaInput
      ) =>
        adminServiceAreaService.create(
          input
        ),

      update: (
        id: string,

        input: UpdateServiceAreaInput
      ) =>
        adminServiceAreaService.update(
          id,
          input
        ),

      remove:
        adminServiceAreaService.remove,
    },

    keys.serviceAreas.all,

    QUERY_KEYS.public.serviceAreas.all
  );
}

// =====================================
// Recycling Center Mutations
// =====================================

export function useRecyclingCenterMutations(
  scope: ProtectedQueryScope
) {
  const keys =
    QUERY_KEYS.protected.forScope(
      scope
    );

  return useResourceMutations(
    scope,

    {
      create: (
        input: CreateRecyclingCenterInput
      ) =>
        adminRecyclingCenterService.create(
          input
        ),

      update: (
        id: string,

        input: UpdateRecyclingCenterInput
      ) =>
        adminRecyclingCenterService.update(
          id,
          input
        ),

      remove:
        adminRecyclingCenterService.remove,
    },

    keys.recyclingCenters.all
  );
}
