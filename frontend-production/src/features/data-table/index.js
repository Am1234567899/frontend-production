// DataTable Feature Module
// A fully-featured data table component with AG Grid-like functionality

// Main Component
export { default as DataTable } from './components/DataTable';

// Dynamic List Page
export { DynamicListPage } from './components/DynamicListPage';

// Hooks
export { useDataTable } from './hooks/useDataTable';
export { useVirtualization } from './hooks/useVirtualization';
export { useTableExport } from './hooks/useTableExport';
export { useDebounce } from './hooks/useDebounce';

// API
export {
  default as dataTableApi,
  useFetchTableDataQuery,
  useLazyFetchTableDataQuery,
  useServerSideTable,
  serializeTableParams,
  parseTableResponse,
} from './api/dataTableApi';

// Column Helpers
export {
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
} from './utils/columnHelpers';

// Dynamic Column Mapper
export {
  generateColumnsFromMetadata,
  getSupportedFieldTypes,
} from './utils/dynamicColumnMapper';

// Cell Renderers
export {
  TextRenderer,
  NumberRenderer,
  CurrencyRenderer,
  PercentRenderer,
  DateRenderer,
  DateTimeRenderer,
  BooleanRenderer,
  BadgeRenderer,
  LinkRenderer,
  TruncateRenderer,
  ImageRenderer,
  AvatarRenderer,
  ProgressRenderer,
} from './utils/cellRenderers';

// Filter Functions
export { filterFns } from './utils/filterFunctions';

// Sorting Functions
export { sortingFns } from './utils/sortingFunctions';

// Export Helpers
export { downloadFile, exportToCSV, exportToJSON } from './utils/exportHelpers';

// Constants
export { TABLE_DEFAULTS, COLUMN_DEFAULTS, DENSITY_STYLES, FILTER_TYPES } from './utils/defaults';

// Feature Components (for advanced customization)
export { default as ColumnFilter } from './components/features/ColumnFilter';
export { default as ColumnHeader } from './components/features/ColumnHeader';
export { default as ColumnResizer } from './components/features/ColumnResizer';
export { default as ColumnVisibility } from './components/features/ColumnVisibility';
export { default as GlobalSearch } from './components/features/GlobalSearch';
export { default as RowSelection, HeaderSelection, CellSelection } from './components/features/RowSelection';
export {
  default as RowExpansionToggle,
  RowExpansionContent,
  createExpansionColumn,
} from './components/features/RowExpansion';
export { default as CellEditor } from './components/features/CellEditor';
export { default as ExportMenu } from './components/features/ExportMenu';

// Pagination
export { default as TablePagination } from './components/pagination/TablePagination';

// Toolbar
export { default as TableToolbar } from './components/toolbar/TableToolbar';
export { default as BulkActions } from './components/toolbar/BulkActions';

// Core Components (for advanced customization)
export { default as TableContainer } from './components/core/TableContainer';
export { default as TableHeader } from './components/core/TableHeader';
export { default as TableBody } from './components/core/TableBody';
export { default as TableRow } from './components/core/TableRow';
export { default as TableCell } from './components/core/TableCell';

// States
export { default as TableSkeleton } from './components/states/TableSkeleton';
export { default as TableEmpty } from './components/states/TableEmpty';
