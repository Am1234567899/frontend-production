import {
  FIELD_TYPES,
  API_DROPDOWN_TYPES,
  TEXT_INPUT_TYPES,
  NUMERIC_INPUT_TYPES,
  DATE_INPUT_TYPES,
  BOOLEAN_INPUT_TYPES,
} from './constants';


// -------Checking is Api Dropdown field_type----
export const isApiDropdownType = (fieldType) => {
  return API_DROPDOWN_TYPES.includes(fieldType);
};


//-------- Checking Text field_type----------- 
export const isTextInputType = (fieldType) => {
  return TEXT_INPUT_TYPES.includes(fieldType);
};

//--------Checking Number field_type----------
export const isNumericInputType = (fieldType) => {
  return NUMERIC_INPUT_TYPES.includes(fieldType);
};

//------ Checking Date field_type----------
export const isDateInputType = (fieldType) => {
  return DATE_INPUT_TYPES.includes(fieldType);
};

//------- Checking Boolean field_type-----
export const isBooleanInputType = (fieldType) => {
  return BOOLEAN_INPUT_TYPES.includes(fieldType);
};


// ------Checking Multiselect field_type----
export const isMultiselectType = (fieldType) => {
  return fieldType === FIELD_TYPES.RELATED_FIELD_MULTISELECT;
};

// ------Checking value based on field_type ---
export const isFieldValueEmpty = (value, fieldType) => {
  // Multiselect - empty array
  if (isMultiselectType(fieldType)) {
    return !Array.isArray(value) || value.length === 0;
  }

  // Boolean - never considered empty (false is valid)
  if (isBooleanInputType(fieldType)) {
    return value === undefined || value === null;
  }

  // Numeric - null/undefined is empty, 0 is valid
  if (isNumericInputType(fieldType)) {
    return value === undefined || value === null || value === '';
  }

  // API Dropdown - null is empty
  if (isApiDropdownType(fieldType)) {
    return value === undefined || value === null;
  }

  // Default - standard empty check
  return value === undefined || value === null || value === '';
};


// E.g., for field "customer_id" with related_field_name "customer_name",
export const getRelatedFieldDisplayKey = (fieldName, relatedFieldName) => {
  return `${fieldName}__${relatedFieldName}`;
};


// Format date to YYYY-MM-DD for input[type="date"]
export const formatDateForInput = (date) => {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';
  return d.toISOString().split('T')[0];
};

//  Format datetime to YYYY-MM-DDTHH:MM for input[type="datetime-local"]
export const formatDateTimeForInput = (datetime) => {
  if (!datetime) return '';
  const d = new Date(datetime);
  if (isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 16);
};

// Format date for display: DD/MM/YYYY (e.g., 12/01/2001)
export const formatDateForDisplay = (date) => {
  if (!date) return '';
  const d = new Date(date);
  if (isNaN(d.getTime())) return '';
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  return `${day}/${month}/${year}`;
};

// Format datetime for display: DD/MM/YYYY hh:mm AM/PM (e.g., 12/01/2026 12:21 AM)
export const formatDateTimeForDisplay = (datetime) => {
  if (!datetime) return '';
  const d = new Date(datetime);
  if (isNaN(d.getTime())) return '';
  const day = String(d.getDate()).padStart(2, '0');
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const year = d.getFullYear();
  let hours = d.getHours();
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const ampm = hours >= 12 ? 'PM' : 'AM';
  hours = hours % 12;
  hours = hours ? hours : 12;
  return `${day}/${month}/${year} ${hours}:${minutes} ${ampm}`;
};

// Based Module Field Generate empty row use during create form
export const createEmptyRow = (moduleFields) => {
  const emptyRow = {};

  moduleFields.forEach((field) => {
    const { field_type, name, related_field_name } = field;

    switch (field_type) {
      // API Dropdown Types - default: null
      case FIELD_TYPES.RELATED_FIELD:
      case FIELD_TYPES.RELATED_FIELD_PARAMS:
        emptyRow[name] = null;
        if (related_field_name) {
          emptyRow[getRelatedFieldDisplayKey(name, related_field_name)] = '';
        }
        break;

      // Multiselect Type - default: []
      case FIELD_TYPES.RELATED_FIELD_MULTISELECT:
        emptyRow[name] = [];
        if (related_field_name) {
          emptyRow[getRelatedFieldDisplayKey(name, related_field_name)] = '';
        }
        break;

      // Boolean Types - default: false
      case FIELD_TYPES.BOOLEAN:
      case FIELD_TYPES.CHECKBOX:
        emptyRow[name] = false;
        break;

      // JSON Types - default: {}
      case FIELD_TYPES.JSON:
      case FIELD_TYPES.OBJECTJSON:
        emptyRow[name] = {};
        break;

      // Text Types - default: ''
      case FIELD_TYPES.TEXT:
      case FIELD_TYPES.STRING:
      case FIELD_TYPES.TEXTAREA:
        emptyRow[name] = '';
        break;

      // Numeric Types - default: ''
      case FIELD_TYPES.NUMBER:
      case FIELD_TYPES.INTEGER:
        emptyRow[name] = '';
        break;
      // Float
      case FIELD_TYPES.FLOAT:
        emptyRow[name] = 0.0;
        break;

      // Date Types - default: ''
      case FIELD_TYPES.DATE:
      case FIELD_TYPES.DATETIME:
        emptyRow[name] = '';
        break;

      // Select Types - default: ''
      case FIELD_TYPES.SELECT:
      case FIELD_TYPES.CHOICES:
        emptyRow[name] = '';
        break;

      // File Types - default: ''
      case FIELD_TYPES.IMAGE_FILE:
        emptyRow[name] = '';
        break;

      // Default fallback
      default:
        emptyRow[name] = '';
        break;
    }
  });

  return emptyRow;
};

