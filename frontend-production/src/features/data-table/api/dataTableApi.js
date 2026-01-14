import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

/**
 * RTK Query API for server-side data table operations
 * This is a base API that can be extended for specific table data
 */
export const dataTableApi = createApi({
  reducerPath: 'dataTableApi',
  baseQuery: fetchBaseQuery({
    baseUrl: '/api',
    prepareHeaders: (headers, { getState }) => {
      // Add auth token if available
      const token = getState()?.auth?.token;
      if (token) {
        headers.set('Authorization', `Bearer ${token}`);
      }
      return headers;
    },
  }),
  tagTypes: ['TableData'],
  endpoints: (builder) => ({
    // Generic table data fetch endpoint
    fetchTableData: builder.query({
      query: ({ endpoint, params }) => ({
        url: endpoint,
        params: serializeTableParams(params),
      }),
      providesTags: (result, error, { endpoint }) => [
        { type: 'TableData', id: endpoint },
      ],
    }),
  }),
});

/**
 * Serialize table parameters for API request
 * Converts TanStack Table state to API query parameters
 */
export const serializeTableParams = (params = {}) => {
  const {
    pageIndex = 0,
    pageSize = 10,
    sorting = [],
    columnFilters = [],
    globalFilter = '',
  } = params;

  const queryParams = {
    page: pageIndex + 1,
    page_size: pageSize,
  };

  // Handle sorting
  if (sorting.length > 0) {
    const sortField = sorting[0].id;
    const sortOrder = sorting[0].desc ? '-' : '';
    queryParams.ordering = `${sortOrder}${sortField}`;
  }

  // Handle global search
  if (globalFilter) {
    queryParams.search = globalFilter;
  }

  // Handle column filters
  columnFilters.forEach((filter) => {
    const { id, value } = filter;

    if (value === undefined || value === null || value === '') {
      return;
    }

    // Handle different filter value types
    if (typeof value === 'object') {
      // Range filter (min/max or start/end)
      if (value.min !== undefined) queryParams[`${id}__gte`] = value.min;
      if (value.max !== undefined) queryParams[`${id}__lte`] = value.max;
      if (value.start !== undefined) queryParams[`${id}__gte`] = value.start;
      if (value.end !== undefined) queryParams[`${id}__lte`] = value.end;
    } else if (Array.isArray(value)) {
      // Multi-select filter
      queryParams[`${id}__in`] = value.join(',');
    } else {
      // Simple filter
      queryParams[id] = value;
    }
  });

  return queryParams;
};

/**
 * Parse API response to table format
 * Converts typical Django REST Framework pagination response
 */
export const parseTableResponse = (response) => {
  // Handle DRF pagination format
  if (response && typeof response === 'object') {
    if ('results' in response && 'count' in response) {
      return {
        data: response.results,
        totalCount: response.count,
        next: response.next,
        previous: response.previous,
      };
    }

    // Handle simple array response
    if (Array.isArray(response)) {
      return {
        data: response,
        totalCount: response.length,
      };
    }
  }

  return {
    data: [],
    totalCount: 0,
  };
};

/**
 * Hook to use table data with server-side operations
 */
export const useServerSideTable = (endpoint, tableState, options = {}) => {
  const { skip = false, ...queryOptions } = options;

  const { data, isLoading, isFetching, error, refetch } =
    dataTableApi.useFetchTableDataQuery(
      {
        endpoint,
        params: {
          pageIndex: tableState.pagination?.pageIndex ?? 0,
          pageSize: tableState.pagination?.pageSize ?? 10,
          sorting: tableState.sorting ?? [],
          columnFilters: tableState.columnFilters ?? [],
          globalFilter: tableState.globalFilter ?? '',
        },
      },
      { skip, ...queryOptions }
    );

  const parsed = parseTableResponse(data);

  return {
    data: parsed.data,
    totalCount: parsed.totalCount,
    isLoading,
    isFetching,
    error,
    refetch,
  };
};

export const { useFetchTableDataQuery, useLazyFetchTableDataQuery } = dataTableApi;

export default dataTableApi;
