import { useState, useRef, useEffect } from 'react';
import { Download, FileSpreadsheet, FileJson, ChevronDown } from 'lucide-react';
import { useTableExport } from '../../hooks/useTableExport';

/**
 * Export menu dropdown
 */
const ExportMenu = ({ table, fileName = 'export', className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const {
    exportCSV,
    exportJSON,
    exportSelectedCSV,
    exportSelectedJSON,
    hasSelectedRows,
    totalRows,
    selectedRowCount,
  } = useTableExport(table, { fileName });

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

  const handleExport = (exportFn) => {
    exportFn();
    setIsOpen(false);
  };

  return (
    <div className={`relative ${className}`} ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 dark:border-dark-200 rounded-lg bg-white dark:bg-dark-100 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-200 transition-colors"
      >
        <Download className="w-4 h-4" />
        <span>Export</span>
        <ChevronDown className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 top-full mt-1 z-50 min-w-[200px] bg-white dark:bg-dark-100 border border-gray-200 dark:border-dark-200 rounded-lg shadow-lg export-menu">
          {/* Export all section */}
          <div className="px-3 py-2 border-b border-gray-200 dark:border-dark-200">
            <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
              Export All ({totalRows} rows)
            </p>
          </div>

          <button
            onClick={() => handleExport(exportCSV)}
            className="w-full flex items-center gap-3 px-3 py-2 text-sm text-left hover:bg-gray-50 dark:hover:bg-dark-200 text-gray-700 dark:text-gray-300"
          >
            <FileSpreadsheet className="w-4 h-4 text-green-600" />
            <span>Export as CSV</span>
          </button>

          <button
            onClick={() => handleExport(exportJSON)}
            className="w-full flex items-center gap-3 px-3 py-2 text-sm text-left hover:bg-gray-50 dark:hover:bg-dark-200 text-gray-700 dark:text-gray-300"
          >
            <FileJson className="w-4 h-4 text-blue-600" />
            <span>Export as JSON</span>
          </button>

          {/* Export selected section */}
          {hasSelectedRows && (
            <>
              <div className="px-3 py-2 border-t border-b border-gray-200 dark:border-dark-200">
                <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase">
                  Export Selected ({selectedRowCount} rows)
                </p>
              </div>

              <button
                onClick={() => handleExport(exportSelectedCSV)}
                className="w-full flex items-center gap-3 px-3 py-2 text-sm text-left hover:bg-gray-50 dark:hover:bg-dark-200 text-gray-700 dark:text-gray-300"
              >
                <FileSpreadsheet className="w-4 h-4 text-green-600" />
                <span>Selected as CSV</span>
              </button>

              <button
                onClick={() => handleExport(exportSelectedJSON)}
                className="w-full flex items-center gap-3 px-3 py-2 text-sm text-left hover:bg-gray-50 dark:hover:bg-dark-200 text-gray-700 dark:text-gray-300"
              >
                <FileJson className="w-4 h-4 text-blue-600" />
                <span>Selected as JSON</span>
              </button>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default ExportMenu;
