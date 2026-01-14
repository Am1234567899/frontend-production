import { createApi } from '@reduxjs/toolkit/query/react';
import baseQueryWithReauth from '../../utils/apiClient';

export const teachersApi = createApi({
  reducerPath: 'teachersApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Teachers'],
  endpoints: (builder) => ({
    // POST list query with filters, pagination, sorting
    postTeachersCustomListNew: builder.query({
      query: (params) => ({
        url: '/teacher/Teachers/custom_list/',
        method: 'POST',
        body: params,
      }),
      keepUnusedDataFor: 0,
    }),
    // Delete single teacher
    deleteTeacher: builder.mutation({
      query: (id) => ({
        url: `/teacher/${id}/`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Teachers'],
    }),
    // Bulk delete teachers
    bulkDeleteTeachers: builder.mutation({
      query: ({ ids }) => ({
        url: '/teacher/bulk-delete/',
        method: 'POST',
        body: { ids },
      }),
      invalidatesTags: ['Teachers'],
    }),
  }),
});

export const {
  usePostTeachersCustomListNewQuery,
  useLazyPostTeachersCustomListNewQuery,
  useDeleteTeacherMutation,
  useBulkDeleteTeachersMutation,
} = teachersApi;
