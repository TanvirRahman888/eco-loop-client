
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
  ServiceAreaListQuery,
  AdminServiceAreaListQuery,
  CreateServiceAreaInput,
  UpdateServiceAreaInput,
  ServiceAreaListResponse,
  ServiceAreaDetailResponse,
  AdminServiceAreaListResponse,
  AdminServiceAreaDetailResponse,
  CreateServiceAreaResponse,
  UpdateServiceAreaResponse,
  RemoveServiceAreaResponse,
} from "@/types/service-area";

// =====================================
// Public Service Area Services
// =====================================

export const serviceAreaService =
  Object.freeze({
    async list(
      query?: ServiceAreaListQuery,

      signal?: AbortSignal
    ) {
      const response = await apiRequest<
        ServiceAreaListResponse,
        never,
        ServiceAreaListQuery
      >(
        API_ENDPOINTS.public
          .serviceAreas.list,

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
        ServiceAreaDetailResponse
      >(
        API_ENDPOINTS.public
          .serviceAreas.detail(id),

        {
          auth: "none",

          signal,
        }
      );

      return unwrapData(response);
    },
  });

// =====================================
// Administrator Service Area Services
// =====================================

export const adminServiceAreaService =
  Object.freeze({
    async list(
      query?: AdminServiceAreaListQuery,

      signal?: AbortSignal
    ) {
      const response = await apiRequest<
        AdminServiceAreaListResponse,
        never,
        AdminServiceAreaListQuery
      >(
        API_ENDPOINTS.admin
          .serviceAreas.list,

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
        AdminServiceAreaDetailResponse
      >(
        API_ENDPOINTS.admin
          .serviceAreas.detail(id),

        { signal }
      );

      return unwrapData(response);
    },

    async create(
      input: CreateServiceAreaInput
    ) {
      const response = await apiRequest<
        CreateServiceAreaResponse,
        CreateServiceAreaInput
      >(
        API_ENDPOINTS.admin
          .serviceAreas.create,

        {
          method: "POST",

          body: input,
        }
      );

      return unwrapData(response);
    },

    async update(
      id: string,

      input: UpdateServiceAreaInput
    ) {
      const response = await apiRequest<
        UpdateServiceAreaResponse,
        UpdateServiceAreaInput
      >(
        API_ENDPOINTS.admin
          .serviceAreas.update(id),

        {
          method: "PATCH",

          body: input,
        }
      );

      return unwrapData(response);
    },

    async remove(id: string) {
      const response = await apiRequest<
        RemoveServiceAreaResponse
      >(
        API_ENDPOINTS.admin
          .serviceAreas.remove(id),

        {
          method: "DELETE",
        }
      );

      return unwrapData(response);
    },
  });
