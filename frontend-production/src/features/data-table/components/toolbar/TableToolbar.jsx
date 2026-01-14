import { Plus, Filter, X } from 'lucide-react';
import GlobalSearch from '../features/GlobalSearch';
import ColumnSettings from '../features/ColumnSettings';
import ExportMenu from '../features/ExportMenu';
import BulkActions from './BulkActions';
import PrimaryButton from '../../../../components/common/Button/PrimaryButton';

/**
 * Table toolbar component
 */
const TableToolbar = ({
  table,
  globalFilter,
  onGlobalFilterChange,
  showSearch = true,
  showColumnVisibility = true,
  enableColumnPinning = false,
  showExport = true,
  exportFileName = 'export',
  selectedCount = 0,
  onClearSelection,
  onBulkDelete,
  onBulkAction,
  leftContent,
  rightContent,
  showAddButton = false,
  addButtonLabel = 'Add New',
  onAddClick,
  showFilterButton = false,
  filterButtonLabel = 'Filter',
  onFilterClick,
  hasActiveFilters = false,
  onClearFilter,
  className = '',
}) => {
  const hasSelection = selectedCount > 0;

  return (
    <div
      className={`data-table-toolbar border-b border-gray-200 dark:border-dark-200 bg-white dark:bg-dark-100 ${className}`}
    >
      {/* Bulk actions bar - shown when rows selected */}
      {hasSelection ? (
        <div className="flex justify-end px-4 py-3">
          <BulkActions
            table={table}
            selectedCount={selectedCount}
            onClearSelection={onClearSelection}
            onBulkDelete={onBulkDelete}
            onBulkAction={onBulkAction}
          />
        </div>
      ) : (
        /* Main toolbar - hidden when rows selected */
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          {/* Left side */}
          <div className="flex items-center gap-3 flex-1 min-w-0">
            {/* Global search */}
            {showSearch && (
              <GlobalSearch
                value={globalFilter}
                onChange={onGlobalFilterChange}
                className="w-64 max-w-full"
              />
            )}

            {/* Custom left content */}
            {leftContent}
          </div>

          {/* Right side */}
          <div className="data-table-toolbar-actions flex items-center gap-2">
            {/* Custom right content */}
            {rightContent}

            {/* Column settings (visibility, ordering, pinning) */}
            {showColumnVisibility && (
              <ColumnSettings table={table} enablePinning={enableColumnPinning} />
            )}

            {/* Filter button */}
            {showFilterButton && (
              <div className="flex items-center">
                <PrimaryButton
                  variant="outline"
                  onClick={onFilterClick}
                  className={hasActiveFilters ? 'rounded-r-none border-r-0' : ''}
                >
                  <span className="flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    {filterButtonLabel}
                  </span>
                </PrimaryButton>
                {hasActiveFilters && (
                  <button
                    onClick={onClearFilter}
                    className="px-2.5 h-9.5 cursor-pointer border border-gray-300 dark:border-gray-600 rounded-r-lg hover:bg-gray-100 dark:hover:bg-dark-200 transition-colors"
                  >
                    <X className="w-4 h-4 text-gray-500 dark:text-gray-400" />
                  </button>
                )}
              </div>
            )}

            {/* Add button */}
            {showAddButton && (
              <PrimaryButton variant="primary" onClick={onAddClick}>
                <span className="flex items-center gap-2">
                  <Plus className="w-4 h-4" />
                  {addButtonLabel}
                </span>
              </PrimaryButton>
            )}

            {/* Export menu */}
            {showExport && <ExportMenu table={table} fileName={exportFileName} />}
          </div>
        </div>
      )}
    </div>
  );
};

export default TableToolbar;
