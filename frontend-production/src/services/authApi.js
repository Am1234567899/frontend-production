import { createApi } from '@reduxjs/toolkit/query/react';
import baseQueryWithReauth, { tokenManager } from '../utils/apiClient';
export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: baseQueryWithReauth,
  keepUnusedDataFor: 0,
  endpoints: (builder) => ({
    // Login
    login: builder.mutation({
      query: ({ username, password }) => ({
        url: '/user/login/',
        method: 'POST',
        body: { username, password },
      }),
      transformResponse: (response, _meta, arg) => {
        const accessToken = response.token?.access || response.access;
        const refreshToken = response.token?.refresh || response.refresh;
        if (!accessToken || !refreshToken) {
          throw new Error('Invalid response: missing tokens');
        }
        tokenManager.setTokens(accessToken, refreshToken);
        let user = response.user;
        if (!user) {
          user = {
            id: response.user_id || '1',
            username: arg.username,
            name: arg.username,
            avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(arg.username)}&background=0066ff&color=fff`,
            role: 'User',
          };
        }
        localStorage.setItem('user', JSON.stringify(user));
        return {
          user,
          access: accessToken,
          refresh: refreshToken,
          message: response.msg,
        };
      },
    }),

    //  Logout
    logout: builder.mutation({
      query: () => {
        const refreshToken = tokenManager.getRefreshToken();
        return {
          url: '/user/logout/',
          method: 'POST',
          body: { refresh_token: refreshToken },
        };
      },
      async onQueryStarted(_arg, { queryFulfilled }) {
        try {
          await queryFulfilled;
        } catch (error) {
        } finally {
          tokenManager.clearTokens();
        }
      },
    }),

    // Verify Token
    verifyToken: builder.query({
      query: () => {
        const accessToken = tokenManager.getAccessToken();
        return {
          url: '/api/token/verify/',
          method: 'POST',
          body: { token: accessToken },
        };
      },
      transformResponse: () => true,
      transformErrorResponse: () => {
        tokenManager.clearTokens();
        return false;
      },
    }),

  }),
});
export const { useLoginMutation, useLogoutMutation, useVerifyTokenQuery } = authApi;
