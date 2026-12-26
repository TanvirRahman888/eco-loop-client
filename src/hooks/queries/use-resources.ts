
"use client";

import {
  useQuery,
} from "@tanstack/react-query";

import {
  QUERY_CONFIG,
} from "@/lib/query/query-client";

import {
  QUERY_KEYS,
} from "@/lib/query/query-keys";

import type {
  ProtectedQueryScope,
} from "@/lib/query/query-keys";

import {
  wasteCategoryService,
  adminWasteCategoryService,
} from "@/services/waste-category.service";

import {
  serviceAreaService,
  adminServiceAreaService,
} from "@/services/service-area.service";

import {
  recyclingCenterService,
  adminRecyclingCenterService,
} from "@/services/recycling-center.service";

import type {
  WasteCategoryListQuery,
  AdminWasteCategoryListQuery,
} from "@/types/waste-category";

import type {
  ServiceAreaListQuery,
  AdminServiceAreaListQuery,
} from "@/types/service-area";

import type {
  RecyclingCenterListQuery,
  AdminRecyclingCenterListQuery,
} from "@/types/recycling-center";

// =====================================
// Public Waste Categories
// =====================================

export function useWasteCategories(
  query?: WasteCategoryListQuery
) {
  return useQuery({
    queryKey:
      QUERY_KEYS.public
        .wasteCategories.list(query),

    queryFn: ({ signal }) =>
      wasteCategoryService.list(
        query,
        signal
      ),

    staleTime:
      QUERY_CONFIG.publicStaleTime,
  });
}

export function useWasteCategory(
  id: string
) {
  return useQuery({
    queryKey:
      QUERY_KEYS.public
        .wasteCategories.detail(id),

    queryFn: ({ signal }) =>
      wasteCategoryService.detail(
        id,
        signal
      ),

    enabled: Boolean(id),

    staleTime:
      QUERY_CONFIG.publicStaleTime,
  });
}

// =====================================
// Public Service Areas
// =====================================

export function useServiceAreas(
  query?: ServiceAreaListQuery
) {
  return useQuery({
    queryKey:
      QUERY_KEYS.public
        .serviceAreas.list(query),

    queryFn: ({ signal }) =>
      serviceAreaService.list(
        query,
        signal
      ),

    staleTime:
      QUERY_CONFIG.publicStaleTime,
  });
}

export function useServiceArea(
  id: string
) {
  return useQuery({
    queryKey:
      QUERY_KEYS.public
        .serviceAreas.detail(id),

    queryFn: ({ signal }) =>
      serviceAreaService.detail(
        id,
        signal
      ),

    enabled: Boolean(id),

    staleTime:
      QUERY_CONFIG.publicStaleTime,
  });
}

// =====================================
// Administrator Waste Categories
// =====================================

export function useAdminWasteCategories(
  scope: ProtectedQueryScope,

  query?: AdminWasteCategoryListQuery
) {
  const keys =
    QUERY_KEYS.protected.forScope(
      scope
    );

  return useQuery({
    queryKey:
      keys.wasteCategories.list(query),

    queryFn: ({ signal }) =>
      adminWasteCategoryService.list(
        query,
        signal
      ),

    enabled:
      Boolean(scope.userId) &&
      scope.role === "admin",
  });
}

export function useAdminWasteCategory(
  scope: ProtectedQueryScope,

  id: string
) {
  const keys =
    QUERY_KEYS.protected.forScope(
      scope
    );

  return useQuery({
    queryKey:
      keys.wasteCategories.detail(id),

    queryFn: ({ signal }) =>
      adminWasteCategoryService.detail(
        id,
        signal
      ),

    enabled:
      Boolean(scope.userId && id) &&
      scope.role === "admin",
  });
}

// =====================================
// Administrator Service Areas
// =====================================

export function useAdminServiceAreas(
  scope: ProtectedQueryScope,

  query?: AdminServiceAreaListQuery
) {
  const keys =
    QUERY_KEYS.protected.forScope(
      scope
    );

  return useQuery({
    queryKey:
      keys.serviceAreas.list(query),

    queryFn: ({ signal }) =>
      adminServiceAreaService.list(
        query,
        signal
      ),

    enabled:
      Boolean(scope.userId) &&
      scope.role === "admin",
  });
}

export function useAdminServiceArea(
  scope: ProtectedQueryScope,

  id: string
) {
  const keys =
    QUERY_KEYS.protected.forScope(
      scope
    );

  return useQuery({
    queryKey:
      keys.serviceAreas.detail(id),

    queryFn: ({ signal }) =>
      adminServiceAreaService.detail(
        id,
        signal
      ),

    enabled:
      Boolean(scope.userId && id) &&
      scope.role === "admin",
  });
}

// =====================================
// Active Recycling Centers
// =====================================

export function useRecyclingCenters(
  scope: ProtectedQueryScope,

  query?: RecyclingCenterListQuery
) {
  const keys =
    QUERY_KEYS.protected.forScope(
      scope
    );

  return useQuery({
    queryKey: [
      ...keys.recyclingCenters.all,

      "active",

      ...keys.recyclingCenters
        .list(query)
        .slice(
          keys.recyclingCenters.all.length
        ),
    ],

    queryFn: ({ signal }) =>
      recyclingCenterService.list(
        query,
        signal
      ),

    enabled:
      Boolean(scope.userId) &&
      (
        scope.role === "admin" ||
        scope.role === "operator"
      ),
  });
}

export function useRecyclingCenter(
  scope: ProtectedQueryScope,

  id: string
) {
  const keys =
    QUERY_KEYS.protected.forScope(
      scope
    );

  return useQuery({
    queryKey: [
      ...keys.recyclingCenters.all,

      "active",

      "detail",

      id,
    ],

    queryFn: ({ signal }) =>
      recyclingCenterService.detail(
        id,
        signal
      ),

    enabled:
      Boolean(scope.userId && id) &&
      (
        scope.role === "admin" ||
        scope.role === "operator"
      ),
  });
}

// =====================================
// Administrator Recycling Centers
// =====================================

export function useAdminRecyclingCenters(
  scope: ProtectedQueryScope,

  query?: AdminRecyclingCenterListQuery
) {
  const keys =
    QUERY_KEYS.protected.forScope(
      scope
    );

  return useQuery({
    queryKey:
      keys.recyclingCenters.list(query),

    queryFn: ({ signal }) =>
      adminRecyclingCenterService.list(
        query,
        signal
      ),

    enabled:
      Boolean(scope.userId) &&
      scope.role === "admin",
  });
}

export function useAdminRecyclingCenter(
  scope: ProtectedQueryScope,

  id: string
) {
  const keys =
    QUERY_KEYS.protected.forScope(
      scope
    );

  return useQuery({
    queryKey:
      keys.recyclingCenters.detail(id),

    queryFn: ({ signal }) =>
      adminRecyclingCenterService.detail(
        id,
        signal
      ),

    enabled:
      Boolean(scope.userId && id) &&
      scope.role === "admin",
  });
}
