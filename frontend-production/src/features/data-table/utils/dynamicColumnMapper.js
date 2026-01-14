import {
  createTextColumn,
  createNumberColumn,
  createDateColumn,
  createDateTimeColumn,
  createBooleanColumn,
  createBadgeColumn,
  createFileColumn,
  createEmailColumn,
  createJsonColumn,
} from './columnHelpers';
import { COLUMN_DEFAULTS } from './defaults';

/**
 * Maps field_type to column creator function
 */
const fieldTypeToColumnCreator = {
  text: createTextColumn,
  textarea: createTextColumn,
  email: createEmailColumn,
  mobile_number: createTextColumn,
  date: createDateColumn,
  date_time: createDateTimeColumn,
  float: createNumberColumn,
  number: createNumberColumn,
  boolean: createBooleanColumn,
  checkbox: createBooleanColumn,
  choices: 'badge', // Special handling for badge columns
  choicesRadio: 'badge',
  file: createFileColumn,
  json: createJsonColumn,
  objectJson: createJsonColumn,
  related_field: createTextColumn,
  related_field_params: createTextColumn,
  related_field_multiselect: createTextColumn,
  multiselect_array: createTextColumn,
};

const excludedFieldTypes = ['image', 'image_file'];

/**
 * Generate badge variant map from options array
 * @param {Array} options - Array of { id, label, value } objects
 * @returns {Object} variantMap for createBadgeColumn
 */
const generateVariantMapFromOptions = (options = []) => {
  const variants = ['primary', 'success', 'warning', 'info', 'danger', 'default'];
  const variantMap = {};

  options.forEach((option, index) => {
    variantMap[option.value] = {
      label: option.label,
      variant: variants[index % variants.length],
    };
  });

  return variantMap;
};

/**
 * Generate boolean variant map from options object
 * @param {Object} options - { true: "Yes", false: "No" }
 * @returns {Object} { trueLabel, falseLabel }
 */
const getBooleanLabels = (options = {}) => {
  return {
    trueLabel: options.true || 'Yes',
    falseLabel: options.false || 'No',
  };
};

/**
 * Create a column definition from field metadata
 * @param {Object} field - Field metadata object
 * @returns {Object} Column definition for DataTable
 */
const createColumnFromField = (field) => {
  const {
    fieldName,
    display_name,
    field_type,
    options,
    minWidth,
    maxWidth,
    left_pin,
    right_pin,
    isHyperLink,
  } = field;

  // Base column options
  const columnOptions = {
    size: minWidth ? parseInt(minWidth, 10) : COLUMN_DEFAULTS.size,
    minSize: minWidth ? parseInt(minWidth, 10) : COLUMN_DEFAULTS.minSize,
    maxSize: maxWidth ? parseInt(maxWidth, 10) : COLUMN_DEFAULTS.maxSize,
    isHyperLink,
  };

  // Handle column pinning - check for truthy values including string "true"
  if (left_pin === true || left_pin === 'true') {
    columnOptions.enablePinning = true;
    columnOptions.pinned = 'left';
  } else if (right_pin === true || right_pin === 'true') {
    columnOptions.enablePinning = true;
    columnOptions.pinned = 'right';
  }

  // Get the column creator function
  const columnCreator = fieldTypeToColumnCreator[field_type];

  // Handle badge columns (choices)
  if (columnCreator === 'badge') {
    const variantMap = generateVariantMapFromOptions(options);
    return createBadgeColumn(fieldName, display_name, variantMap, columnOptions);
  }

  // Handle boolean columns with custom labels
  if (field_type === 'boolean' || field_type === 'checkbox') {
    const booleanLabels = getBooleanLabels(options);
    return createBooleanColumn(fieldName, display_name, {
      ...columnOptions,
      ...booleanLabels,
    });
  }

  // Use the column creator function or fallback to text column
  const creator = typeof columnCreator === 'function' ? columnCreator : createTextColumn;
  return creator(fieldName, display_name, columnOptions);
};

/**
 * Generate columns from module metadata
 * Extensible for onetoone, onetomany, and manytomany field types
 *
 * @param {Object} moduleData - The currentModuleDataForForm object
 * @param {Object} options - Configuration options
 * @param {string} options.identifier - 'onetoone' | 'onetomany' | 'manytomany'
 * @returns {Array} Array of column definitions for DataTable
 */
export const generateColumnsFromMetadata = (
  moduleData,
  options = { identifier: 'onetoone' }
) => {
  const { identifier = 'onetoone' } = options;

  // Get fields array from the specified identifier
  const fields = moduleData?.[identifier] || [];

  // Filter by display_def: true, sort by list_view_order_index
  return fields
    .filter((field) => field.display_def === true && !excludedFieldTypes.includes(field.field_type))
    .sort((a, b) => {
      const orderA = a.list_view_order_index ?? a.order_index ?? 999;
      const orderB = b.list_view_order_index ?? b.order_index ?? 999;
      return orderA - orderB;
    })
    .map((field) => createColumnFromField(field));
};

/**
 * Get all field types that are supported
 * @returns {Array} Array of supported field type strings
 */
export const getSupportedFieldTypes = () => Object.keys(fieldTypeToColumnCreator);

export default {
  generateColumnsFromMetadata,
  getSupportedFieldTypes,
};
