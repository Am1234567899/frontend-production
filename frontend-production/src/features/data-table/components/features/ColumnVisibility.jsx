import { useState, useRef, useEffect } from 'react';
import { Columns, Eye, EyeOff, RotateCcw } from 'lucide-react';

/**
 * Column visibility toggle panel
 */
const ColumnVisibility = ({ table, className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const allColumns = table.getAllLeafColumns();
  const toggleableColumns = allColumns.filter(
    (column) => column.columnDef.enableHiding !== false
  );

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Count visible columns
  const visibleCount = toggleableColumns.filter((col) => col.getIsVisible()).length;
  const totalCount = toggleableColumns.length;

  // Reset all columns to visible
  const resetVisibility = () => {
    table.resetColumnVisibility();
  };

  // Toggle all columns
  const toggleAll = () => {
    const allVisible = visibleCount === totalCount;
    toggleableColumns.forEach((column) => {
      column.toggleVisibility(!allVisible);
    });
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 dark:border-dark-200 rounded-lg bg-white dark:bg-dark-100 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-200 transition-colors"
      >
        <Columns className="w-4 h-4" />
        <span>Columns</span>
        <span className="text-xs text-gray-400">
          ({visibleCount}/{totalCount})
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1 z-50 min-w-[200px] bg-white dark:bg-dark-100 border border-gray-200 dark:border-dark-200 rounded-lg shadow-lg export-menu">
          {/* Header */}
          <div className="flex items-center justify-between px-3 py-2 border-b border-gray-200 dark:border-dark-200">
            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
              Toggle Columns
            </span>
            <button
              onClick={resetVisibility}
              className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              title="Reset to default"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Toggle all */}
          <button
            onClick={toggleAll}
            className="w-full flex items-center gap-2 px-3 py-2 text-sm text-left hover:bg-gray-50 dark:hover:bg-dark-200 border-b border-gray-200 dark:border-dark-200"
          >
            {visibleCount === totalCount ? (
              <EyeOff className="w-4 h-4 text-gray-400" />
            ) : (
              <Eye className="w-4 h-4 text-primary-500" />
            )}
            <span className="text-gray-700 dark:text-gray-300">
              {visibleCount === totalCount ? 'Hide All' : 'Show All'}
            </span>
          </button>

          {/* Column list */}
          <div className="column-visibility-panel py-1">
            {toggleableColumns.map((column) => {
              const isVisible = column.getIsVisible();
              const header = column.columnDef.header;
              const label = typeof header === 'string' ? header : column.id;

              return (
                <button
                  key={column.id}
                  onClick={() => column.toggleVisibility()}
                  className="w-full flex items-center gap-2 px-3 py-2 text-sm text-left hover:bg-gray-50 dark:hover:bg-dark-200"
                >
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                      isVisible
                        ? 'bg-primary-500 border-primary-500 text-white'
                        : 'border-gray-300 dark:border-dark-200'
                    }`}
                  >
                    {isVisible && (
                      <svg
                        className="w-3 h-3"
                        viewBox="0 0 12 12"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M2 6l3 3 5-6" />
                      </svg>
                    )}
                  </div>
                  <span
                    className={
                      isVisible
                        ? 'text-gray-900 dark:text-gray-100'
                        : 'text-gray-400 dark:text-gray-500'
                    }
                  >
                    {label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default ColumnVisibility;
