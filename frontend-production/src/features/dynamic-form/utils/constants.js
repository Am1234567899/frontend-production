// Field type constants for dynamic form rendering
export const FIELD_TYPES = {
  TEXT: 'text',
  STRING: 'string',
  NUMBER: 'number',
  INTEGER: 'integer',
  FLOAT: 'float',
  DATE: 'date',
  DATETIME: 'datetime',
  BOOLEAN: 'boolean',
  CHECKBOX: 'checkbox',
  SELECT: 'select',
  CHOICES: 'choices',
  TEXTAREA: 'textarea',
  JSON: 'json',
  OBJECTJSON: 'objectJson',
  RELATED_FIELD: 'related_field',
  RELATED_FIELD_PARAMS: 'related_field_params',
  RELATED_FIELD_MULTISELECT: 'related_field_multiselect',
  IMAGE_FILE: 'image_file',
};

// Field types that use API dropdowns
export const API_DROPDOWN_TYPES = [
  FIELD_TYPES.RELATED_FIELD,
  FIELD_TYPES.RELATED_FIELD_PARAMS,
  FIELD_TYPES.RELATED_FIELD_MULTISELECT,
];

// Field types that are text-based inputs
export const TEXT_INPUT_TYPES = [
  FIELD_TYPES.TEXT,
  FIELD_TYPES.STRING,
];

// Field types that are numeric inputs
export const NUMERIC_INPUT_TYPES = [
  FIELD_TYPES.NUMBER,
  FIELD_TYPES.INTEGER,
  FIELD_TYPES.FLOAT,
];

// Field types that are date inputs
export const DATE_INPUT_TYPES = [
  FIELD_TYPES.DATE,
  FIELD_TYPES.DATETIME,
];

// Field types that are boolean/checkbox
export const BOOLEAN_INPUT_TYPES = [
  FIELD_TYPES.BOOLEAN,
  FIELD_TYPES.CHECKBOX,
];

// Field types that are json/objectJson
export const JSON_INPUT_TYPES = [
  FIELD_TYPES.JSON,
  FIELD_TYPES.OBJECTJSON,
];

// Default page size for infinite scroll dropdowns
export const DEFAULT_PAGE_SIZE = 15;

// Debounce delay for search inputs (ms)
export const SEARCH_DEBOUNCE_DELAY = 300;
