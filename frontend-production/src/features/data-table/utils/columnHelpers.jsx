import { format } from 'date-fns';
import { COLUMN_DEFAULTS, FILTER_TYPES } from './defaults';
import MuiCheckbox from '../../../components/common/Input/MuiCheckbox';

/**
 * Create a text column definition
 */
export const createTextColumn = (id, header, options = {}) => ({
  id,
  accessorKey: options.accessorKey || id,
  header,
  filterType: FILTER_TYPES.TEXT,
  filterFn: 'fuzzy',
  ...COLUMN_DEFAULTS,
  ...options,
});

/**
 * Create a number column definition
 */
export const createNumberColumn = (id, header, options = {}) => ({
  id,
  accessorKey: options.accessorKey || id,
  header,
  filterType: FILTER_TYPES.NUMBER,
  filterFn: 'numberRange',
  ...COLUMN_DEFAULTS,
  cell: ({ getValue }) => {
    const value = getValue();
    if (value == null) return '-';
    return value.toLocaleString();
  },
  ...options,
});

/**
 * Create a currency column definition
 */
export const createCurrencyColumn = (id, header, options = {}) => {
  const { currency = 'USD', locale = 'en-US', ...rest } = options;
  return {
    id,
    accessorKey: options.accessorKey || id,
    header,
    filterType: FILTER_TYPES.NUMBER,
    filterFn: 'numberRange',
    ...COLUMN_DEFAULTS,
    cell: ({ getValue }) => {
      const value = getValue();
      if (value == null) return '-';
      return new Intl.NumberFormat(locale, {
        style: 'currency',
        currency,
      }).format(value);
    },
    ...rest,
  };
};

/**
 * Create a date column definition
 */
export const createDateColumn = (id, header, options = {}) => {
  const { dateFormat = 'dd/MM/yyyy', ...rest } = options;
  return {
    id,
    accessorKey: options.accessorKey || id,
    header,
    filterType: FILTER_TYPES.DATE_RANGE,
    filterFn: 'dateRange',
    ...COLUMN_DEFAULTS,
    cell: ({ getValue }) => {
      const value = getValue();
      if (!value) return '-';
      try {
        return format(new Date(value), dateFormat);
      } catch {
        return value;
      }
    },
    sortingFn: 'datetime',
    ...rest,
  };
};

/**
 * Create a datetime column definition
 */
export const createDateTimeColumn = (id, header, options = {}) => {
  const { dateFormat = 'dd/MM/yyyy HH:mm', ...rest } = options;
  return createDateColumn(id, header, { dateFormat, ...rest });
};

/**
 * Create a select/enum column definition with badge styling
 */
