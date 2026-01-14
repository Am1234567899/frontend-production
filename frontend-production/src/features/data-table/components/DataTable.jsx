import { useMemo, useEffect } from 'react';
import { useDataTable } from '../hooks/useDataTable';
import { useVirtualization } from '../hooks/useVirtualization';
import TableContainer from './core/TableContainer';
import TableHeader from './core/TableHeader';
import TableBody from './core/TableBody';
import TableToolbar from './toolbar/TableToolbar';
import TablePagination from './pagination/TablePagination';
import TableSkeleton from './states/TableSkeleton';
import TableEmpty from './states/TableEmpty';
import { createSelectionColumn, createSerialColumn } from '../utils/columnHelpers';
import { createExpansionColumn } from './features/RowExpansion';
import { TABLE_DEFAULTS } from '../utils/defaults';
import '../styles/dataTable.css';

/**
 * DataTable - A fully-featured data table component
 */
const DataTable = ({
  // Core data
  data = [],
  columns: columnsProp = [],
  rowIdKey = 'id',

  // Server-side mode
  serverSide = false,
  totalCount: totalCountProp,
  isLoading = false,
  isFetching = false,

  // Sorting
  enableSorting = true,
  enableMultiSort = false,
  initialSorting = [],
  onSortingChange,

  // Filtering
  enableFiltering = true,
  enableGlobalFilter = true,
  showColumnFilters = true,
  initialFilters = [],
  initialGlobalFilter = '',
  onFiltersChange,
  onGlobalFilterChange,

  // Pagination
  enablePagination = true,
  pageSize: initialPageSize = TABLE_DEFAULTS.pageSize,
  pageSizeOptions = TABLE_DEFAULTS.pageSizeOptions,
  onPaginationChange,

  // Selection
  enableRowSelection = false,
  enableMultiRowSelection = true,
  selectionMode = 'multiple',
  initialRowSelection = {},
  onSelectionChange,
  onClearSelectionRef,
  getRowCanSelect,

  // Column features
  enableColumnResizing = true,
  enableColumnVisibility = true,
  enableColumnPinning = false,
  initialColumnVisibility = {},
  initialColumnPinning = { left: [], right: [] },

  // Row features
  enableRowExpansion = false,
  renderExpandedRow,
  getRowCanExpand,
  showSerialNumber = false,

  // Cell editing
  enableCellEditing = false,
  onCellEdit,

  // Virtualization
  enableVirtualization = false,
  estimatedRowHeight = TABLE_DEFAULTS.estimatedRowHeight,
  overscan = TABLE_DEFAULTS.overscan,

  // Export
  enableExport = false,
  exportFileName = 'export',

  // Appearance
  maxHeight = TABLE_DEFAULTS.maxHeight,
  stickyHeader = true,
  density = 'normal',

  // Empty/Loading states
  emptyMessage = TABLE_DEFAULTS.emptyMessage,
  emptySubMessage = TABLE_DEFAULTS.emptySubMessage,
  emptyIcon,
  emptyAction,
  emptyActionLabel,
  onEmptyAction,

  // Toolbar
  showToolbar = true,
  showSearch = true,
  onBulkDelete,
  onBulkAction,
  toolbarLeftContent,
  toolbarRightContent,
  showAddButton = false,
  addButtonLabel = 'Add New',
  onAddClick,
  showFilterButton = false,
  filterButtonLabel = 'Filter',
  onFilterClick,
  hasActiveFilters = false,
  onClearFilter,

  // Events
  onRowClick,
  onRowDoubleClick,
  onStateChange,

  // Styling
  className = '',
  classNames = {},
}) => {
  // Build columns with selection/expansion/serial columns
  const columns = useMemo(() => {
    const cols = [...columnsProp];

    // Add selection column at start
    if (enableRowSelection) {
      cols.unshift(createSelectionColumn());
    }

    // Add expansion column after selection
    if (enableRowExpansion) {
      const insertIndex = enableRowSelection ? 1 : 0;
      cols.splice(insertIndex, 0, createExpansionColumn());
    }

    // Add serial number column
    if (showSerialNumber) {
      const insertIndex = (enableRowSelection ? 1 : 0) + (enableRowExpansion ? 1 : 0);
      cols.splice(insertIndex, 0, createSerialColumn());
    }

    return cols;
  }, [columnsProp, enableRowSelection, enableRowExpansion, showSerialNumber]);

  // Initialize table
  const {
    table,
    globalFilter,
    setGlobalFilter,
    selectedRowIds,
    clearSelection,
    totalRows: hookTotalRows,
    filteredRows,
  } = useDataTable({
    data,
    columns,
    rowIdKey,
    serverSide,
    totalCount: totalCountProp,
    enableSorting,
    enableMultiSort,
    enableFiltering,
    enableGlobalFilter,
    enablePagination,
    enableRowSelection,
    enableMultiRowSelection: selectionMode === 'multiple' && enableMultiRowSelection,
    enableExpanding: enableRowExpansion,
    enableColumnResizing,
    enableColumnPinning,
    initialSorting,
    initialFilters,
    initialGlobalFilter,
    initialPagination: { pageIndex: 0, pageSize: initialPageSize },
    initialRowSelection,
    initialColumnVisibility,
    initialColumnPinning,
    onSortingChange,
    onFiltersChange: onFiltersChange,
    onGlobalFilterChange,
    onPaginationChange,
    onRowSelectionChange: onSelectionChange,
    onStateChange,
    getRowCanSelect,
    getRowCanExpand: enableRowExpansion ? getRowCanExpand || (() => true) : undefined,
  });

  // Get rows for rendering
  const rows = enablePagination && !serverSide
    ? table.getRowModel().rows
    : table.getRowModel().rows;

  // Generate CSS variables for column widths (performance optimization)
  // Only the table element style updates during resize, not all cells
  // Only create vars for VISIBLE columns to prevent layout issues
  const columnSizeVars = useMemo(() => {
    const headers = table.getFlatHeaders();
    const vars = {};
    headers.forEach((header) => {
      if (header.column.getIsVisible()) {
        vars[`--col-${header.id}-size`] = `${header.getSize()}px`;
      }
    });
    return vars;
  }, [table.getState().columnSizing, table.getState().columnSizingInfo, table.getState().columnVisibility, columns]);

  // Total count for pagination
  const totalCount = serverSide ? totalCountProp : filteredRows;

  // Virtualization
  const {
    parentRef,
    virtualRows,
    paddingTop,
    paddingBottom,
  } = useVirtualization({
    rows,
    estimatedRowHeight,
    overscan,
    enabled: enableVirtualization,
  });

  // Handle global filter change with callback
  const handleGlobalFilterChange = (value) => {
    setGlobalFilter(value);
    onGlobalFilterChange?.(value);
  };

  // Expose clearSelection function to parent via callback ref
  useEffect(() => {
    if (onClearSelectionRef) {
      // Wrap function to prevent React from treating it as an updater
      onClearSelectionRef(() => clearSelection);
    }
  }, [clearSelection, onClearSelectionRef]);

  // Loading state
  if (isLoading) {
    return (
      <TableSkeleton
        columns={columns.length}
        rows={5}
        density={density}
        showToolbar={showToolbar}
        showPagination={enablePagination}
      />
    );
  }

  // Empty state
  const isEmpty = rows.length === 0;

  return (
    <div
      className={`overflow-hidden rounded-lg border border-gray-200 dark:border-dark-200 bg-white dark:bg-dark-100 ${className} m-2`}
    >
      {/* Toolbar */}
      {showToolbar && (
        <TableToolbar
          table={table}
          globalFilter={globalFilter}
          onGlobalFilterChange={handleGlobalFilterChange}
          showSearch={showSearch && enableGlobalFilter}
          showColumnVisibility={enableColumnVisibility}
          enableColumnPinning={enableColumnPinning}
          showExport={enableExport}
          exportFileName={exportFileName}
          selectedCount={selectedRowIds.length}
          onClearSelection={clearSelection}
          onBulkDelete={onBulkDelete}
          onBulkAction={onBulkAction}
          leftContent={toolbarLeftContent}
          rightContent={toolbarRightContent}
          showAddButton={showAddButton}
          addButtonLabel={addButtonLabel}
          onAddClick={onAddClick}
          showFilterButton={showFilterButton}
          filterButtonLabel={filterButtonLabel}
          onFilterClick={onFilterClick}
          hasActiveFilters={hasActiveFilters}
          onClearFilter={onClearFilter}
          className={classNames.toolbar}
        />
      )}

      {isEmpty ? (
        <TableEmpty
          message={emptyMessage}
          subMessage={emptySubMessage}
          icon={emptyIcon}
          action={emptyAction}
          actionLabel={emptyActionLabel}
          onAction={onEmptyAction}
        />
      ) : (
        <>
          {/* Table */}
          <TableContainer
            ref={enableVirtualization ? parentRef : undefined}
            maxHeight={maxHeight}
            className={classNames.container}
          >
            <table
              className="border-collapse table-fixed"
              style={{
                width: table.getCenterTotalSize(),
                ...columnSizeVars,
              }}
            >
              <TableHeader
                table={table}
                enableFiltering={enableFiltering && showColumnFilters}
                enableResizing={enableColumnResizing}
                density={density}
                className={classNames.header}
              />

              <TableBody
                table={table}
                rows={rows}
                onRowClick={onRowClick}
                onRowDoubleClick={onRowDoubleClick}
                enableExpanding={enableRowExpansion}
                renderExpandedRow={renderExpandedRow}
                enableCellEditing={enableCellEditing}
                onCellEdit={onCellEdit}
                density={density}
                virtualizer={enableVirtualization ? parentRef : undefined}
                virtualRows={enableVirtualization ? virtualRows : undefined}
                paddingTop={paddingTop}
                paddingBottom={paddingBottom}
                className={classNames.body}
              />
            </table>
          </TableContainer>

          {/* Fetching overlay */}
          {isFetching && !isLoading && (
            <div className="absolute inset-0 bg-white/50 dark:bg-dark-100/50 flex items-center justify-center">
              <div className="w-6 h-6 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
            </div>
          )}
        </>
      )}

      {/* Pagination */}
      {enablePagination && !isEmpty && (
        <TablePagination
          table={table}
          totalRows={totalCount}
          pageSizeOptions={pageSizeOptions}
          className={classNames.pagination}
        />
      )}
    </div>
  );
};

export default DataTable;
