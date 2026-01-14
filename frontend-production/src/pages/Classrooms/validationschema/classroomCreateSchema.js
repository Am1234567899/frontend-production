import { validateField } from '../../../features/dynamic-form/utils/validateField';

const conditionalMandatoryRules = {
  // Check conditional mandatory rules write here
};

export const generateClassroomSchema = (moduleField) => {
  const validate = (
    values,
    apiResponseErrors = {},
    apiResponseValues = {},
    context = {}
  ) => {
    const errors = {};

    // Get OneToOne fields from module config
    const oneToOneFields = moduleField?.onetoone || moduleField?.oneToOne || [];

    // Validate each field
    oneToOneFields.forEach((field) => {
      const fieldKey = field.name || field.fieldName;
      if (!fieldKey) return;

      // Check conditional mandatory rules
      const conditionalRule = conditionalMandatoryRules[fieldKey];
      const isMandatory = conditionalRule
        ? conditionalRule(values) || field.mandatory
        : field.mandatory;

      // Validate field
      const fieldErrors = validateField({
        field: { ...field, mandatory: isMandatory },
        value: values[fieldKey],
        apiResponseErrors,
        apiResponseValues,
        formValues: values,
        context,
      });

      // Add error if validation failed
      if (fieldErrors) {
        errors[fieldKey] = fieldErrors[0]; // Formik expects string, not array
      }
    });

    // Validate OneToMany fields if present
    const oneToManyFields = moduleField?.onetomany || moduleField?.oneToMany || [];

    oneToManyFields.forEach((jsonField) => {
      const groupKey = jsonField.name || jsonField.fieldName;
      const groupedValues = values[groupKey];
      const childFields = jsonField.children || jsonField.fields || [];

      if (!Array.isArray(groupedValues)) return;

      const rowErrors = [];

      groupedValues.forEach((row, index) => {
        // Check if row is completely empty - skip validation
        const isRowEmpty = Object.entries(row || {})
          .filter(([key]) => !key.includes('_details') && !key.includes('__'))
          .every(
            ([, value]) =>
              value === null ||
              value === '' ||
              value === undefined ||
              value === false
          );

        if (isRowEmpty) {
          rowErrors[index] = null;
          return;
        }

        const currentRowErrors = {};

        childFields.forEach((field) => {
          const fieldKey = field.name || field.fieldName;
          if (!fieldKey) return;

          const fieldError = validateField({
            field,
            value: row?.[fieldKey],
            apiResponseErrors: apiResponseErrors?.[groupKey]?.[index] || {},
            apiResponseValues: apiResponseValues?.[groupKey]?.[index] || {},
            formValues: row,
            context,
          });

          if (fieldError) {
            currentRowErrors[fieldKey] = fieldError[0];
          }
        });

        rowErrors[index] =
          Object.keys(currentRowErrors).length > 0 ? currentRowErrors : null;
      });

      // Only add to errors if there are actual row errors
      const hasErrors = rowErrors.some((e) => e !== null);
      if (hasErrors) {
        errors[groupKey] = rowErrors;
      }
    });

    return errors;
  };

  return validate;
};
