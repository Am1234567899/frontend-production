/**
 * Custom filter functions for TanStack Table
 */

// Fuzzy text search (case-insensitive contains)
export const fuzzyFilter = (row, columnId, filterValue) => {
  if (!filterValue) return true;
  const value = String(row.getValue(columnId) ?? '').toLowerCase();
  return value.includes(String(filterValue).toLowerCase());
};

// Exact match filter
export const exactFilter = (row, columnId, filterValue) => {
  if (!filterValue) return true;
  return row.getValue(columnId) === filterValue;
};

// Starts with filter
export const startsWithFilter = (row, columnId, filterValue) => {
  if (!filterValue) return true;
  const value = String(row.getValue(columnId) ?? '').toLowerCase();
  return value.startsWith(String(filterValue).toLowerCase());
};

// Number range filter { min, max }
export const numberRangeFilter = (row, columnId, filterValue) => {
  if (!filterValue) return true;
  const value = row.getValue(columnId);
  const { min, max } = filterValue;

  if (min !== undefined && min !== '' && value < Number(min)) return false;
  if (max !== undefined && max !== '' && value > Number(max)) return false;
  return true;
};

// Greater than filter
export const greaterThanFilter = (row, columnId, filterValue) => {
  if (filterValue === undefined || filterValue === '') return true;
  return row.getValue(columnId) > Number(filterValue);
};

// Less than filter
export const lessThanFilter = (row, columnId, filterValue) => {
  if (filterValue === undefined || filterValue === '') return true;
  return row.getValue(columnId) < Number(filterValue);
};

// Date range filter { start, end }
export const dateRangeFilter = (row, columnId, filterValue) => {
  if (!filterValue) return true;
  const value = new Date(row.getValue(columnId));
  const { start, end } = filterValue;

  if (start && value < new Date(start)) return false;
  if (end && value > new Date(end)) return false;
  return true;
};

// Multi-select filter (array of values)
export const multiSelectFilter = (row, columnId, filterValue) => {
  if (!filterValue || filterValue.length === 0) return true;
  return filterValue.includes(row.getValue(columnId));
};

// Select filter (single value)
export const selectFilter = (row, columnId, filterValue) => {
  if (!filterValue || filterValue === '') return true;
  return row.getValue(columnId) === filterValue;
};

// Export all filter functions as an object for TanStack Table
export const filterFns = {
  fuzzy: fuzzyFilter,
  exact: exactFilter,
  startsWith: startsWithFilter,
  numberRange: numberRangeFilter,
  greaterThan: greaterThanFilter,
  lessThan: lessThanFilter,
  dateRange: dateRangeFilter,
  multiSelect: multiSelectFilter,
  select: selectFilter,
};

export default filterFns;
