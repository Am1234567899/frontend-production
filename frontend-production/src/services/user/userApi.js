import { createApi } from '@reduxjs/toolkit/query/react';
import baseQueryWithReauth from '../../utils/apiClient';

export const userApi = createApi({
  reducerPath: 'userApi',
  baseQuery: baseQueryWithReauth,
  endpoints: (builder) => ({
    getUserAppModules: builder.query({
      query: () => '/user/UserAppModuleList/modules/',
    }),
    getModuleData: builder.mutation({
      query: ({ module_slug, source_page = "list" }) => ({
        url: "/user/get-moduledata/",
        method: "POST",
        body: {
          module_slug,
          source_page,
        },
      }),
      keepUnusedDataFor: 0,
    }),
  }),
});

export const { useGetUserAppModulesQuery, useGetModuleDataMutation } = userApi;
