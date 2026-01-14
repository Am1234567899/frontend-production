import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { TABLE_DEFAULTS } from '../../utils/defaults';

/**
 * Table pagination component
 */
const TablePagination = ({
  table,
  totalRows,
  pageSizeOptions = TABLE_DEFAULTS.pageSizeOptions,
  showPageSizeSelector = true,
  showRowCount = true,
  className = '',
}) => {
  const { pageIndex, pageSize } = table.getState().pagination;
  const pageCount = table.getPageCount();
  const canPreviousPage = table.getCanPreviousPage();
  const canNextPage = table.getCanNextPage();

  const currentPage = pageIndex + 1;
  const startRow = pageIndex * pageSize + 1;
  const endRow = Math.min((pageIndex + 1) * pageSize, totalRows);

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let end = Math.min(pageCount, start + maxVisible - 1);

    if (end - start + 1 < maxVisible) {
      start = Math.max(1, end - maxVisible + 1);
    }

    for (let i = start; i <= end; i++) {
      pages.push(i);
    }

    return pages;
  };

  const pageNumbers = getPageNumbers();

  return (
    <div
      className={`flex flex-wrap items-center justify-between gap-4 px-4 py-3 bg-white dark:bg-dark-100 border-t border-gray-200 dark:border-dark-200 ${className}`}
    >
      {/* Row count info */}
      <div className="flex items-center gap-4">
        {showRowCount && (
          <span className="text-sm text-gray-500 dark:text-gray-400">
            Showing <span className="font-medium text-gray-700 dark:text-gray-300">{startRow}</span> to{' '}
            <span className="font-medium text-gray-700 dark:text-gray-300">{endRow}</span> of{' '}
            <span className="font-medium text-gray-700 dark:text-gray-300">{totalRows}</span> results
          </span>
        )}

        {/* Page size selector */}
        {showPageSizeSelector && (
          <div className="flex items-center gap-2">
            <label
              htmlFor="pageSize"
              className="text-sm text-gray-500 dark:text-gray-400"
            >
              Rows:
            </label>
            <select
              id="pageSize"
              value={pageSize}
              onChange={(e) => table.setPageSize(Number(e.target.value))}
              className="px-2 py-1 text-sm border border-gray-300 dark:border-dark-200 rounded bg-white dark:bg-dark-100 text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-1 focus:ring-primary-500"
            >
              {pageSizeOptions.map((size) => (
                <option key={size} value={size}>
                  {size}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      {/* Pagination controls */}
      <div className="flex items-center gap-1">
        {/* First page */}
        <button
          onClick={() => table.setPageIndex(0)}
          disabled={!canPreviousPage}
          className="p-1.5 rounded border border-gray-300 dark:border-dark-200 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-dark-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          title="First page"
        >
          <ChevronsLeft className="w-4 h-4" />
        </button>

        {/* Previous page */}
        <button
          onClick={() => table.previousPage()}
          disabled={!canPreviousPage}
          className="p-1.5 rounded border border-gray-300 dark:border-dark-200 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-dark-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          title="Previous page"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        {/* Page numbers */}
        <div className="flex items-center gap-1 mx-1">
          {pageNumbers[0] > 1 && (
            <>
              <button
                onClick={() => table.setPageIndex(0)}
                className="px-3 py-1.5 text-sm rounded border border-gray-300 dark:border-dark-200 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-200 transition-colors"
              >
                1
              </button>
              {pageNumbers[0] > 2 && (
                <span className="px-1 text-gray-400">...</span>
              )}
            </>
          )}

          {pageNumbers.map((page) => (
            <button
              key={page}
              onClick={() => table.setPageIndex(page - 1)}
              className={`px-3 py-1.5 text-sm rounded border transition-colors ${
                page === currentPage
                  ? 'bg-primary-500 border-primary-500 text-white'
                  : 'border-gray-300 dark:border-dark-200 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-200'
              }`}
            >
              {page}
            </button>
          ))}

          {pageNumbers[pageNumbers.length - 1] < pageCount && (
            <>
              {pageNumbers[pageNumbers.length - 1] < pageCount - 1 && (
                <span className="px-1 text-gray-400">...</span>
              )}
              <button
                onClick={() => table.setPageIndex(pageCount - 1)}
                className="px-3 py-1.5 text-sm rounded border border-gray-300 dark:border-dark-200 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-200 transition-colors"
              >
                {pageCount}
              </button>
            </>
          )}
        </div>

        {/* Next page */}
        <button
          onClick={() => table.nextPage()}
          disabled={!canNextPage}
          className="p-1.5 rounded border border-gray-300 dark:border-dark-200 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-dark-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          title="Next page"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Last page */}
        <button
          onClick={() => table.setPageIndex(pageCount - 1)}
          disabled={!canNextPage}
          className="p-1.5 rounded border border-gray-300 dark:border-dark-200 text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-dark-200 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          title="Last page"
        >
          <ChevronsRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default TablePagination;
