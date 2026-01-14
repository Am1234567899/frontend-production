/**
 * Custom sorting functions for TanStack Table
 */

// Basic string comparison (case-insensitive)
export const stringSort = (rowA, rowB, columnId) => {
  const a = String(rowA.getValue(columnId) ?? '').toLowerCase();
  const b = String(rowB.getValue(columnId) ?? '').toLowerCase();
  return a.localeCompare(b);
};

// Number comparison
export const numberSort = (rowA, rowB, columnId) => {
  const a = Number(rowA.getValue(columnId)) || 0;
  const b = Number(rowB.getValue(columnId)) || 0;
  return a - b;
};

// Date comparison
export const dateSort = (rowA, rowB, columnId) => {
  const a = new Date(rowA.getValue(columnId));
  const b = new Date(rowB.getValue(columnId));
  return a.getTime() - b.getTime();
};

// Boolean comparison (true first)
export const booleanSort = (rowA, rowB, columnId) => {  
  const a = rowA.getValue(columnId);
  const b = rowB.getValue(columnId);
  return a === b ? 0 : a ? -1 : 1;
};

// Null-safe comparison (nulls last)
export const nullsLastSort = (rowA, rowB, columnId) => {
  const a = rowA.getValue(columnId);
  const b = rowB.getValue(columnId);

  if (a == null && b == null) return 0;
  if (a == null) return 1;
  if (b == null) return -1;

  if (typeof a === 'string') {
    return a.toLowerCase().localeCompare(b.toLowerCase());
  }
  return a < b ? -1 : a > b ? 1 : 0;
};

// Export all sorting functions
export const sortingFns = {
  string: stringSort,
  number: numberSort,
  date: dateSort,
  boolean: booleanSort,
  nullsLast: nullsLastSort,
};

export default sortingFns;
