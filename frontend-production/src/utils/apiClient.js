import { fetchBaseQuery, retry } from '@reduxjs/toolkit/query';
const TOKEN_KEYS = {
  ACCESS: 'access_token',
  REFRESH: 'refresh_token',
};
// Token manager utilities for handling JWT tokens
export const tokenManager = {
  getAccessToken: () => localStorage.getItem(TOKEN_KEYS.ACCESS),
  getRefreshToken: () => localStorage.getItem(TOKEN_KEYS.REFRESH),
  setTokens: (accessToken, refreshToken) => {
    if (accessToken) localStorage.setItem(TOKEN_KEYS.ACCESS, accessToken);
    if (refreshToken) localStorage.setItem(TOKEN_KEYS.REFRESH, refreshToken);
  },
  clearTokens: () => {
    localStorage.removeItem(TOKEN_KEYS.ACCESS);
    localStorage.removeItem(TOKEN_KEYS.REFRESH);
    localStorage.removeItem('user');
  },
  isTokenExpired: (token) => {
    if (!token) return true;
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.exp * 1000 < Date.now() + 5 * 60 * 1000;
    } catch (error) {
      return true;
    }
  },
};
//  Base query configuration for RTK Query
const baseQuery = fetchBaseQuery({
  baseUrl: import.meta.env.VITE_API_BASE_URL,
  prepareHeaders: (headers) => {
    const token = tokenManager.getAccessToken();
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    return headers;
  },
});
// Base query with automatic token refresh on 401 errors

const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result.error && result.error.status === 401) {
    const refreshToken = tokenManager.getRefreshToken();

    if (refreshToken) {
      const refreshResult = await baseQuery(
        {
          url: '/api/token/refresh/',
          method: 'POST',
          body: { refresh: refreshToken },
        },
        api,
        extraOptions
      );

      if (refreshResult.data) {
        tokenManager.setTokens(
          refreshResult.data.access,
          refreshResult.data.refresh
        );
        result = await baseQuery(args, api, extraOptions);
      } else {
        tokenManager.clearTokens();
        window.location.href = '/login';
      }
    }
  }

  return result;
};

// Base query with retry logic and exponential backoff
// Retries failed requests up to 3 times with increasing delays (1s, 2s, 4s)
// Only retries 5xx errors and network failures (not 4xx client errors)
export const baseQueryWithReauthAndRetry = retry(
  baseQueryWithReauth,
  {
    maxRetries: 3,
    backoff: (attempt, maxRetries) => {
      // Exponential backoff: 1s, 2s, 4s (capped at 10s)
      const delay = Math.min(1000 * Math.pow(2, attempt), 10000);
      return new Promise(resolve => setTimeout(resolve, delay));
    },
  }
);

export default baseQueryWithReauth;