export const createBadgeColumn = (id, header, variantMap, options = {}) => ({
  id,
  accessorKey: options.accessorKey || id,
  header,
  filterType: FILTER_TYPES.SELECT,
  filterFn: 'select',
  filterOptions: Object.entries(variantMap).map(([value, config]) => ({
    value,
    label: config.label || value,
  })),
  ...COLUMN_DEFAULTS,
  cell: ({ getValue }) => {
    const value = getValue();
    const config = variantMap[value] || { label: value, variant: 'default' };
    const variantClasses = {
      default: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
      primary: 'bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-300',
      success: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300',
      warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300',
      danger: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300',
      info: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
    };
    return (
      <span
        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
          variantClasses[config.variant] || variantClasses.default
        }`}
      >
        {config.label}
      </span>
    );
  },
  ...options,
});

/**
 * Create a boolean column definition
 */
export const createBooleanColumn = (id, header, options = {}) => {
  const { trueLabel = 'Yes', falseLabel = 'No', ...rest } = options;
  return {
    id,
    accessorKey: options.accessorKey || id,
    header,
    filterType: FILTER_TYPES.SELECT,
    filterFn: 'select',
    filterOptions: [
      { value: true, label: trueLabel },
      { value: false, label: falseLabel },
    ],
    ...COLUMN_DEFAULTS,
    cell: ({ getValue }) => {
      const value = getValue();
      return (
        <span
          className={
            value
              ? 'text-green-600 dark:text-green-400'
              : 'text-gray-400 dark:text-gray-500'
          }
        >
          {value ? trueLabel : falseLabel}
        </span>
      );
    },
    ...rest,
  };
};

/**
 * Create an email column definition with mailto link
 */
export const createEmailColumn = (id, header, options = {}) => ({
  id,
  accessorKey: options.accessorKey || id,
  header,
  filterType: FILTER_TYPES.TEXT,
  filterFn: 'fuzzy',
  ...COLUMN_DEFAULTS,
  cell: ({ getValue }) => {
    const value = getValue();
    if (!value) return '-';
    return (
      <a
        href={`mailto:${value}`}
        className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 hover:underline"
        onClick={(e) => e.stopPropagation()}
      >
        {value}
      </a>
    );
  },
  ...options,
});

/**
 * Create an image column definition with thumbnail
 */
export const createImageColumn = (id, header, options = {}) => {
  const { imageSize = 40, ...rest } = options;
  return {
    id,
    accessorKey: options.accessorKey || id,
    header,
    filterType: FILTER_TYPES.TEXT,
    enableSorting: false,
    enableFiltering: false,
    ...COLUMN_DEFAULTS,
    size: imageSize + 24,
    cell: ({ getValue }) => {
      const value = getValue();
      if (!value) {
        return (
          <div
            className="bg-gray-100 dark:bg-gray-700 rounded flex items-center justify-center text-gray-400"
            style={{ width: imageSize, height: imageSize }}
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
        );
      }
      return (
        <img
          src={value}
          alt=""
          className="rounded object-cover"
          style={{ width: imageSize, height: imageSize }}
          onError={(e) => {
            e.target.style.display = 'none';
          }}
        />
      );
    },
    ...rest,
  };
};

/**
 * Create a file column definition with download link
 */
export const createFileColumn = (id, header, options = {}) => ({
  id,
  accessorKey: options.accessorKey || id,
  header,
  filterType: FILTER_TYPES.TEXT,
  enableSorting: false,
  enableFiltering: false,
  ...COLUMN_DEFAULTS,
  cell: ({ getValue }) => {
    const value = getValue();
    if (!value) return '-';

    // Extract filename from URL
    const filename = value.split('/').pop() || 'Download';

    return (
      <a
        href={value}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-1 text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 hover:underline"
        onClick={(e) => e.stopPropagation()}
      >
        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
        <span className="truncate max-w-[120px]" title={filename}>
          {filename}
        </span>
      </a>
    );
  },
  ...options,
});

/**
 * Create a JSON column definition with expandable preview
 */
export const createJsonColumn = (id, header, options = {}) => ({
  id,
  accessorKey: options.accessorKey || id,
  header,
  filterType: FILTER_TYPES.TEXT,
  filterFn: 'fuzzy',
  enableSorting: false,
  ...COLUMN_DEFAULTS,
  cell: ({ getValue }) => {
    const value = getValue();
    if (value == null) return '-';

    let displayValue;
    try {
      if (typeof value === 'string') {
        displayValue = JSON.parse(value);
      } else {
        displayValue = value;
      }
    } catch {
      displayValue = value;
    }

    // For arrays, show count
    if (Array.isArray(displayValue)) {
      return (
        <span className="text-gray-600 dark:text-gray-400">
          [{displayValue.length} items]
        </span>
      );
    }

    // For objects, show key count
    if (typeof displayValue === 'object' && displayValue !== null) {
      const keys = Object.keys(displayValue);
      return (
        <span className="text-gray-600 dark:text-gray-400">
          {'{'}
          {keys.length} keys{'}'}
        </span>
      );
    }

    // For primitives, show value
    return String(displayValue);
  },
  ...options,
});

/**
 * Create an actions column definition
 */
export const createActionsColumn = (renderActions, options = {}) => ({
  id: 'actions',
  header: options.header || 'Actions',
  size: options.size || 120,
  enableSorting: false,
  enableFiltering: false,
  enableResizing: false,
  enableHiding: false,
  enableExport: false,
  cell: ({ row }) => renderActions(row.original, row),
  ...options,
});

/**
 * Create a selection column definition (checkbox)
 */
export const createSelectionColumn = (options = {}) => ({
  id: 'select',
  header: ({ table }) => (
    <MuiCheckbox
      checked={table.getIsAllRowsSelected() || table.getIsSomeRowsSelected()}
      onChange={table.getToggleAllRowsSelectedHandler()}
    />
  ),
  size: 48,
  enableSorting: false,
  enableFiltering: false,
  enableResizing: false,
  enableHiding: false,
  enableExport: false,
  cell: ({ row }) => (
    <MuiCheckbox
      checked={row.getIsSelected()}
      disabled={!row.getCanSelect()}
      onChange={row.getToggleSelectedHandler()}
    />
  ),
  ...options,
});

/**
 * Create a serial number column
 */
export const createSerialColumn = (options = {}) => ({
  id: 'serialNo',
  header: options.header || 'S.No',
  size: 60,
  enableSorting: false,
  enableFiltering: false,
  enableResizing: false,
  enableHiding: false,
  enableExport: false,
  cell: ({ row, table }) => {
    const { pageIndex, pageSize } = table.getState().pagination;
    return pageIndex * pageSize + row.index + 1;
  },
  ...options,
});

export default {
  createTextColumn,
  createNumberColumn,
  createCurrencyColumn,
  createDateColumn,
  createDateTimeColumn,
  createBadgeColumn,
  createBooleanColumn,
  createEmailColumn,
  createImageColumn,
  createFileColumn,
  createJsonColumn,
  createActionsColumn,
  createSelectionColumn,
  createSerialColumn,
};
