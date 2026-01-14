import { forwardRef } from 'react';
import { Field } from 'formik';
import SingleSelectDropDownApi from '../../dropdown/components/SingleSelectDropDownApi';
import MultiSelectDropDownApi from '../../dropdown/components/MultiSelectDropDownApi';
import ToggleSwitch from '../../../components/common/ToggleSwitch';
import InputType1 from '../../../components/common/Input/InputType1';
import SelectType1 from '../../../components/common/Input/SelectType1';
import TextAreaType1 from '../../../components/common/Input/TextAreaType1';
import MuiCheckbox from '../../../components/common/Input/MuiCheckbox';
import DatePicker from '../../../components/common/Date/DatePicker';
import DateTimePicker from '../../../components/common/Date/DateTimePicker';
import ImageUpload from '../../../components/common/Input/ImageUpload';
import NumberInput from '../../../components/common/Input/NumberInput';
import JsonInput from '../../../components/common/Input/JsonInput';
import { FIELD_TYPES } from '../utils/constants';
import { getRelatedFieldDisplayKey } from '../utils/fieldHelpers';

/**
 * RenderInputField - Universal field renderer component
 *
 * Renders the appropriate input component based on field type
 */
const RenderInputField = forwardRef(({
  moduleField,
  name,
  index,
  values = {},
  setFieldValue,
  isReadOnly = false,
  onCustomChangeCallback = () => { },
  showAllErrorsOnSubmit = false,
}, ref) => {
  const {
    fieldType,
    display_name,
    field_type,
    mandatory = false,
    read_only = false,
    related_field_name,
    url,
    options = [],
    maxLength,
  } = moduleField || {};

  const fieldName = name || moduleField?.name;
  const isFieldReadOnly = isReadOnly || read_only;

  // Support both fieldType (camelCase) and field_type (snake_case) from backend
  const actualFieldType = fieldType || field_type;

  // Helper to check if error should be shown
  const shouldShowError = (meta) => {
    return meta?.error && (showAllErrorsOnSubmit || meta?.touched);
  };

  // Render based on field type
  switch (actualFieldType) {
    // Text fields
    case FIELD_TYPES.TEXT:
    case FIELD_TYPES.STRING:
      return (
        <Field name={fieldName}>
          {({ field, meta }) => (
            <InputType1
              ref={index === 0 ? ref : null}
              name={field.name}
              type="text"
              value={field.value || ''}
              onChange={field.onChange}
              onBlur={field.onBlur}
              label={display_name}
              variant="floating"
              size="sm"
              required={mandatory}
              disabled={isFieldReadOnly}
              maxLength={maxLength}
              placeholder={`Enter ${display_name}`}
              error={shouldShowError(meta) ? meta.error : ''}
              autoComplete="off"
            />
          )}
        </Field>
      );

    // Number fields
    case FIELD_TYPES.NUMBER:
    case FIELD_TYPES.INTEGER:
    case FIELD_TYPES.FLOAT:
      return (
        <Field name={fieldName}>
          {({ field, meta }) => (
            <NumberInput
              ref={index === 0 ? ref : null}
              name={field.name}
              value={field.value ?? ''}
              onChange={field.onChange}
              onBlur={field.onBlur}
              label={display_name}
              variant="floating"
              size="sm"
              numberType={actualFieldType}
              required={mandatory}
              disabled={isFieldReadOnly}
              placeholder={`Enter ${display_name}`}
              error={shouldShowError(meta) ? meta.error : ''}
            />
          )}
        </Field>
      );

    // Date field
    case FIELD_TYPES.DATE:
      return (
        <Field name={fieldName}>
          {({ field, meta }) => (
            <DatePicker
              ref={index === 0 ? ref : null}
              name={field.name}
              value={field.value}
              onChange={(date) => setFieldValue(fieldName, date)}
              onBlur={field.onBlur}
              label={display_name}
              variant="floating"
              size="sm"
              required={mandatory}
              disabled={isFieldReadOnly}
              error={shouldShowError(meta) ? meta.error : ''}
            />
          )}
        </Field>
      );

    // Datetime field
    case FIELD_TYPES.DATETIME:
      return (
        <Field name={fieldName}>
          {({ field, meta }) => (
            <DateTimePicker
              ref={index === 0 ? ref : null}
              name={field.name}
              value={field.value}
              onChange={(date) => setFieldValue(fieldName, date)}
              onBlur={field.onBlur}
              label={display_name}
              variant="floating"
              size="sm"
              required={mandatory}
              disabled={isFieldReadOnly}
              error={shouldShowError(meta) ? meta.error : ''}
            />
          )}
        </Field>
      );

    // Static select/choices
    case FIELD_TYPES.SELECT:
    case FIELD_TYPES.CHOICES:
      return (
        <Field name={fieldName}>
          {({ field, meta }) => (
            <SelectType1
              ref={index === 0 ? ref : null}
              name={field.name}
              value={field.value || ''}
              onChange={field.onChange}
              onBlur={field.onBlur}
              label={display_name}
              variant="floating"
              size="sm"
              required={mandatory}
              disabled={isFieldReadOnly}
              placeholder={`Select ${display_name}`}
              options={options.map((opt) => ({
                value: opt.value,
                label: opt.label || opt.display,
              }))}
              error={shouldShowError(meta) ? meta.error : ''}
            />
          )}
        </Field>
      );

    // Boolean - Toggle Switch
    case FIELD_TYPES.BOOLEAN:
      return (
        <Field name={fieldName}>
          {({ field, meta }) => (
            <div className="w-full">
              <div className="flex items-center gap-3">
                <ToggleSwitch
                  ref={index === 0 ? ref : null}
                  checked={field.value || false}
                  disabled={isFieldReadOnly}
                  onChange={(newValue) => {
                    setFieldValue(fieldName, newValue);
                    onCustomChangeCallback(fieldName, newValue);
                  }}
                />
                <label className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
                  {display_name}
                  {mandatory && <span className="text-red-500 ml-1">*</span>}
                </label>
              </div>
              {shouldShowError(meta) && (
                <p className="mt-1 text-xs text-red-500">{meta.error}</p>
              )}
            </div>
          )}
        </Field>
      );

    case FIELD_TYPES.CHECKBOX:
      return (
        <Field name={fieldName}>
          {({ field, meta }) => (
            <div className="w-full">
              <div className="flex items-center gap-2">
                <MuiCheckbox
                  ref={index === 0 ? ref : null}
                  checked={field.value || false}
                  disabled={isFieldReadOnly}
                  onChange={(e) => setFieldValue(fieldName, e.target.checked)}
                />
                <label className="text-sm text-gray-700 dark:text-gray-300 cursor-pointer">
                  {display_name}
                  {mandatory && <span className="text-red-500 ml-1">*</span>}
                </label>
              </div>
              {shouldShowError(meta) && (
                <p className="mt-1 text-xs text-red-500">{meta.error}</p>
              )}
            </div>
          )}
        </Field>
      );

    // Textarea
    case FIELD_TYPES.TEXTAREA:
      return (
        <Field name={fieldName}>
          {({ field, meta }) => (
            <TextAreaType1
              ref={index === 0 ? ref : null}
              name={field.name}
              value={field.value || ''}
              onChange={field.onChange}
              onBlur={field.onBlur}
              label={display_name}
              variant="floating"
              size="sm"
              required={mandatory}
              disabled={isFieldReadOnly}
              rows={3}
              maxLength={maxLength}
              placeholder={`Enter ${display_name}`}
              error={shouldShowError(meta) ? meta.error : ''}
              autoComplete="off"
            />
          )}
        </Field>
      );

    // JSON field (string-based JSON)
    case FIELD_TYPES.JSON:
      return (
        <Field name={fieldName}>
          {({ field, meta }) => (
            <JsonInput
              ref={index === 0 ? ref : null}
              name={field.name}
              value={field.value}
              onChange={(newValue) => setFieldValue(fieldName, newValue)}
              onBlur={field.onBlur}
              label={display_name}
              variant="floating"
              size="sm"
              required={mandatory}
              disabled={isFieldReadOnly}
              error={shouldShowError(meta) ? meta.error : ''}
            />
          )}
        </Field>
      );

    // Object JSON field (key-value pairs without quotes)
    case FIELD_TYPES.OBJECTJSON:
      return (
        <Field name={fieldName}>
          {({ field, meta }) => (
            <JsonInput
              ref={index === 0 ? ref : null}
              name={field.name}
              value={field.value}
              onChange={(newValue) => setFieldValue(fieldName, newValue)}
              onBlur={field.onBlur}
              label={display_name}
              variant="floating"
              size="sm"
              required={mandatory}
              disabled={isFieldReadOnly}
              error={shouldShowError(meta) ? meta.error : ''}
            />
          )}
        </Field>
      );

    // Related field (Single select API dropdown)
    case FIELD_TYPES.RELATED_FIELD:
    case FIELD_TYPES.RELATED_FIELD_PARAMS:
      const displayKey = getRelatedFieldDisplayKey(fieldName, related_field_name);
      const displayValue = values[displayKey] || '';

      return (
        <Field name={fieldName}>
          {({ field, meta }) => (
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {display_name}
                {mandatory && <span className="text-red-500 ml-1">*</span>}
              </label>
              <SingleSelectDropDownApi
                value={field.value}
                onChange={(value, displayName, fullData) => {
                  setFieldValue(fieldName, value);
                  setFieldValue(displayKey, displayName);
                  onCustomChangeCallback(value, fieldName, fullData);
                }}
                name={fieldName}
                url={options?.[0]}
                relatedFieldName={related_field_name || 'name'}
                placeholder={`Select ${display_name}`}
                isError={shouldShowError(meta)}
                readOnly={isFieldReadOnly}
                isMandatoryField={mandatory}
                displayValue={displayValue}
              />
              {shouldShowError(meta) && (
                <p className="mt-1 text-xs text-red-500">{meta.error}</p>
              )}
            </div>
          )}
        </Field>
      );

    // Related field multiselect
    case FIELD_TYPES.RELATED_FIELD_MULTISELECT:
      const detailsKey = `${fieldName}_details`;
      const displayDetails = values[detailsKey] || [];

      return (
        <Field name={fieldName}>
          {({ field, meta }) => (
            <div className="w-full">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                {display_name}
                {mandatory && <span className="text-red-500 ml-1">*</span>}
              </label>
              <MultiSelectDropDownApi
                value={field.value || []}
                onChange={(values, details) => {
                  setFieldValue(fieldName, values);
                  setFieldValue(detailsKey, details);
                  onCustomChangeCallback(values, fieldName, details);
                }}
                name={fieldName}
                url={options?.[0]}
                relatedFieldName={related_field_name || 'name'}
                placeholder={`Select ${display_name}`}
                isError={shouldShowError(meta)}
                readOnly={isFieldReadOnly}
                isMandatoryField={mandatory}
                displayDetails={displayDetails}
              />
              {shouldShowError(meta) && (
                <p className="mt-1 text-xs text-red-500">{meta.error}</p>
              )}
            </div>
          )}
        </Field>
      );

    // Image/Photo upload
    case FIELD_TYPES.IMAGE_FILE:
      return (
        <Field name={fieldName}>
          {({ field, meta }) => (
            <ImageUpload
              ref={index === 0 ? ref : null}
              name={field.name}
              value={field.value}
              onChange={(file) => setFieldValue(fieldName, file)}
              onBlur={field.onBlur}
              label={display_name}
              variant="floating"
              size="sm"
              required={mandatory}
              disabled={isFieldReadOnly}
              error={shouldShowError(meta) ? meta.error : ''}
            />
          )}
        </Field>
      );

    // Default: render as text with InputType1
    default:
      return (
        <Field name={fieldName}>
          {({ field, meta }) => (
            <InputType1
              ref={index === 0 ? ref : null}
              name={field.name}
              type="text"
              value={field.value || ''}
              onChange={field.onChange}
              onBlur={field.onBlur}
              label={display_name}
              variant="floating"
              size="sm"
              required={mandatory}
              disabled={isFieldReadOnly}
              placeholder={`Enter ${display_name}`}
              error={shouldShowError(meta) ? meta.error : ''}
              autoComplete="off"
            />
          )}
        </Field>
      );
  }
});

RenderInputField.displayName = 'RenderInputField';

export default RenderInputField;
