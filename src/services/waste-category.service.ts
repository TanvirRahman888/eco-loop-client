
import {
  API_ENDPOINTS,
} from "@/config/api-endpoints";

import {
  apiRequest,
} from "@/lib/api/client";

import {
  normalizePaginatedResponse,
  unwrapData,
} from "@/lib/api/response";

import type {
  WasteCategoryListQuery,
  AdminWasteCategoryListQuery,
  CreateWasteCategoryInput,
  UpdateWasteCategoryInput,
  WasteCategoryListResponse,
  WasteCategoryDetailResponse,
  AdminWasteCategoryListResponse,
  AdminWasteCategoryDetailResponse,
  CreateWasteCategoryResponse,
  UpdateWasteCategoryResponse,
  RemoveWasteCategoryResponse,
} from "@/types/waste-category";

// =====================================
// Public Waste Category Services
// =====================================

export const wasteCategoryService =
  Object.freeze({
    async list(
      query?: WasteCategoryListQuery,

      signal?: AbortSignal
    ) {
      const response = await apiRequest<
        WasteCategoryListResponse,
        never,
        WasteCategoryListQuery
      >(
        API_ENDPOINTS.public
          .wasteCategories.list,

        {
          auth: "none",

          query,

          signal,
        }
      );

      return normalizePaginatedResponse(
        response
      );
    },

    async detail(
      id: string,

      signal?: AbortSignal
    ) {
      const response = await apiRequest<
        WasteCategoryDetailResponse
      >(
        API_ENDPOINTS.public
          .wasteCategories.detail(id),

        {
          auth: "none",

          signal,
        }
      );

      return unwrapData(response);
    },
  });

// =====================================
// Administrator Waste Category Services
// =====================================

export const adminWasteCategoryService =
  Object.freeze({
    async list(
      query?: AdminWasteCategoryListQuery,

      signal?: AbortSignal
    ) {
      const response = await apiRequest<
        AdminWasteCategoryListResponse,
        never,
        AdminWasteCategoryListQuery
      >(
        API_ENDPOINTS.admin
          .wasteCategories.list,

        {
          query,

          signal,
        }
      );

      return normalizePaginatedResponse(
        response
      );
    },

    async detail(
      id: string,

      signal?: AbortSignal
    ) {
      const response = await apiRequest<
        AdminWasteCategoryDetailResponse
      >(
        API_ENDPOINTS.admin
          .wasteCategories.detail(id),

        { signal }
      );

      return unwrapData(response);
    },

    async create(
      input: CreateWasteCategoryInput
    ) {
      const response = await apiRequest<
        CreateWasteCategoryResponse,
        CreateWasteCategoryInput
      >(
        API_ENDPOINTS.admin
          .wasteCategories.create,

        {
          method: "POST",

          body: input,
        }
      );

      return unwrapData(response);
    },

    async update(
      id: string,

      input: UpdateWasteCategoryInput
    ) {
      const response = await apiRequest<
        UpdateWasteCategoryResponse,
        UpdateWasteCategoryInput
      >(
        API_ENDPOINTS.admin
          .wasteCategories.update(id),

        {
          method: "PATCH",

          body: input,
        }
      );

      return unwrapData(response);
    },

    async remove(id: string) {
      const response = await apiRequest<
        RemoveWasteCategoryResponse
      >(
        API_ENDPOINTS.admin
          .wasteCategories.remove(id),

        {
          method: "DELETE",
        }
      );

      return unwrapData(response);
    },
  });
