

import { useEffect } from 'react';
import { useFetchrelatedFieldInfiniteDataQuery, useFetchRelatedFieldDataQuery } from '../api/dropdownApi';
import { useDebounce } from './useDebounce';

// Debounced dropdown hook for infinite scrolling
export function useDebouncedDropdownInfinite({ url, page = 1, page_size = 15, search = '', debounceMs = 300, skip = false, onError }) {
  // stop api call every keystroke------->
  const debouncedSearch = useDebounce(search, debounceMs);
  const queryResult = useFetchrelatedFieldInfiniteDataQuery({ url, page, page_size, search: debouncedSearch }, { skip: skip || !url });

  // Handle errors using callback-------->
  useEffect(() => {
    if (queryResult.isError && onError) {
      onError(queryResult.error);
    }
  }, [queryResult.isError, queryResult.error, onError]);

  return {
    ...queryResult,
    // useful for showing "typing..." indicator
    isSearching: search !== debouncedSearch,
    // The actual search value being used in the API call
    debouncedSearch
  };
}

// Simple dropdown hook
export function useDropdownSimple(url, { skip = false, onError } = {}) {

  // Fetch related field data
  const queryResult = useFetchRelatedFieldDataQuery(url, { skip: skip || !url });
  // Handle errors using callback-------->
  useEffect(() => {
    if (queryResult.isError && onError) {
      onError(queryResult.error);
    }
  }, [queryResult.isError, queryResult.error, onError]);

  return queryResult;
}
