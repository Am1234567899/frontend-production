import {
  startOfWeek,
  endOfWeek,
  startOfMonth,
  endOfMonth,
  startOfQuarter,
  endOfQuarter,
  startOfYear,
  endOfYear,
  subWeeks,
  subMonths,
  subQuarters,
  subYears,
  subDays,
  format,
} from 'date-fns';
import { lookUpExpressionsUtility } from '../../../pages/Development/utils/constants';

// ============================================================================
// CONSTANTS
// ============================================================================

/** Expressions that don't require a value input */
const NO_VALUE_EXPRESSIONS = ['isnull'];

/** Expressions that require two values (range) */
const RANGE_EXPRESSIONS = ['range'];

/** Maps field types to their corresponding input types */
const FIELD_TYPE_TO_INPUT = {
  // Numeric
  number: 'number',
  integer: 'number',
  float: 'number',

  // Date/Time
  date: 'date',
  datetime: 'datetime',
  date_time: 'datetime',

  // Boolean
  boolean: 'boolean',
  checkbox: 'boolean',

  // Select
  select: 'select',
  choices: 'select',
  choicesradio: 'select',

  // Related
  related_field: 'related',
  related_field_params: 'related',
  related_field_multiselect: 'related',
};

/** Duration presets for date range filters (Range/Between operator) */
export const DURATION_PRESETS = [
  { value: 'custom', label: 'Custom' },
  { value: 'this_week', label: 'This Week' },
  { value: 'this_month', label: 'This Month' },
  { value: 'this_quarter', label: 'This Quarter' },
  { value: 'this_year', label: 'This Year' },
  { value: 'previous_week', label: 'Previous Week' },
  { value: 'previous_month', label: 'Previous Month' },
  { value: 'previous_quarter', label: 'Previous Quarter' },
  { value: 'previous_year', label: 'Previous Year' },
];

/** Duration presets for single date filters (After/Before/Equal operators) */
export const SINGLE_DATE_PRESETS = [
  { value: 'custom', label: 'Custom' },
  { value: 'today', label: 'Today' },
  { value: 'yesterday', label: 'Yesterday' },
];

/**
 * Calculate date range based on duration preset
 * @param {string} preset - The duration preset value
 * @returns {{ from: string, to: string }} - Date range in 'yyyy-MM-dd' format
 */
export const calculateDateRange = (preset) => {
  const today = new Date();
  const formatDate = (d) => format(d, 'yyyy-MM-dd');

  switch (preset) {
    case 'this_week':
      return {
        from: formatDate(startOfWeek(today, { weekStartsOn: 1 })),
        to: formatDate(endOfWeek(today, { weekStartsOn: 1 })),
      };
    case 'this_month':
      return {
        from: formatDate(startOfMonth(today)),
        to: formatDate(endOfMonth(today)),
      };
    case 'this_quarter':
      return {
        from: formatDate(startOfQuarter(today)),
        to: formatDate(endOfQuarter(today)),
      };
    case 'this_year':
      return {
        from: formatDate(startOfYear(today)),
        to: formatDate(endOfYear(today)),
      };
    case 'previous_week': {
      const prevWeek = subWeeks(today, 1);
      return {
        from: formatDate(startOfWeek(prevWeek, { weekStartsOn: 1 })),
        to: formatDate(endOfWeek(prevWeek, { weekStartsOn: 1 })),
      };
    }
    case 'previous_month': {
      const prevMonth = subMonths(today, 1);
      return {
        from: formatDate(startOfMonth(prevMonth)),
        to: formatDate(endOfMonth(prevMonth)),
      };
    }
    case 'previous_quarter': {
      const prevQuarter = subQuarters(today, 1);
      return {
        from: formatDate(startOfQuarter(prevQuarter)),
        to: formatDate(endOfQuarter(prevQuarter)),
      };
    }
    case 'previous_year': {
      const prevYear = subYears(today, 1);
      return {
        from: formatDate(startOfYear(prevYear)),
        to: formatDate(endOfYear(prevYear)),
      };
    }
    default:
      return { from: '', to: '' };
  }
};

/**
 * Calculate single date based on duration preset
 * @param {string} preset - The duration preset value
 * @returns {string} - Date in 'yyyy-MM-dd' format
 */
export const calculateSingleDate = (preset) => {
  const today = new Date();
  const formatDate = (d) => format(d, 'yyyy-MM-dd');

  switch (preset) {
    case 'today':
      return formatDate(today);
    case 'yesterday':
      return formatDate(subDays(today, 1));
    default:
      return '';
  }
};

// ============================================================================
// EXPRESSION HELPERS
// ============================================================================

/**
 * Get display label for an expression code
 */
export const getExpressionLabel = (expression) =>
  lookUpExpressionsUtility[expression] || expression;

/**
 * Convert backend look_up_expressions to dropdown options
 */
export const convertExpressionsToOptions = (expressions = []) =>
  expressions.map((expr) => ({
    value: expr,
    label: getExpressionLabel(expr),
  }));

