import { useFormik } from 'formik';
import { useSelector } from 'react-redux';
import { selectUser } from '../../store/slices/authSlice';
import Input from './Input';
import Button from '../common/Button';
import Card from '../common/Card';
import { validateField } from '../../pages/Teachers/config/teachersFieldConfig';

const DynamicForm = ({
  config,
  initialData = {},
  onSubmit,
  mode = 'create',
  loading = false,
  submitLabel = 'Submit',
  cancelLabel = 'Cancel',
  onCancel,
}) => {
  const currentUser = useSelector(selectUser);

  // Get initial values from config
  const getInitialValues = () => {
    const initial = {};
    Object.keys(config).forEach((sectionKey) => {
      const section = config[sectionKey];
      if (section.fields) {
        section.fields.forEach((field) => {
          if (mode === 'update' && field.showOnUpdate === false) {
            return;
          }

          if (initialData[field.name] !== undefined) {
            initial[field.name] = initialData[field.name];
          } else if (field.type === 'checkbox') {
            initial[field.name] = field.defaultValue ?? false;
          } else if (field.type === 'multi-select') {
            initial[field.name] = [];
          } else {
            initial[field.name] = '';
          }
        });
      }
    });
    return initial;
  };

  // Custom validation function based on field config
  const validate = (values) => {
    const errors = {};

    Object.keys(config).forEach((sectionKey) => {
      const section = config[sectionKey];
      if (section.fields) {
        section.fields.forEach((field) => {
          // Skip fields that shouldn't be validated in update mode
          if (mode === 'update' && field.showOnUpdate === false) {
            return;
          }

          const error = validateField(field.name, values[field.name], field);
          if (error) {
            errors[field.name] = error;
          }
        });
      }
    });

    return errors;
  };

  // Initialize Formik
  const formik = useFormik({
    initialValues: getInitialValues(),
    validate, // Use custom validation function
    validateOnBlur: true,
    validateOnChange: false,
    onSubmit: (values) => {
      // Add created_by and updated_by from current user
      const submitData = {
        ...values,
        created_by: currentUser?.id || 1,
        updated_by: currentUser?.id || 1,
      };
      onSubmit(submitData);
    },
  });

  // Render field based on type
  const renderField = (field) => {
    // Skip password field on update if configured
    if (mode === 'update' && field.showOnUpdate === false) {
      return null;
    }

    const fieldError =
      formik.touched[field.name] && formik.errors[field.name]
        ? formik.errors[field.name]
        : null;

    const commonProps = {
      key: field.name,
      label: field.label,
      name: field.name,
      value: formik.values[field.name] || '',
      onChange: formik.handleChange,
      onBlur: formik.handleBlur,
      required: field.required,
      placeholder: field.placeholder,
      disabled: loading,
    };

    switch (field.type) {
      case 'text':
      case 'email':
      case 'tel':
      case 'password':
        return (
          <div key={field.name}>
            <Input {...commonProps} type={field.type} />
            {fieldError && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {fieldError}
              </p>
            )}
          </div>
        );

      case 'number':
        return (
          <div key={field.name}>
            <Input
              {...commonProps}
              type="number"
              step={field.validation?.step || 'any'}
              min={field.validation?.min}
              max={field.validation?.max}
            />
            {fieldError && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {fieldError}
              </p>
            )}
          </div>
        );

      case 'date':
        return (
          <div key={field.name}>
            <Input {...commonProps} type="date" />
            {fieldError && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {fieldError}
              </p>
            )}
          </div>
        );

      case 'select':
        return (
          <div key={field.name}>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {field.label}{' '}
              {field.required && <span className="text-red-500">*</span>}
            </label>
            <select
              name={field.name}
              value={formik.values[field.name] || ''}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              required={field.required}
              disabled={loading}
              className="w-full px-4 py-2 border border-gray-300 dark:border-dark-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-dark-100 text-gray-900 dark:text-gray-100"
            >
              <option value="">Select {field.label}</option>
              {field.options?.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
            {fieldError && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {fieldError}
              </p>
            )}
          </div>
        );

      case 'multi-select':
        return (
          <div key={field.name}>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {field.label}{' '}
              {field.required && <span className="text-red-500">*</span>}
            </label>
            <div className="space-y-2">
              {/* Input for adding new items */}
              <div className="flex gap-2">
                <input
                  type="text"
                  id={`${field.name}-input`}
                  placeholder={field.placeholder}
                  disabled={loading}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      const value = e.target.value.trim();
                      if (
                        value &&
                        !formik.values[field.name]?.includes(value)
                      ) {
                        formik.setFieldValue(field.name, [
                          ...(formik.values[field.name] || []),
                          value,
                        ]);
                        e.target.value = '';
                      }
                    }
                  }}
                  className="flex-1 px-4 py-2 border border-gray-300 dark:border-dark-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-dark-100 text-gray-900 dark:text-gray-100"
                />
              </div>

              {/* Suggested options */}
              {field.options && field.options.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {field.options.map((option) => {
                    const isSelected = formik.values[field.name]?.includes(
                      option.value
                    );
                    return (
                      <button
                        key={option.value}
                        type="button"
                        disabled={loading}
                        onClick={() => {
                          if (isSelected) {
                            formik.setFieldValue(
                              field.name,
                              formik.values[field.name].filter(
                                (v) => v !== option.value
                              )
                            );
                          } else {
                            formik.setFieldValue(field.name, [
                              ...(formik.values[field.name] || []),
                              option.value,
                            ]);
                          }
                        }}
                        className={`px-3 py-1 text-sm rounded-full transition-colors ${
                          isSelected
                            ? 'bg-primary-500 text-white'
                            : 'bg-gray-200 dark:bg-dark-200 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-dark-300'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Selected items display */}
              {formik.values[field.name]?.length > 0 && (
                <div className="flex flex-wrap gap-2 p-3 bg-gray-50 dark:bg-dark-200 rounded-lg">
                  {formik.values[field.name].map((item, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center gap-1 px-3 py-1 bg-primary-500 text-white text-sm rounded-full"
                    >
                      {item}
                      <button
                        type="button"
                        disabled={loading}
                        onClick={() => {
                          formik.setFieldValue(
                            field.name,
                            formik.values[field.name].filter(
                              (_, i) => i !== index
                            )
                          );
                        }}
                        className="hover:bg-primary-600 rounded-full p-0.5"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
            {fieldError && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {fieldError}
              </p>
            )}
          </div>
        );

      case 'checkbox':
        return (
          <div key={field.name} className="flex items-center">
            <input
              type="checkbox"
              id={field.name}
              name={field.name}
              checked={formik.values[field.name] || false}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              disabled={loading}
              className="h-4 w-4 text-primary-600 focus:ring-primary-500 border-gray-300 rounded"
            />
            <label
              htmlFor={field.name}
              className="ml-2 block text-sm text-gray-900 dark:text-gray-300"
            >
              {field.label}
            </label>
          </div>
        );

      case 'textarea':
        return (
          <div key={field.name}>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              {field.label}{' '}
              {field.required && <span className="text-red-500">*</span>}
            </label>
            <textarea
              name={field.name}
              value={formik.values[field.name] || ''}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder={field.placeholder}
              required={field.required}
              disabled={loading}
              rows={field.rows || 4}
              maxLength={field.validation?.maxLength}
              className="w-full px-4 py-2 border border-gray-300 dark:border-dark-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 bg-white dark:bg-dark-100 text-gray-900 dark:text-gray-100"
            />
            {fieldError && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                {fieldError}
              </p>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  // Render section
  const renderSection = (sectionKey, section) => {
    if (!section.fields || section.fields.length === 0) return null;

    return (
      <Card key={sectionKey} className="mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">
          {section.title}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {section.fields.map(renderField)}
        </div>
      </Card>
    );
  };

  return (
    <form onSubmit={formik.handleSubmit} className="space-y-6">
      {Object.keys(config).map((sectionKey) => {
        if (sectionKey === 'hiddenFields') return null;
        return renderSection(sectionKey, config[sectionKey]);
      })}

      {/* Form Actions */}
      <div className="flex justify-end gap-4">
        {onCancel && (
          <Button
            type="button"
            variant="secondary"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelLabel}
          </Button>
        )}
        <Button type="submit" disabled={loading}>
          {loading ? 'Submitting...' : submitLabel}
        </Button>
      </div>
    </form>
  );
};

export default DynamicForm;
