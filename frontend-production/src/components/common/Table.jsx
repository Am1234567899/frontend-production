import { useState, useEffect } from 'react';
import Pagination from './Pagination';

const Table = ({
  columns,
  data,
  onRowClick,
  maxHeight = '600px',
  loading = false,
  emptyMessage = 'No data available',
  actions,
  selectable = false,
  selectedRows = [],
  onSelectionChange,
  rowIdKey = 'id',
  // Pagination props
  pagination = false,
  totalCount = 0,
  pageSizeOptions = [10, 25, 50, 100],
  onPaginationChange,
  showSerialNumber = false,
}) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(pageSizeOptions[0] || 10);
  const [internalSelected, setInternalSelected] = useState([]);
  const selected = onSelectionChange ? selectedRows : internalSelected;
  const setSelected = onSelectionChange || setInternalSelected;
  useEffect(() => {
    if (onSelectionChange) {
      setInternalSelected(selectedRows);
    }
  }, [selectedRows, onSelectionChange]);
  const allSelected = data.length > 0 && selected.length === data.length;
  const someSelected = selected.length > 0 && selected.length < data.length;
  const handleSelectAll = (e) => {
    e.stopPropagation();
    if (allSelected) {
      setSelected([]);
    } else {
      setSelected(data.map((row) => row[rowIdKey]));
    }
  };
  const handleRowSelect = (rowId, e) => {
    e.stopPropagation();
    const newSelected = selected.includes(rowId)
      ? selected.filter((id) => id !== rowId)
      : [...selected, rowId];
    setSelected(newSelected);
  };
  const isRowSelected = (rowId) => selected.includes(rowId);
  const handlePageChange = (newPage) => {
    setCurrentPage(newPage);
    if (onPaginationChange) {
      onPaginationChange(newPage, pageSize);
    }
  };
  const handlePageSizeChange = (newPageSize) => {
    setPageSize(newPageSize);
    setCurrentPage(1);
    if (onPaginationChange) {
      onPaginationChange(1, newPageSize);
    }
  };
  if (loading) {
    return (
      <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-dark-200">
        <div className="animate-pulse">
          {/* Header skeleton */}
          <div className="bg-gray-50 dark:bg-dark-200 px-6 py-3 border-b border-gray-200 dark:border-dark-200">
            <div className="flex gap-4">
              {columns.map((col, i) => (
                <div key={i} className="h-4 bg-gray-200 dark:bg-dark-300 rounded flex-1" />
              ))}
            </div>
          </div>
          {/* Row skeletons */}
          {[...Array(5)].map((_, i) => (
            <div key={i} className="px-6 py-4 border-b border-gray-200 dark:border-dark-200">
              <div className="flex gap-4">
                {columns.map((col, j) => (
                  <div key={j} className="h-4 bg-gray-200 dark:bg-dark-300 rounded flex-1" />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
  if (!data || data.length === 0) {
    return (
      <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-dark-200">
        <div className="text-center py-12 text-gray-500 dark:text-gray-400">
          <p className="text-lg font-medium">{emptyMessage}</p>
          <p className="text-sm mt-2">There are no records to display</p>
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-dark-200">
      <div
        className="overflow-auto custom-scrollbar"
        style={{ maxHeight }}
      >
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-dark-200 sticky top-0 z-10">
            <tr className="border-b border-gray-200 dark:border-dark-200">
              {selectable && (
                <th className="px-6 py-3 w-12 bg-gray-50 dark:bg-dark-200">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    ref={(input) => {
                      if (input) {
                        input.indeterminate = someSelected;
                      }
                    }}
                    onChange={handleSelectAll}
                    className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded cursor-pointer"
                    title={allSelected ? 'Deselect all' : 'Select all'}
                  />
                </th>
              )}
              {showSerialNumber && (
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider bg-gray-50 dark:bg-dark-200 whitespace-nowrap" style={{ width: '80px' }}>
                  S.No
                </th>
              )}
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider bg-gray-50 dark:bg-dark-200 whitespace-nowrap"
                  style={{ minWidth: column.width || 'auto' }}
                >
                  {column.label}
                </th>
              ))}
              {actions && (
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider bg-gray-50 dark:bg-dark-200 whitespace-nowrap">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-dark-200 bg-white dark:bg-dark-100">
            {data.map((row, index) => {
              const rowId = row[rowIdKey];
              const isSelected = isRowSelected(rowId);
              // Calculate serial number based on current page and page size
              const serialNumber = pagination ? (currentPage - 1) * pageSize + index + 1 : index + 1;

              return (
                <tr
                  key={rowId || index}
                  className={`${onRowClick ? 'cursor-pointer' : ''
                    } ${isSelected ? 'bg-primary-50 dark:bg-primary-900/20' : 'hover:bg-gray-50 dark:hover:bg-dark-200'
                    } transition-colors duration-150`}
                  onClick={() => onRowClick && onRowClick(row)}
                >
                  {selectable && (
                    <td className="px-6 py-4 w-12" onClick={(e) => e.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={isSelected}
                        onChange={(e) => handleRowSelect(rowId, e)}
                        className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded cursor-pointer"
                        title={isSelected ? 'Deselect row' : 'Select row'}
                      />
                    </td>
                  )}
                  {showSerialNumber && (
                    <td className="px-6 py-4 text-sm text-gray-900 dark:text-gray-100 whitespace-nowrap">
                      {serialNumber}
                    </td>
                  )}
                  {columns.map((column) => (
                    <td
                      key={column.key}
                      className="px-6 py-4 text-sm text-gray-900 dark:text-gray-100"
                      style={{
                        whiteSpace: column.wrap ? 'normal' : 'nowrap',
                        minWidth: column.width || 'auto',
                      }}
                    >
                      {column.render ? column.render(row[column.key], row) : row[column.key]}
                    </td>
                  ))}
                  {actions && (
                    <td
                      className="px-6 py-4 text-sm text-gray-900 dark:text-gray-100"
                      onClick={(e) => e.stopPropagation()} // Prevent row click when clicking actions
                    >
                      <div className="flex items-center gap-2">{actions(row)}</div>
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {pagination && (
        <Pagination
          currentPage={currentPage}
          pageSize={pageSize}
          totalCount={totalCount}
          onPageChange={handlePageChange}
          onPageSizeChange={handlePageSizeChange}
          pageSizeOptions={pageSizeOptions}
        />
      )}
    </div>
  );
};

export default Table;