/**
 * Check if expression requires a value input
 */
export const expressionRequiresValue = (expression) =>
  !NO_VALUE_EXPRESSIONS.includes(expression);

/**
 * Check if expression requires range (two values)
 */
export const expressionRequiresRange = (expression) =>
  RANGE_EXPRESSIONS.includes(expression);

// ============================================================================
// FIELD TYPE HELPERS
// ============================================================================

/**
 * Get the input component type for a field type
 */
export const getValueInputType = (fieldType) =>
  FIELD_TYPE_TO_INPUT[fieldType?.toLowerCase()] || 'text';

// ============================================================================
// FILTER ROW FACTORY
// ============================================================================

/**
 * Generate unique ID for filter rows
 */
export const generateFilterId = () =>
  `filter_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`;

/**
 * Create a new empty filter row
 */
export const createEmptyFilterRow = () => ({
  id: generateFilterId(),
  column: '',
  columnType: '',
  columnLabel: '',
  expression: '',
  duration: 'custom', // Duration preset for date range filters
  value: '',
  value2: '',
  logicWithNext: 'AND', // Logic operator to connect with next row
});

// ============================================================================
// CRITERIA PATTERN HELPERS
// ============================================================================

/**
 * Generate pattern string from criteria with nested parentheses
 * e.g., 3 rows with AND, AND → "((1 AND 2) AND 3)"
 * e.g., 4 rows with AND, OR, AND → "(((1 AND 2) OR 3) AND 4)"
 */
export const generatePatternString = (criteria) => {
  if (!criteria || criteria.length === 0) return '';
  if (criteria.length === 1) return '(1)';

  // Build nested pattern from left to right
  let pattern = '(1';
  for (let i = 0; i < criteria.length - 1; i++) {
    const operator = criteria[i].logicWithNext || 'AND';
    pattern = `(${pattern} ${operator} ${i + 2})`;
  }
  return pattern;
};

/**
 * Parse pattern string and extract operators between consecutive numbers
 * e.g., "((1 AND 2) OR 3)" → ['AND', 'OR']
 * Returns null if invalid
 */
export const parsePatternString = (pattern, rowCount) => {
  if (!pattern || rowCount < 2) return null;

  // Remove all parentheses and extra spaces
  const cleaned = pattern.replace(/[()]/g, '').replace(/\s+/g, ' ').trim();

  // Extract tokens (numbers and operators)
  const tokens = cleaned.split(' ').filter(Boolean);

  // Validate: should have 2*n-1 tokens (n numbers, n-1 operators)
  if (tokens.length !== rowCount * 2 - 1) return null;

  const operators = [];
  const numbers = new Set();

  for (let i = 0; i < tokens.length; i++) {
    if (i % 2 === 0) {
      // Should be a number
      const num = parseInt(tokens[i], 10);
      if (isNaN(num) || num < 1 || num > rowCount || numbers.has(num)) {
        return null;
      }
      numbers.add(num);
    } else {
      // Should be AND or OR
      const op = tokens[i].toUpperCase();
      if (op !== 'AND' && op !== 'OR') {
        return null;
      }
      operators.push(op);
    }
  }

  // Validate all numbers 1 to rowCount are present
  if (numbers.size !== rowCount) return null;

  return operators;
};

/**
 * Validate pattern has correct row numbers and operators
 */
export const validatePattern = (pattern, rowCount) => {
  return parsePatternString(pattern, rowCount) !== null;
};

// ============================================================================
// PAYLOAD BUILDER
// ============================================================================

const hasValidValue = (row) => {
  if (!expressionRequiresValue(row.expression)) return true;
  return row.value !== '' && row.value != null;
};

/**
 * Format date string for API (DD/MM/YYYY)
 */
const formatDateForAPI = (dateStr) => {
  if (!dateStr) return '';
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return dateStr;
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

/**
 * Convert a filter row to API format
 */
const rowToFilter = (row) => {
  const isDateField = ['date', 'datetime', 'date_time'].includes(row.columnType?.toLowerCase());

  let value = row.value;
  // Format date range as "DD/MM/YYYY-DD/MM/YYYY"
  if (isDateField && row.value && row.value2) {
    value = `${formatDateForAPI(row.value)}-${formatDateForAPI(row.value2)}`;
  } else if (isDateField && row.value) {
    value = formatDateForAPI(row.value);
  }

  return {
    field: row.column,
    expression: row.expression,
    duration: isDateField ? (row.duration || 'custom') : '',
    value: value,
    operator: row.logicWithNext || 'AND',
  };
};

/**
 * Build API-ready filter payload from filter state
 */
export const buildFilterPayload = ({ criteria, patternString }) => {
  const validFilters = criteria.filter(
    (row) => row.column && row.expression && hasValidValue(row)
  );

  const filterObject = {};
  validFilters.forEach((row, index) => {
    filterObject[String(index + 1)] = rowToFilter(row);
  });

  return {
    filters: {
      filter: filterObject,
      criteria_pattern: patternString || generatePatternString(criteria),
    },
  };
};
