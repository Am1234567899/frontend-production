import { createApi } from '@reduxjs/toolkit/query/react';
import baseQueryWithReauth from '../../utils/apiClient';

export const classroomsApi = createApi({
  reducerPath: 'classroomsApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Classrooms'],
  endpoints: (builder) => ({
    // GET - List all classrooms
    getClassrooms: builder.query({
      query: (params) => ({
        url: '/classroom/classrooms/',
        method: 'GET',
        params,
      }),
      providesTags: ['Classrooms'],
    }),

    // GET - Get single classroom by ID
    getClassroom: builder.query({
      query: (id) => ({
        url: `/classroom/classrooms/${id}/`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'Classrooms', id }],
    }),

    // POST - Create new classroom
    createClassroom: builder.mutation({
      query: (data) => ({
        url: '/classroom/classrooms/',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Classrooms'],
    }),

    // PUT - Update classroom (full update)
    updateClassroom: builder.mutation({
      query: ({ id, data }) => ({
        url: `/classroom/classrooms/${id}/`,
        method: 'PUT',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Classrooms', id }, 'Classrooms'],
    }),

    // PATCH - Partial update classroom
    patchClassroom: builder.mutation({
      query: ({ id, data }) => ({
        url: `/classroom/classrooms/${id}/`,
        method: 'PATCH',
        body: data,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Classrooms', id }, 'Classrooms'],
    }),

    // DELETE - Delete single classroom
    deleteClassroom: builder.mutation({
      query: (id) => ({
        url: `/classroom/classrooms/${id}/`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Classrooms'],
    }),

    // POST - Bulk activate classrooms
    bulkActivateClassrooms: builder.mutation({
      query: (ids) => ({
        url: '/classroom/classrooms/bulk-active/',
        method: 'POST',
        body: { ids },
      }),
      invalidatesTags: ['Classrooms'],
    }),

    // POST - Bulk approve classrooms
    bulkApproveClassrooms: builder.mutation({
      query: (ids) => ({
        url: '/classroom/classrooms/bulk-approve/',
        method: 'POST',
        body: { ids },
      }),
      invalidatesTags: ['Classrooms'],
    }),

    // POST - Bulk create classrooms
    bulkCreateClassrooms: builder.mutation({
      query: (data) => ({
        url: '/classroom/classrooms/bulk-create/',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Classrooms'],
    }),

    // POST - Bulk delete classrooms
    bulkDeleteClassrooms: builder.mutation({
      query: (ids) => ({
        url: '/classroom/classrooms/bulk-delete/',
        method: 'POST',
        body: { ids },
      }),
      invalidatesTags: ['Classrooms'],
    }),

    // POST - Bulk deactivate classrooms (inactive)
    bulkDeactivateClassrooms: builder.mutation({
      query: (ids) => ({
        url: '/classroom/classrooms/bulk-inactive/',
        method: 'POST',
        body: { ids },
      }),
      invalidatesTags: ['Classrooms'],
    }),

    // POST - Bulk lock classrooms
    bulkLockClassrooms: builder.mutation({
      query: (ids) => ({
        url: '/classroom/classrooms/bulk-lock/',
        method: 'POST',
        body: { ids },
      }),
      invalidatesTags: ['Classrooms'],
    }),

    // POST - Bulk restore classrooms
    bulkRestoreClassrooms: builder.mutation({
      query: (ids) => ({
        url: '/classroom/classrooms/bulk-restore/',
        method: 'POST',
        body: { ids },
      }),
      invalidatesTags: ['Classrooms'],
    }),

    // POST - Bulk unapprove classrooms
    bulkUnapproveClassrooms: builder.mutation({
      query: (ids) => ({
        url: '/classroom/classrooms/bulk-unapprove/',
        method: 'POST',
        body: { ids },
      }),
      invalidatesTags: ['Classrooms'],
    }),

    // POST - Bulk unlock classrooms
    bulkUnlockClassrooms: builder.mutation({
      query: (ids) => ({
        url: '/classroom/classrooms/bulk-unlock/',
        method: 'POST',
        body: { ids },
      }),
      invalidatesTags: ['Classrooms'],
    }),

    // POST - Bulk update classrooms
    bulkUpdateClassrooms: builder.mutation({
      query: (data) => ({
        url: '/classroom/classrooms/bulk-update/',
        method: 'POST',
        body: data,
      }),
      invalidatesTags: ['Classrooms'],
    }),

    // POST - Add classroom comment
    addClassroomComment: builder.mutation({
      query: ({ id, comment }) => ({
        url: `/classroom/classrooms/${id}/add-comment/`,
        method: 'POST',
        body: { comment },
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Classrooms', id }],
    }),

    // PATCH - Update classroom comment
    updateClassroomComment: builder.mutation({
      query: ({ id, comment_id, comment }) => ({
        url: `/classroom/classrooms/${id}/comment/${comment_id}/`,
        method: 'PATCH',
        body: { comment },
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Classrooms', id }],
    }),

    // DELETE - Delete classroom comment
    deleteClassroomComment: builder.mutation({
      query: ({ id, comment_id }) => ({
        url: `/classroom/classrooms/${id}/comment/${comment_id}/delete/`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Classrooms', id }],
    }),

    // GET - List classroom comments
    getClassroomComments: builder.query({
      query: (id) => ({
        url: `/classroom/classrooms/${id}/comments/`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'Classrooms', id }],
    }),

    // GET - Get classroom history
    getClassroomHistory: builder.query({
      query: (id) => ({
        url: `/classroom/classrooms/${id}/history/`,
        method: 'GET',
      }),
      providesTags: (result, error, id) => [{ type: 'Classrooms', id }],
    }),

    // GET - Get classroom version detail
    getClassroomVersion: builder.query({
      query: ({ id, version_id }) => ({
        url: `/classroom/classrooms/${id}/version/${version_id}/`,
        method: 'GET',
      }),
      providesTags: (result, error, { id }) => [{ type: 'Classrooms', id }],
    }),

    // POST - Custom list query with filters, pagination, sorting
    postClassroomsCustomList: builder.query({
      query: (params) => ({
        url: '/classroom/classrooms/custom-list/',
        method: 'POST',
        body: params,
      }),
      providesTags: ['Classrooms'],
      keepUnusedDataFor: 0,
    }),

    // GET - Dropdown list
    getClassroomsDropdown: builder.query({
      query: (params) => ({
        url: '/classroom/classrooms/dropdown/',
        method: 'GET',
        params,
      }),
      providesTags: ['Classrooms'],
    }),

    // GET - Export classrooms
    exportClassrooms: builder.query({
      query: (params) => ({
        url: '/classroom/classrooms/export/',
        method: 'GET',
        params,
        responseHandler: (response) => response.blob(),
      }),
    }),
  }),
});

export const {
  // Basic CRUD
  useGetClassroomsQuery,
  useLazyGetClassroomsQuery,
  useGetClassroomQuery,
  useLazyGetClassroomQuery,
  useCreateClassroomMutation,
  useUpdateClassroomMutation,
  usePatchClassroomMutation,
  useDeleteClassroomMutation,

  // Bulk operations
  useBulkActivateClassroomsMutation,
  useBulkApproveClassroomsMutation,
  useBulkCreateClassroomsMutation,
  useBulkDeleteClassroomsMutation,
  useBulkDeactivateClassroomsMutation,
  useBulkLockClassroomsMutation,
  useBulkRestoreClassroomsMutation,
  useBulkUnapproveClassroomsMutation,
  useBulkUnlockClassroomsMutation,
  useBulkUpdateClassroomsMutation,

  // Comments
  useAddClassroomCommentMutation,
  useUpdateClassroomCommentMutation,
  useDeleteClassroomCommentMutation,
  useGetClassroomCommentsQuery,
  useLazyGetClassroomCommentsQuery,

  // History & Versions
  useGetClassroomHistoryQuery,
  useLazyGetClassroomHistoryQuery,
  useGetClassroomVersionQuery,
  useLazyGetClassroomVersionQuery,

  // Utilities
  usePostClassroomsCustomListQuery,
  useLazyPostClassroomsCustomListQuery,
  useGetClassroomsDropdownQuery,
  useLazyGetClassroomsDropdownQuery,
  useExportClassroomsQuery,
  useLazyExportClassroomsQuery,
} = classroomsApi;
