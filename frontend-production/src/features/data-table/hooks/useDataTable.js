import { useState, useEffect, useMemo, useCallback } from 'react';
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getExpandedRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFacetedMinMaxValues,
} from '@tanstack/react-table';
import { filterFns } from '../utils/filterFunctions';
import { TABLE_DEFAULTS } from '../utils/defaults';

/**
 * Main hook that wraps TanStack's useReactTable with additional features
 */
export function useDataTable({
  // Core data
  data = [],
  columns = [],
  rowIdKey = 'id',

  // Server-side mode
  serverSide = false,
  totalCount = 0,

  // Feature flags
  enableSorting = true,
  enableMultiSort = false,
  enableFiltering = true,
  enableGlobalFilter = true,
  enablePagination = true,
  enableRowSelection = false,
  enableMultiRowSelection = true,
  enableExpanding = false,
  enableColumnResizing = true,
  enableColumnPinning = false,

  // Initial states
  initialSorting = [],
  initialFilters = [],
  initialGlobalFilter = '',
  initialPagination = { pageIndex: 0, pageSize: TABLE_DEFAULTS.pageSize },
  initialRowSelection = {},
  initialColumnVisibility = {},
  initialColumnPinning = { left: [], right: [] },
  initialExpanded = {},

  // Callbacks
  onStateChange,
  onSortingChange: onSortingChangeProp,
  onFiltersChange: onFiltersChangeProp,
  onGlobalFilterChange: onGlobalFilterChangeProp,
  onPaginationChange: onPaginationChangeProp,
  onRowSelectionChange: onRowSelectionChangeProp,
  onColumnVisibilityChange: onColumnVisibilityChangeProp,
  onExpandedChange: onExpandedChangeProp,

  // Options
  getRowCanSelect,
  getRowCanExpand,
  getSubRows,
  autoResetPageIndex = true,
  debugTable = false,
} = {}) {
  // Sorting state
  const [sorting, setSorting] = useState(initialSorting);

  // Filter states
  const [columnFilters, setColumnFilters] = useState(initialFilters);
  const [globalFilter, setGlobalFilter] = useState(initialGlobalFilter);

  // Pagination state
  const [pagination, setPagination] = useState(initialPagination);

  // Selection state
  const [rowSelection, setRowSelection] = useState(initialRowSelection);

  // Column states
  const [columnVisibility, setColumnVisibility] = useState(initialColumnVisibility);
  const [columnPinning, setColumnPinning] = useState(initialColumnPinning);
  const [columnSizing, setColumnSizing] = useState({});
  const [columnOrder, setColumnOrder] = useState([]);

  // Expansion state
  const [expanded, setExpanded] = useState(initialExpanded);

  // Handlers with callbacks
  const handleSortingChange = useCallback(
    (updater) => {
      setSorting((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        onSortingChangeProp?.(next);
        return next;
      });
    },
    [onSortingChangeProp]
  );

  const handleColumnFiltersChange = useCallback(
    (updater) => {
      setColumnFilters((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        onFiltersChangeProp?.(next);
        return next;
      });
    },
    [onFiltersChangeProp]
  );

  const handleGlobalFilterChange = useCallback(
    (value) => {
      setGlobalFilter(value);
      onGlobalFilterChangeProp?.(value);
    },
    [onGlobalFilterChangeProp]
  );

  const handlePaginationChange = useCallback(
    (updater) => {
      setPagination((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        onPaginationChangeProp?.(next);
        return next;
      });
    },
    [onPaginationChangeProp]
  );

  const handleRowSelectionChange = useCallback(
    (updater) => {
      setRowSelection((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        onRowSelectionChangeProp?.(next);
        return next;
      });
    },
    [onRowSelectionChangeProp]
  );

  const handleColumnVisibilityChange = useCallback(
    (updater) => {
      setColumnVisibility((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        onColumnVisibilityChangeProp?.(next);
        return next;
      });
    },
    [onColumnVisibilityChangeProp]
  );

  const handleExpandedChange = useCallback(
    (updater) => {
      setExpanded((prev) => {
        const next = typeof updater === 'function' ? updater(prev) : updater;
        onExpandedChangeProp?.(next);
        return next;
      });
    },
    [onExpandedChangeProp]
  );

  // Create table instance
  const table = useReactTable({
    data,
    columns,
    state: {
      sorting,
      columnFilters,
      globalFilter,
      pagination,
      rowSelection,
      columnVisibility,
      columnPinning,
      columnSizing,
      columnOrder,
      expanded,
    },

    // State setters
    onSortingChange: handleSortingChange,
    onColumnFiltersChange: handleColumnFiltersChange,
    onGlobalFilterChange: handleGlobalFilterChange,
    onPaginationChange: handlePaginationChange,
    onRowSelectionChange: handleRowSelectionChange,
    onColumnVisibilityChange: handleColumnVisibilityChange,
    onColumnPinningChange: setColumnPinning,
    onColumnSizingChange: setColumnSizing,
    onColumnOrderChange: setColumnOrder,
    onExpandedChange: handleExpandedChange,

    // Row models
    getCoreRowModel: getCoreRowModel(),
    ...(enableSorting && !serverSide && { getSortedRowModel: getSortedRowModel() }),
    ...(enableFiltering && !serverSide && {
      getFilteredRowModel: getFilteredRowModel(),
      getFacetedRowModel: getFacetedRowModel(),
      getFacetedUniqueValues: getFacetedUniqueValues(),
      getFacetedMinMaxValues: getFacetedMinMaxValues(),
    }),
    ...(enablePagination && !serverSide && { getPaginationRowModel: getPaginationRowModel() }),
    ...(enableExpanding && { getExpandedRowModel: getExpandedRowModel() }),

    // Options
    getRowId: (row) => String(row[rowIdKey]),
    enableRowSelection,
    enableMultiRowSelection: enableRowSelection && enableMultiRowSelection,
    enableColumnResizing,
    columnResizeMode: 'onChange',
    enableSorting,
    enableMultiSort,
    enableFilters: enableFiltering,
    enableGlobalFilter,
    enableColumnPinning,
    enableExpanding,

    // Server-side
    manualSorting: serverSide,
    manualFiltering: serverSide,
    manualPagination: serverSide,
    pageCount: serverSide ? Math.ceil(totalCount / pagination.pageSize) : undefined,
    autoResetPageIndex: serverSide ? false : autoResetPageIndex,

    // Custom functions
    getRowCanSelect,
    getRowCanExpand,
    getSubRows,

    // Filter functions
    filterFns,
    globalFilterFn: filterFns.fuzzy,

    // Debug
    debugTable,
  });

  // Notify parent of state changes
  useEffect(() => {
    onStateChange?.({
      sorting,
      columnFilters,
      globalFilter,
      pagination,
      rowSelection,
      columnVisibility,
      expanded,
    });
  }, [sorting, columnFilters, globalFilter, pagination, rowSelection, columnVisibility, expanded, onStateChange]);

  // Computed values
  const selectedRowIds = useMemo(
    () => Object.keys(rowSelection).filter((id) => rowSelection[id]),
    [rowSelection]
  );

  const selectedRows = useMemo(
    () =>
      table
        .getSelectedRowModel()
        .rows.map((row) => row.original),
    [table, rowSelection]
  );

  const totalRows = serverSide ? totalCount : data.length;
  const filteredRows = serverSide ? totalCount : table.getFilteredRowModel().rows.length;

  // Helper functions
  const clearAllFilters = useCallback(() => {
    setColumnFilters([]);
    setGlobalFilter('');
  }, []);

  const clearSelection = useCallback(() => {
    setRowSelection({});
  }, []);

  const selectAll = useCallback(() => {
    table.toggleAllRowsSelected(true);
  }, [table]);

  const resetColumnSizing = useCallback(() => {
    setColumnSizing({});
  }, []);

  const resetColumnOrder = useCallback(() => {
    setColumnOrder([]);
  }, []);

  return {
    // Table instance
    table,

    // States
    sorting,
    columnFilters,
    globalFilter,
    pagination,
    rowSelection,
    columnVisibility,
    columnPinning,
    columnSizing,
    columnOrder,
    expanded,

    // Setters
    setSorting,
    setColumnFilters,
    setGlobalFilter: handleGlobalFilterChange,
    setPagination,
    setRowSelection,
    setColumnVisibility,
    setColumnPinning,
    setColumnSizing,
    setColumnOrder,
    setExpanded,

    // Derived values
    selectedRowIds,
    selectedRows,
    totalRows,
    filteredRows,
    pageCount: table.getPageCount(),
    currentPage: pagination.pageIndex + 1,
    pageSize: pagination.pageSize,
    hasNextPage: table.getCanNextPage(),
    hasPrevPage: table.getCanPreviousPage(),

    // Helper functions
    clearAllFilters,
    clearSelection,
    selectAll,
    resetColumnSizing,
    resetColumnOrder,
    goToPage: (page) => table.setPageIndex(page - 1),
    nextPage: () => table.nextPage(),
    prevPage: () => table.previousPage(),
    setPageSize: (size) => table.setPageSize(size),
  };
}

export default useDataTable;