//  Checking row have any data or not only use in o2m and m2m
export const rowHasAnyData = (rowData, moduleFields) => {
  if (!rowData) return false;

  return moduleFields.some((field) => {
    const value = rowData[field.name];
    if (Array.isArray(value)) {
      return value.length > 0;
    }
    return value !== undefined && value !== null && value !== '';
  });
};



// Validate required fields in a row Only use in O2O and M2M
export const validateRowRequiredFields = (rowData, moduleFields, conditionalMandatory = false) => {
  if (!rowData) return { isValid: false, missingFields: [] };

  const hasData = rowHasAnyData(rowData, moduleFields);
  const missingFields = [];

  moduleFields.forEach((field) => {
    const isFieldMandatory = field.required || field.is_mandatory || field.mandatory ||
      (conditionalMandatory && hasData);

    if (isFieldMandatory) {
      const value = rowData[field.name];

      if (isFieldValueEmpty(value, field.field_type)) {
        missingFields.push(field.label || field.display_name || field.name);
      }
    }
  });

  return { isValid: missingFields.length === 0, missingFields };
};

// ----------------------------------------------- This Helper Use When User Open Form In Edit Mode-----------------------------

// Transform API response data for UI form (Edit Mode)
export const transformApiDataForUI = (apiData, moduleFields) => {
  if (!apiData || !moduleFields) return {};

  const formData = {};

  moduleFields.forEach((field) => {
    const { field_type, name, related_field_name } = field;
    const value = apiData[name];

    switch (field_type) {
      // API Dropdown - extract ID and set display value
      case FIELD_TYPES.RELATED_FIELD:
      case FIELD_TYPES.RELATED_FIELD_PARAMS:
        if (value && typeof value === 'object') {
          formData[name] = value.id ?? value.pk ?? null;
          if (related_field_name) {
            formData[getRelatedFieldDisplayKey(name, related_field_name)] =
              value[related_field_name] ?? '';
          }
        } else {
          formData[name] = value ?? null;
          if (related_field_name) {
            formData[getRelatedFieldDisplayKey(name, related_field_name)] = '';
          }
        }
        break;

      // Multiselect - extract IDs from array of objects
      case FIELD_TYPES.RELATED_FIELD_MULTISELECT:
        if (Array.isArray(value)) {
          formData[name] = value.map(item =>
            typeof item === 'object' ? (item.id ?? item.pk) : item
          );
          formData[`${name}_details`] = value;
        } else {
          formData[name] = [];
          formData[`${name}_details`] = [];
        }
        break;

      // Boolean
      case FIELD_TYPES.BOOLEAN:
      case FIELD_TYPES.CHECKBOX:
        formData[name] = Boolean(value);
        break;

      // Date - format for display
      case FIELD_TYPES.DATE:
        formData[name] = formatDateForDisplay(value);
        break;

      // Datetime - format for display
      case FIELD_TYPES.DATETIME:
        formData[name] = formatDateTimeForDisplay(value);
        break;

      // JSON - ensure object
      case FIELD_TYPES.JSON:
      case FIELD_TYPES.OBJECTJSON:
        if (typeof value === 'string') {
          try {
            formData[name] = JSON.parse(value);
          } catch {
            formData[name] = {};
          }
        } else {
          formData[name] = value ?? {};
        }
        break;

      // Numeric
      case FIELD_TYPES.NUMBER:
      case FIELD_TYPES.INTEGER:
      case FIELD_TYPES.FLOAT:
        formData[name] = value ?? '';
        break;

      // Text/String/Select/Others
      default:
        formData[name] = value ?? '';
        break;
    }
  });

  return formData;
};

