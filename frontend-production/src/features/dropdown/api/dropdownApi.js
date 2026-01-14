import { createApi, skipToken, } from "@reduxjs/toolkit/query/react";
import { baseQueryWithReauthAndRetry } from "../../../utils/apiClient";
import { serializeDropdownParams } from "../utils/queryHelpers";

const dropdownApi = createApi({
    reducerPath: "dropdownApi",
    baseQuery: baseQueryWithReauthAndRetry,
    endpoints: (builder) => ({
        fetchRelatedFieldData: builder.query({
            query: (dropdownurl) => {
                if (!dropdownurl) return skipToken;
                return `/${dropdownurl}`;
            },
            transformErrorResponse: (response, meta, arg) => ({
                status: response.status,
                message: response.data?.detail || 'Failed to fetch dropdown data',
                errors: response.data,
                originalArgs: arg,
            }),
            providesTags: (result, error, dropdownurl) =>
                dropdownurl ? [{ type: "Dropdown", id: dropdownurl }] : [],
            keepUnusedDataFor: 0,
            refetchOnMountOrArgChange: false,
        }),
        fetchrelatedFieldInfiniteData: builder.query({
            query: (params) => {
                let { url, page, page_size, search } = serializeDropdownParams(params);
                if (!url) return skipToken;

                // Remove leading slash if present to avoid double slashes
                url = url.startsWith('/') ? url.slice(1) : url;

                // Check if URL already has query parameters
                const separator = url.includes('?') ? '&' : '?';

                // Check if URL already has filter_type or search params (for custom filtering)
                const hasCustomFilters = url.includes('filter_type=') || url.includes('search=');

                // Only add search param if no custom filters exist and search has a value
                if (hasCustomFilters) {
                    return `/${url}${separator}page=${page}&page_size=${page_size}`;
                } else {
                    return `/${url}${separator}page=${page}&page_size=${page_size}&search=${search}`;
                }
            },
            transformErrorResponse: (response, meta, arg) => ({
                status: response.status,
                message: response.data?.detail || 'Failed to fetch dropdown data',
                errors: response.data,
                originalArgs: arg,
            }),
            keepUnusedDataFor: 0,
            refetchOnMountOrArgChange: false,
        }),
    }),
});

export const { useFetchRelatedFieldDataQuery, useLazyFetchRelatedFieldDataQuery, useLazyFetchrelatedFieldInfiniteDataQuery, useFetchrelatedFieldInfiniteDataQuery, } = dropdownApi;
export default dropdownApi;
    