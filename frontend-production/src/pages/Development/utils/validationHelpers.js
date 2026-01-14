
export const validateBasicDetails = (values) => {
  const errors = {};

  // Service validation
  if (!values.service || !values.service.trim()) {
    errors.service = 'Service is required';
  }

  // Module name validation
  if (!values.module_name || !values.module_name.trim()) {
    errors.module_name = 'Module name is required';
  } else if (values.module_name.length > 100) {
    errors.module_name = 'Module name must be less than 100 characters';
  }

  // Module code validation
  if (!values.module_code || !values.module_code.trim()) {
    errors.module_code = 'Module code is required';
  } else if (!/^[A-Z0-9_]+$/.test(values.module_code)) {
    errors.module_code = 'Module code must contain only uppercase letters, numbers, and underscores';
  } else if (values.module_code.length > 50) {
    errors.module_code = 'Module code must be less than 50 characters';
  }

  // Module slug validation
  if (!values.module_slug || !values.module_slug.trim()) {
    errors.module_slug = 'Module slug is required';
  } else if (!/^[a-z0-9-]+$/.test(values.module_slug)) {
    errors.module_slug = 'Module slug must contain only lowercase letters, numbers, and hyphens';
  } else if (values.module_slug.length > 100) {
    errors.module_slug = 'Module slug must be less than 100 characters';
  }

  // Primary model name validation
  if (!values.primary_model_name || !values.primary_model_name.trim()) {
    errors.primary_model_name = 'Primary model name is required';
  } else if (!/^[A-Za-z][A-Za-z0-9_]*$/.test(values.primary_model_name)) {
    errors.primary_model_name = 'Primary model name must be a valid Python identifier';
  }

  // Position index validation
  if (!values.position_index) {
    errors.position_index = 'Position index is required';
  } else {
    const posIndex = parseInt(values.position_index, 10);
    if (isNaN(posIndex) || posIndex < 1 || posIndex > 31) {
      errors.position_index = 'Position index must be a number between 1 and 31';
    }
  }

  // Module description validation (optional but with max length)
  if (values.module_desc && values.module_desc.length > 500) {
    errors.module_desc = 'Module description must be less than 500 characters';
  }

  return errors;
};

export const validateField = (fieldName, field) => {
  const fieldErrors = [];

  // Field name validation
  if (!fieldName || !fieldName.trim()) {
    fieldErrors.push('Field name is required');
  } else if (!/^[a-z][a-z0-9_]*$/.test(fieldName)) {
    fieldErrors.push('Field name must be a valid identifier (lowercase, underscores allowed)');
  } else if (fieldName.length > 100) {
    fieldErrors.push('Field name must be less than 100 characters');
  }

  // Display name validation
  if (!field.display_name || !field.display_name.trim()) {
    fieldErrors.push('Display name is required');
  } else if (field.display_name.length > 100) {
    fieldErrors.push('Display name must be less than 100 characters');
  }

  // Field type validation
  if (!field.field_type) {
    fieldErrors.push('Field type is required');
  }

  // Related field validation
  if (
    (field.field_type === 'related_field' ||
      field.field_type === 'related_field_params' ||
      field.field_type === 'related_field_multiselect') &&
    (!field.related_field_name || !field.related_field_name.trim())
  ) {
    fieldErrors.push('Related field name is required for related field types');
  }

  // Boolean field validation
  if (field.field_type === 'boolean') {
    if (!field.options || typeof field.options !== 'object') {
      fieldErrors.push('Boolean field must have options object');
    } else {
      if (!field.options.true || !field.options.true.trim()) {
        fieldErrors.push('True label is required for boolean field');
      }
      if (!field.options.false || !field.options.false.trim()) {
        fieldErrors.push('False label is required for boolean field');
      }
    }
  }

  // Choices field validation
  if (
    (field.field_type === 'choices' ||
      field.field_type === 'choicesRadio' ||
      field.field_type === 'multiselect_array') &&
    (!field.options || !Array.isArray(field.options) || field.options.length === 0)
  ) {
    fieldErrors.push('At least one choice is required for choices field');
  }

  // Order index validation
  if (field.order_index !== undefined && field.order_index !== null) {
    const orderIndex = parseInt(field.order_index, 10);
    if (isNaN(orderIndex) || orderIndex < 1) {
      fieldErrors.push('Order index must be a positive number');
    }
  }

  // Max length validation
  if (field.maxLength !== undefined && field.maxLength !== null && field.maxLength !== '') {
    const maxLength = parseInt(field.maxLength, 10);
    if (isNaN(maxLength) || maxLength < 1) {
      fieldErrors.push('Max length must be a positive number');
    }
  }

  // Min/Max width validation
  if (field.minWidth !== undefined && field.minWidth !== null && field.minWidth !== '') {
    const minWidth = parseInt(field.minWidth, 10);
    if (isNaN(minWidth) || minWidth < 0) {
      fieldErrors.push('Min width must be a non-negative number');
    }
  }

  if (field.maxWidth !== undefined && field.maxWidth !== null && field.maxWidth !== '') {
    const maxWidth = parseInt(field.maxWidth, 10);
    if (isNaN(maxWidth) || maxWidth < 0) {
      fieldErrors.push('Max width must be a non-negative number');
    }
  }

  return fieldErrors;
};

