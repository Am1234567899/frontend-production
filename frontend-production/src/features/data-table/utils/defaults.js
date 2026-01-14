// Default table configurations

export const TABLE_DEFAULTS = {
  pageSize: 10,
  pageSizeOptions: [10, 25, 50, 100],
  maxHeight: '600px',
  estimatedRowHeight: 48,
  overscan: 5,
  filterDebounceMs: 300,
  density: 'normal',
  emptyMessage: 'No data available',
  emptySubMessage: 'There are no records to display',
};

export const COLUMN_DEFAULTS = {
  size: 150,
  minSize: 100,
  maxSize: 500,
  enableSorting: true,
  enableFiltering: true,
  enableResizing: true,
  enableHiding: true,
  enablePinning: true,
};

export const DENSITY_STYLES = {
  compact: {
    headerPadding: 'px-3 py-2',
    cellPadding: 'px-3 py-2',
    fontSize: 'text-xs',
  },
  normal: {
    headerPadding: 'px-4 py-2',
    cellPadding: 'px-4 py-1',
    fontSize: 'text-sm',
  },
  comfortable: {
    headerPadding: 'px-6 py-4',
    cellPadding: 'px-6 py-2',
    fontSize: 'text-sm',
  },
};

export const FILTER_TYPES = {
  TEXT: 'text',
  NUMBER: 'number',
  DATE: 'date',
  SELECT: 'select',
  MULTI_SELECT: 'multiSelect',
  DATE_RANGE: 'dateRange',
};
