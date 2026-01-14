import { createApi } from '@reduxjs/toolkit/query/react';
import baseQueryWithReauth from '../../../utils/apiClient';

export const commentHistoryApi = createApi({
  reducerPath: 'commentHistoryApi',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Comments', 'History', 'Version'],
  endpoints: (builder) => ({
    // Get comments for a record
    getComments: builder.query({
      query: ({ id, serviceName, moduleSlug }) =>
        `${serviceName}/${moduleSlug}/comments/?id=${id}`,
      providesTags: (result, error, { id }) => [{ type: 'Comments', id }],
    }),

    // Create a new comment
    createComment: builder.mutation({
      queryFn: async ({ id, comment, serviceName, moduleSlug }, _api, _extraOptions, baseQuery) => {
        if (!serviceName || !moduleSlug || !id) {
          return { error: { status: 'CUSTOM_ERROR', error: 'Missing required parameters' } };
        }
        return baseQuery({
          url: `${serviceName}/${moduleSlug}/comments/`,
          method: 'POST',
          body: { comment, id },
        });
      },
      invalidatesTags: (result, error, { id }) => [{ type: 'Comments', id }],
    }),

    // Get history for a record
    getHistory: builder.query({
      query: ({ id, serviceName, moduleSlug }) =>
        `${serviceName}/${moduleSlug}/history/${id}/`,
      providesTags: (result, error, { id }) => [{ type: 'History', id }],
    }),

    // Get version details
    getVersion: builder.query({
      query: ({ historyId, serviceName, moduleSlug }) =>
        `${serviceName}/${moduleSlug}/version/${historyId}/`,
      providesTags: (result, error, { historyId }) => [{ type: 'Version', id: historyId }],
    }),
  }),
});

export const {
  useGetCommentsQuery,
  useCreateCommentMutation,
  useGetHistoryQuery,
  useGetVersionQuery,
} = commentHistoryApi;
