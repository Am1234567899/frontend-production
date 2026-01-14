import { createApi } from '@reduxjs/toolkit/query/react';
import baseQueryWithReauth from '../../../utils/apiClient';

export const developmentApi = createApi({
  reducerPath: 'developmentApi',
  baseQuery: baseQueryWithReauth,
  keepUnusedDataFor: 0, // Disable caching
  tagTypes: ['Development', 'Services'],
  endpoints: (builder) => ({
    // Get all modules
    getModules: builder.query({
      query: (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        return {
          url: `/Shared/modules/${queryString ? `?${queryString}` : ''}`,
          method: 'GET',
        };
      },
      providesTags: ['Development'],
    }),

    // Get single module by ID
    getModule: builder.query({
      query: (id) => ({
        url: `/Shared/modules/${id}/`,
        method: 'GET',
      }),
      providesTags: (_result, _error, id) => [{ type: 'Development', id }],
    }),

    // Create new module
    createModule: builder.mutation({
      query: (moduleData) => ({
        url: '/Shared/modules/',
        method: 'POST',
        body: moduleData,
      }),
      transformResponse: (response) => {
        return response;
      },
      transformErrorResponse: (response) => {
        // Handle validation errors
        if (response.data) {
          return {
            status: response.status,
            errors: response.data,
          };
        }
        return response;
      },
      invalidatesTags: ['Development'],
    }),

    // Update module
    updateModule: builder.mutation({
      query: ({ id, ...moduleData }) => ({
        url: `/Shared/modules/${id}/`,
        method: 'PATCH', // Use PATCH for partial updates
        body: moduleData,
      }),
      transformResponse: (response) => {
        return response;
      },
      transformErrorResponse: (response) => {
        if (response.data) {
          return {
            status: response.status,
            errors: response.data,
          };
        }
        return response;
      },
      invalidatesTags: (_result, _error, { id }) => [{ type: 'Development', id }],
    }),

    // Search modules
    searchModules: builder.query({
      query: (searchTerm) => ({
        url: `/Shared/modules/?search=${encodeURIComponent(searchTerm)}`,
        method: 'GET',
      }),
      providesTags: ['Development'],
    }),

    // ========== Service Endpoints ==========

    // Get all services
    getServices: builder.query({
      query: (params = {}) => {
        const queryString = new URLSearchParams(params).toString();
        return {
          url: `/Shared/services/${queryString ? `?${queryString}` : ''}`,
          method: 'GET',
        };
      },
      providesTags: ['Services'],
    }),

    // Get single service by ID
    getService: builder.query({
      query: (id) => ({
        url: `/Shared/services/${id}/`,
        method: 'GET',
      }),
      providesTags: (_result, _error, id) => [{ type: 'Services', id }],
    }),

    // Create new service
    createService: builder.mutation({
      query: (serviceData) => ({
        url: '/Shared/services/',
        method: 'POST',
        body: serviceData,
      }),
      transformResponse: (response) => {
        return response;
      },
      transformErrorResponse: (response) => {
        // Handle validation errors
        if (response.data) {
          return {
            status: response.status,
            errors: response.data,
          };
        }
        return response;
      },
      invalidatesTags: ['Services'],
    }),

    // Update service
    updateService: builder.mutation({
      query: ({ id, ...serviceData }) => ({
        url: `/Shared/services/${id}/`,
        method: 'PATCH',
        body: serviceData,
      }),
      transformResponse: (response) => {
        return response;
      },
      transformErrorResponse: (response) => {
        if (response.data) {
          return {
            status: response.status,
            errors: response.data,
          };
        }
        return response;
      },
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Services', id },
        'Services',
      ],
    }),

    // POST - Custom list for services (for DynamicListPage)
    postServicesCustomList: builder.query({
      query: (params) => ({
        url: '/Shared/services/custom_list/',
        method: 'POST',
        body: params,
      }),
      providesTags: ['Services'],
      keepUnusedDataFor: 0,
    }),

    // POST - Custom list for modules (for DynamicListPage)
    postModulesCustomList: builder.query({
      query: (params) => ({
        url: '/Shared/modules/custom_list/',
        method: 'POST',
        body: params,
      }),
      providesTags: ['Development'],
      keepUnusedDataFor: 0,
    }),
  }),
});

export const {
  useGetModulesQuery,
  useGetModuleQuery,
  useCreateModuleMutation,
  useUpdateModuleMutation,
  useSearchModulesQuery,
  useGetServicesQuery,
  useGetServiceQuery,
  useCreateServiceMutation,
  useUpdateServiceMutation,
  // Custom list queries for DynamicListPage
  usePostServicesCustomListQuery,
  useLazyPostServicesCustomListQuery,
  usePostModulesCustomListQuery,
  useLazyPostModulesCustomListQuery,
} = developmentApi;
