import { useMemo, forwardRef } from 'react';
import OneToOneFields from '../OneToOneFields';

/**
 * CategoryFields - Renders fields grouped by sections within the active tab
 *
 * Category format: "TabName" or "TabName_SectionName"
 * - Fields with "TabName" only → Rendered without section header
 * - Fields with "TabName_SectionName" → Rendered in section card with header
 *
 * @param {Array} moduleFields - Array of field configurations with 'category' property
 * @param {string} activeTab - Currently active tab name
 * @param {object} currentModuleData - Module metadata
 * @param {boolean} isEditing - Whether form is in edit mode
 * @param {Array} readOnlyFields - Array of field names that should be read-only
 * @param {string} gridClass - Tailwind grid classes for responsive layout
 * @param {function} handleFieldVisibility - Function to determine if field should be hidden
 * @param {function} onCustomChangeCallback - Callback when field value changes
 * @param {number} labelWidth - Width of labels in pixels
 * @param {string} inputWidth - Default width of inputs
 * @param {boolean} showAllErrorsOnSubmit - Show all errors on form submit
 * @param {object} fieldLayoutConfig - Custom layout config { fieldClasses: { fieldName: 'col-span-2' } }
 */
const CategoryFields = forwardRef(({
  moduleFields = [],
  activeTab = '',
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
}, ref) => {
  // Group fields by section within active tab
  const { noSectionFields, sections } = useMemo(() => {
    const noSection = [];
    const sectionGroups = {};

    moduleFields.forEach(field => {
      const category = field.category?.trim() || 'Other';
      let tabName, sectionName;

      if (category.includes('_')) {
        const parts = category.split('_');
        tabName = parts[0].trim();
        sectionName = parts.slice(1).join('_').trim(); // Handle multiple underscores
      } else {
        tabName = category;
        sectionName = null;
      }

      // Skip fields not in active tab
      if (tabName !== activeTab) return;

      if (sectionName) {
        if (!sectionGroups[sectionName]) {
          sectionGroups[sectionName] = [];
        }
        sectionGroups[sectionName].push(field);
      } else {
        noSection.push(field);
      }
    });

    return { noSectionFields: noSection, sections: sectionGroups };
  }, [moduleFields, activeTab]);

  // Common props for OneToOneFields
  const commonProps = {
    currentModuleData,
    isEditing,
    readOnlyFields,
    gridClass,
    handleFieldVisibility,
    onCustomChangeCallback,
    labelWidth,
    inputWidth,
    showAllErrorsOnSubmit,
    fieldLayoutConfig,
  };

  // Don't render if no fields for active tab
  if (noSectionFields.length === 0 && Object.keys(sections).length === 0) {
    return null;
  }

  return (
    <div className="category-fields space-y-6">
      {/* Fields without section - no header, in a card */}
      {noSectionFields.length > 0 && (
        <div className="ghost-card">
          <OneToOneFields
            moduleFields={noSectionFields}
            {...commonProps}
            ref={ref}
          />
        </div>
      )}

      {/* Sections with headers */}
      {Object.entries(sections).map(([sectionName, fields]) => (
        <div
          key={sectionName}
          className="ghost-card"
        >
          <h3 className="text-base font-semibold mb-4 text-gray-900 dark:text-gray-100">
            {sectionName}
          </h3>
          <OneToOneFields
            moduleFields={fields}
            {...commonProps}
          />
        </div>
      ))}
    </div>
  );
});

CategoryFields.displayName = 'CategoryFields';

export default CategoryFields;
