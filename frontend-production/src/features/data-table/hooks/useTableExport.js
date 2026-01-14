import { useCallback } from 'react';
import { exportToCSV, exportToJSON } from '../utils/exportHelpers';

/**
 * Hook for table export functionality
 */
export function useTableExport(table, options = {}) {
  const { fileName = 'export' } = options;

  const handleExportCSV = useCallback(
    (exportOptions = {}) => {
      exportToCSV(table, {
        fileName,
        ...exportOptions,
      });
    },
    [table, fileName]
  );

  const handleExportJSON = useCallback(
    (exportOptions = {}) => {
      exportToJSON(table, {
        fileName,
        ...exportOptions,
      });
    },
    [table, fileName]
  );

  const handleExportSelectedCSV = useCallback(() => {
    exportToCSV(table, {
      fileName: `${fileName}_selected`,
      onlySelected: true,
    });
  }, [table, fileName]);

  const handleExportSelectedJSON = useCallback(() => {
    exportToJSON(table, {
      fileName: `${fileName}_selected`,
      onlySelected: true,
    });
  }, [table, fileName]);

  const hasSelectedRows = table.getSelectedRowModel().rows.length > 0;
  const totalRows = table.getFilteredRowModel().rows.length;
  const selectedRowCount = table.getSelectedRowModel().rows.length;

  return {
    exportCSV: handleExportCSV,
    exportJSON: handleExportJSON,
    exportSelectedCSV: handleExportSelectedCSV,
    exportSelectedJSON: handleExportSelectedJSON,
    hasSelectedRows,
    totalRows,
    selectedRowCount,
  };
}

export default useTableExport;
