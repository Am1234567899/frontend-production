/**
 * Export utilities for DataTable
 */

/**
 * Download a file with the given content
 * @param {string} content - File content
 * @param {string} fileName - File name with extension
 * @param {string} mimeType - MIME type of the file
 */
export const downloadFile = (content, fileName, mimeType) => {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
};

/**
 * Escape CSV cell value
 * @param {any} value - Cell value
 * @returns {string} - Escaped CSV value
 */
const escapeCsvValue = (value) => {
  if (value == null) return '';
  const stringValue = String(value);
  // Escape double quotes and wrap in quotes if contains comma, newline, or quote
  if (stringValue.includes(',') || stringValue.includes('\n') || stringValue.includes('"')) {
    return `"${stringValue.replace(/"/g, '""')}"`;
  }
  return stringValue;
};

/**
 * Export table data to CSV
 * @param {Object} table - TanStack table instance
 * @param {Object} options - Export options
 * @param {string} options.fileName - File name without extension
 * @param {boolean} options.onlySelected - Export only selected rows
 * @param {boolean} options.onlyVisible - Export only visible columns
 */
export const exportToCSV = (table, options = {}) => {
  const { fileName = 'export', onlySelected = false, onlyVisible = true } = options;

  // Get columns to export
  const columns = onlyVisible
    ? table.getVisibleLeafColumns()
    : table.getAllLeafColumns();

  // Filter out non-exportable columns (like actions, selection)
  const exportableColumns = columns.filter((col) => {
    const colDef = col.columnDef;
    return colDef.enableExport !== false && col.id !== 'select' && col.id !== 'actions';
  });

  // Get headers
  const headers = exportableColumns.map((col) => {
    const header = col.columnDef.header;
    return typeof header === 'string' ? header : col.id;
  });

  // Get rows
  const rows = onlySelected
    ? table.getSelectedRowModel().rows
    : table.getFilteredRowModel().rows;

  // Build CSV content
  const csvRows = [
    headers.map(escapeCsvValue).join(','),
    ...rows.map((row) =>
      exportableColumns
        .map((col) => escapeCsvValue(row.getValue(col.id)))
        .join(',')
    ),
  ];

  const csvContent = csvRows.join('\n');
  downloadFile(csvContent, `${fileName}.csv`, 'text/csv;charset=utf-8;');
};

/**
 * Export table data to JSON
 * @param {Object} table - TanStack table instance
 * @param {Object} options - Export options
 */
export const exportToJSON = (table, options = {}) => {
  const { fileName = 'export', onlySelected = false, onlyVisible = true } = options;

  const columns = onlyVisible
    ? table.getVisibleLeafColumns()
    : table.getAllLeafColumns();

  const exportableColumns = columns.filter((col) => {
    const colDef = col.columnDef;
    return colDef.enableExport !== false && col.id !== 'select' && col.id !== 'actions';
  });

  const rows = onlySelected
    ? table.getSelectedRowModel().rows
    : table.getFilteredRowModel().rows;

  const data = rows.map((row) => {
    const obj = {};
    exportableColumns.forEach((col) => {
      const header = col.columnDef.header;
      const key = typeof header === 'string' ? header : col.id;
      obj[key] = row.getValue(col.id);
    });
    return obj;
  });

  const jsonContent = JSON.stringify(data, null, 2);
  downloadFile(jsonContent, `${fileName}.json`, 'application/json');
};

export default { downloadFile, exportToCSV, exportToJSON };