export const validateFieldConfig = (fieldConfig) => {
  const errors = {};

  ['One to One', 'One to Many', 'Many to Many'].forEach((relationType) => {
    const fields = fieldConfig[relationType] || {};
    const relationErrors = {};

    Object.entries(fields).forEach(([fieldName, field]) => {
      const fieldErrors = validateField(fieldName, field);
      if (fieldErrors.length > 0) {
        relationErrors[fieldName] = fieldErrors;
      }
    });

    if (Object.keys(relationErrors).length > 0) {
      errors[relationType] = relationErrors;
    }
  });

  return errors;
};

export const validateDevelopmentForm = (values) => {
  const errors = {};

  // Validate Basic Details
  const basicDetailsErrors = validateBasicDetails(values.basicDetails || {});
  if (Object.keys(basicDetailsErrors).length > 0) {
    errors.basicDetails = basicDetailsErrors;
  }

  // Validate Field Config
  const fieldConfigErrors = validateFieldConfig(values.fieldConfig || {});
  if (Object.keys(fieldConfigErrors).length > 0) {
    errors.fieldConfig = fieldConfigErrors;
  }

  return errors;
};

export const isFieldNameDuplicate = (fieldName, fieldConfig, currentRelationType) => {
  const relationTypes = ['One to One', 'One to Many', 'Many to Many'];

  for (const relationType of relationTypes) {
    if (relationType === currentRelationType) continue;
    const fields = fieldConfig[relationType] || {};
    if (fieldName in fields) {
      return true;
    }
  }

  return false;
};

export const cleanFieldForSubmission = (field) => {
  const cleanedField = { ...field };

  // Remove internal tracking fields
  delete cleanedField.id;
  delete cleanedField.isModified;
  delete cleanedField.options_cache;

  // Convert booleans to strings for API
  ['locked', 'display_def', 'read_only', 'mandatory', 'is_system_generated', 'unique', 'isHyperLink', 'left_pin', 'right_pin'].forEach(
    (boolKey) => {
      if (typeof cleanedField[boolKey] === 'boolean') {
        cleanedField[boolKey] = cleanedField[boolKey].toString();
      }
    }
  );

  return cleanedField;
};

export const prepareDataForSubmission = (values) => {
  const submissionData = {
    ...values.basicDetails,
    field_config: {},
  };

  // Clean field config
  ['One to One', 'One to Many', 'Many to Many'].forEach((relationType) => {
    const fields = values.fieldConfig[relationType] || {};
    const cleanedFields = {};

    Object.entries(fields).forEach(([fieldName, field]) => {
      cleanedFields[fieldName] = cleanFieldForSubmission(field);
    });

    submissionData.field_config[relationType] = cleanedFields;
  });

  return submissionData;
};
