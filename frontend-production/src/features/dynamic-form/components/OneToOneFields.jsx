import { forwardRef, useMemo } from 'react';
import { useFormikContext } from 'formik';
import RenderInputField from './RenderInputField';

/**
 * OneToOneFields - Renders fields in a responsive grid layout
 *
 * @param {Array} moduleFields - Array of field configurations
 * @param {object} currentModuleData - Module metadata (module_slug, field_config)
 * @param {boolean} isEditing - Whether form is in edit mode
 * @param {Array} readOnlyFields - Array of field names that should be read-only
 * @param {string} gridClass - Tailwind grid classes for responsive layout
 * @param {function} handleFieldVisibility - Function to determine if field should be hidden
 * @param {function} onCustomChangeCallback - Callback when field value changes
 * @param {number} labelWidth - Width of labels in pixels
 * @param {string} inputWidth - Default width of inputs
 * @param {object} fieldLayoutConfig - Custom layout config { fieldClasses: { fieldName: 'col-span-2' } }
 */
const OneToOneFields = forwardRef(({
  moduleFields = [],
  currentModuleData = {},
  isEditing = false,
  readOnlyFields = [],
  gridClass = 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  handleFieldVisibility = () => false,
  onCustomChangeCallback = () => { },
  labelWidth = 120,
  inputWidth = '200px',
  showAllErrorsOnSubmit = false,
  fieldLayoutConfig = {},
  childClassName = '',
}, ref) => {
  const { values, setFieldValue } = useFormikContext();

  // Calculate visible fields based on visibility function, sorted by form_order_index
  const visibleFields = useMemo(() => {
    return moduleFields
      .filter((moduleField) => {
        const isHidden = handleFieldVisibility(
          moduleField.fieldName || moduleField.name,
          values,
          {
            moduleSlug: currentModuleData?.module_slug,
            isEditing,
          }
        );
        return !isHidden;
      })
      .sort((a, b) => {
        const orderA = a.form_order_index ?? Infinity;
        const orderB = b.form_order_index ?? Infinity;
        return orderA - orderB;
      });
  }, [moduleFields, values, handleFieldVisibility, currentModuleData?.module_slug, isEditing]);

  // Extract fieldClasses from config
  const { fieldClasses = {} } = fieldLayoutConfig;

  // Render fields
  const content = visibleFields.map((moduleField, index) => {
    const fieldName = moduleField.name || moduleField.fieldName;
    const isReadOnly = readOnlyFields.includes(fieldName) || moduleField?.read_only || false;
    const customClass = fieldClasses[fieldName] || '';

    return (
      <div key={fieldName || index} className={`${customClass} ${childClassName}`.trim()}>
        <RenderInputField
          moduleField={moduleField}
          name={fieldName}
          index={index}
          values={values}
          setFieldValue={setFieldValue}
          isOneToOneFields={true}
          isReadOnly={isReadOnly}
          isEditing={isEditing}
          onCustomChangeCallback={onCustomChangeCallback}
          inputWidth={moduleField.minWidth ? `${moduleField.minWidth}px` : inputWidth}
          labelWidth={labelWidth}
          showAllErrorsOnSubmit={showAllErrorsOnSubmit}
          ref={index === 0 ? ref : null}
        />
      </div>
    );
  });

  return (
    <div className={`grid ${gridClass} gap-6`}>
      {content}
    </div>
  );
});

OneToOneFields.displayName = 'OneToOneFields';

export default OneToOneFields;
