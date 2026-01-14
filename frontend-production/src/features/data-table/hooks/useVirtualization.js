import { useRef, useCallback } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';
import { TABLE_DEFAULTS } from '../utils/defaults';

/**
 * Hook for virtual scrolling large datasets
 */
export function useVirtualization({
  rows = [],
  estimatedRowHeight = TABLE_DEFAULTS.estimatedRowHeight,
  overscan = TABLE_DEFAULTS.overscan,
  enabled = true,
}) {
  const parentRef = useRef(null);

  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: useCallback(() => estimatedRowHeight, [estimatedRowHeight]),
    overscan,
    enabled,
  });

  const virtualRows = virtualizer.getVirtualItems();
  const totalSize = virtualizer.getTotalSize();

  // Calculate padding for virtual scroll
  const paddingTop = virtualRows.length > 0 ? virtualRows[0]?.start || 0 : 0;
  const paddingBottom =
    virtualRows.length > 0
      ? totalSize - (virtualRows[virtualRows.length - 1]?.end || 0)
      : 0;

  // Scroll to row helper
  const scrollToRow = useCallback(
    (index, options = {}) => {
      virtualizer.scrollToIndex(index, {
        align: 'start',
        ...options,
      });
    },
    [virtualizer]
  );

  // Scroll to top
  const scrollToTop = useCallback(() => {
    if (parentRef.current) {
      parentRef.current.scrollTop = 0;
    }
  }, []);

  // Scroll to bottom
  const scrollToBottom = useCallback(() => {
    if (parentRef.current) {
      parentRef.current.scrollTop = parentRef.current.scrollHeight;
    }
  }, []);

  return {
    parentRef,
    virtualizer,
    virtualRows,
    totalSize,
    paddingTop,
    paddingBottom,
    scrollToRow,
    scrollToTop,
    scrollToBottom,
    isVirtualized: enabled && rows.length > 0,
  };
}

export default useVirtualization;
