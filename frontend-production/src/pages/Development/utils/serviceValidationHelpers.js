
export const validateServiceForm = (values) => {
  const errors = {};

  // Service Name validation
  if (!values.service_name?.trim()) {
    errors.service_name = 'Service name is required';
  } else if (values.service_name.length < 2) {
    errors.service_name = 'Service name must be at least 2 characters';
  } else if (values.service_name.length > 100) {
    errors.service_name = 'Service name must not exceed 100 characters';
  }

  // Service Slug validation
  if (!values.service_slug?.trim()) {
    errors.service_slug = 'Service slug is required';
  } else if (!/^[a-z0-9_-]+$/.test(values.service_slug)) {
    errors.service_slug = 'Service slug can only contain lowercase letters, numbers, hyphens, and underscores';
  } else if (values.service_slug.length < 2) {
    errors.service_slug = 'Service slug must be at least 2 characters';
  } else if (values.service_slug.length > 50) {
    errors.service_slug = 'Service slug must not exceed 50 characters';
  }

  // Service Description validation (optional but with length limit)
  if (values.service_description && values.service_description.length > 500) {
    errors.service_description = 'Service description must not exceed 500 characters';
  }

  // Position Index validation
  if (values.position_index === '' || values.position_index === null || values.position_index === undefined) {
    errors.position_index = 'Position index is required';
  } else {
    const posIndex = Number(values.position_index);
    if (isNaN(posIndex)) {
      errors.position_index = 'Position index must be a number';
    } else if (!Number.isInteger(posIndex)) {
      errors.position_index = 'Position index must be an integer';
    } else if (posIndex < 0) {
      errors.position_index = 'Position index must be a non-negative number';
    } else if (posIndex > 2147483647) {
      errors.position_index = 'Position index exceeds maximum value';
    }
  }

  // Parent Service validation (optional but must be a valid ID if provided)
  if (values.parent_service !== null && values.parent_service !== undefined && values.parent_service !== '') {
    const parentId = Number(values.parent_service);
    if (isNaN(parentId) || !Number.isInteger(parentId) || parentId < 0) {
      errors.parent_service = 'Parent service must be a valid ID';
    }
  }

  return errors;
};

export const validateServiceField = (fieldName, value, allValues = {}) => {
  const errors = validateServiceForm({ ...allValues, [fieldName]: value });
  return errors[fieldName];
};
