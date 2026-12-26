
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
  RecyclingCenterListQuery,
  AdminRecyclingCenterListQuery,
  CreateRecyclingCenterInput,
  UpdateRecyclingCenterInput,
  RecyclingCenterListResponse,
  RecyclingCenterDetailResponse,
  AdminRecyclingCenterListResponse,
  AdminRecyclingCenterDetailResponse,
  CreateRecyclingCenterResponse,
  UpdateRecyclingCenterResponse,
  RemoveRecyclingCenterResponse,
} from "@/types/recycling-center";

// =====================================
// Active Recycling Center Services
// =====================================

export const recyclingCenterService =
  Object.freeze({
    async list(
      query?: RecyclingCenterListQuery,

      signal?: AbortSignal
    ) {
      const response = await apiRequest<
        RecyclingCenterListResponse,
        never,
        RecyclingCenterListQuery
      >(
        API_ENDPOINTS.management
          .recyclingCenters.list,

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
        RecyclingCenterDetailResponse
      >(
        API_ENDPOINTS.management
          .recyclingCenters.detail(id),

        { signal }
      );

      return unwrapData(response);
    },
  });

// =====================================
// Administrator Recycling Center Services
// =====================================

export const adminRecyclingCenterService =
  Object.freeze({
    async list(
      query?: AdminRecyclingCenterListQuery,

      signal?: AbortSignal
    ) {
      const response = await apiRequest<
        AdminRecyclingCenterListResponse,
        never,
        AdminRecyclingCenterListQuery
      >(
        API_ENDPOINTS.admin
          .recyclingCenters.list,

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
        AdminRecyclingCenterDetailResponse
      >(
        API_ENDPOINTS.admin
          .recyclingCenters.detail(id),

        { signal }
      );

      return unwrapData(response);
    },

    async create(
      input: CreateRecyclingCenterInput
    ) {
      const response = await apiRequest<
        CreateRecyclingCenterResponse,
        CreateRecyclingCenterInput
      >(
        API_ENDPOINTS.admin
          .recyclingCenters.create,

        {
          method: "POST",

          body: input,
        }
      );

      return unwrapData(response);
    },

    async update(
      id: string,

      input: UpdateRecyclingCenterInput
    ) {
      const response = await apiRequest<
        UpdateRecyclingCenterResponse,
        UpdateRecyclingCenterInput
      >(
        API_ENDPOINTS.admin
          .recyclingCenters.update(id),

        {
          method: "PATCH",

          body: input,
        }
      );

      return unwrapData(response);
    },

    async remove(id: string) {
      const response = await apiRequest<
        RemoveRecyclingCenterResponse
      >(
        API_ENDPOINTS.admin
          .recyclingCenters.remove(id),

        {
          method: "DELETE",
        }
      );

      return unwrapData(response);
    },
  });
