import { FIELD_TYPES } from './constants';

export const validateField = ({
  field,
  value,
  apiResponseErrors = {},
  apiResponseValues = {},
  formValues = {},
  context = {},
}) => {
  const errors = [];
  const {
    name,
    fieldName,
    field_type,
    fieldType,
    mandatory,
    maxLength,
    minLength,
    display_name,
  } = field;

  const fieldKey = name || fieldName;
  const type = field_type || fieldType;
  const label = display_name || fieldKey;

  // Skip readonly fields
  if (field.readonly || field.read_only) {
    return null;
  }

  // Mandatory check
  if (mandatory) {
    if (value === undefined || value === null || value === '') {
      errors.push(`${label} is required`);
      return errors; // Return early - no point validating empty required field
    }
    // For arrays (multiselect)
    if (Array.isArray(value) && value.length === 0) {
      errors.push(`${label} is required`);
      return errors;
    }
  }

  // Skip further validation if value is empty and not mandatory
  if (value === undefined || value === null || value === '') {
    return null;
  }

  // Type-specific validation
  switch (type) {
    case FIELD_TYPES.TEXT:
    case FIELD_TYPES.STRING:
      if (typeof value === 'string') {
        // Check for restricted characters
        if (!/^[^<>;\\|]*$/.test(value)) {
          errors.push(`${label} contains restricted special characters`);
        }
        // Min length
        if (minLength && value.length < minLength) {
          errors.push(`${label} must be at least ${minLength} characters`);
        }
        // Max length
        if (maxLength && value.length > maxLength) {
          errors.push(`${label} must be at most ${maxLength} characters`);
        }
      }
      break;

    case FIELD_TYPES.NUMBER:
    case FIELD_TYPES.INTEGER: {
      const numValue = typeof value === 'string' ? parseInt(value, 10) : value;
      if (isNaN(numValue)) {
        errors.push(`${label} must be a valid number`);
      } else if (type === FIELD_TYPES.INTEGER && !Number.isInteger(numValue)) {
        errors.push(`${label} must be a whole number`);
      }
      break;
    }

    case FIELD_TYPES.FLOAT: {
      const floatValue = typeof value === 'string' ? parseFloat(value) : value;
      if (isNaN(floatValue)) {
        errors.push(`${label} must be a valid number`);
      }
      break;
    }

    case FIELD_TYPES.DATE:
      // Basic date format validation (YYYY-MM-DD)
      if (typeof value === 'string' && value && !/^\d{4}-\d{2}-\d{2}/.test(value)) {
        errors.push(`${label} must be a valid date`);
      }
      break;

    case FIELD_TYPES.DATETIME:
      // Basic datetime validation
      if (typeof value === 'string' && value && !/^\d{4}-\d{2}-\d{2}/.test(value)) {
        errors.push(`${label} must be a valid date and time`);
      }
      break;

    case FIELD_TYPES.RELATED_FIELD:
    case FIELD_TYPES.RELATED_FIELD_PARAMS:
      // Must be a valid ID (number or non-empty)
      if (mandatory && (value === null || value === undefined || value === '')) {
        errors.push(`Please select ${label}`);
      }
      break;

    case FIELD_TYPES.RELATED_FIELD_MULTISELECT:
      if (mandatory && (!Array.isArray(value) || value.length === 0)) {
        errors.push(`Please select at least one ${label}`);
      }
      break;

    case FIELD_TYPES.TEXTAREA:
      if (typeof value === 'string') {
        if (maxLength && value.length > maxLength) {
          errors.push(`${label} must be at most ${maxLength} characters`);
        }
      }
      break;

    default:
      // No specific validation for other types
      break;
  }

  // API error handling (server-side validation errors)
  const apiError = apiResponseErrors?.[fieldKey];
  if (apiError) {
    const originalValue = apiResponseValues?.[fieldKey];
    const hasChanged = value !== originalValue;
    if (!hasChanged) {
      errors.push(apiError);
    }
  }

  return errors.length > 0 ? errors : null;
};

/**
 * Common custom validators for specific field types
 */
export const customValidators = {
  // No consecutive spaces
  noConsecutiveSpaces: (value) => {
    if (typeof value !== 'string') return true;
    return !/ {2,}/.test(value);
  },

  // Valid email format
  isValidEmail: (value) => {
    if (!value) return true;
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  },

  // Valid mobile (10 digits)
  isValidMobile: (value) => {
    if (!value) return true;
    return /^\d{10}$/.test(value);
  },

  // Valid pincode (6 digits)
  isValidPincode: (value) => {
    if (!value) return true;
    return /^\d{6}$/.test(value);
  },

  // Valid PAN
  isValidPAN: (value) => {
    if (!value) return true;
    return /^[A-Z]{5}\d{4}[A-Z]$/.test(value);
  },

  // Valid Aadhaar (12 digits)
  isValidAadhaar: (value) => {
    if (!value) return true;
    return /^\d{12}$/.test(value);
  },

  // No special characters (alphanumeric and spaces only)
  noSpecialCharacters: (value) => {
    if (!value) return true;
    return /^[a-zA-Z0-9 ]*$/.test(value);
  },

  // Valid GST number
  isValidGST: (value) => {
    if (!value) return true;
    return /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/.test(value);
  },
};

/**
 * Capitalize first letter of a string
 */
export const capitalizeFirstLetter = (string) => {
  if (!string) return '';
  return string.charAt(0).toUpperCase() + string.slice(1);
};
