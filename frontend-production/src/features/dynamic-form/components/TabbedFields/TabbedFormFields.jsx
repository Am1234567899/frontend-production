import { useState, useMemo, useEffect, forwardRef, useRef, useCallback } from 'react';
import { useFormikContext } from 'formik';
import CategoryTabs from './CategoryTabs';
import OneToOneFields from '../OneToOneFields';
import OneToManyFields from '../OneToManyFields';
import PrimaryButton from '../../../../components/common/Button/PrimaryButton';

// Default functions outside component to prevent new references each render
const DEFAULT_VISIBILITY = () => false;
const DEFAULT_CALLBACK = () => { };

// Helper to extract tab name from category (DRY + safer)
const extractTabName = (category) => {
  const trimmed = (category || '').trim();
  if (!trimmed) return 'Other';
  const parts = trimmed.split('_');
  return parts[0].trim() || 'Other';
};

/**
 * @param {Array} oneToOneFields - O2O field configurations with 'category' property
 * @param {Array} oneToManyFields - O2M field configurations with 'category' property (optional)
 * @param {string} oneToManyFieldName - Formik array field name for O2M data
 * @param {object} currentModuleData - Module metadata
 * @param {boolean} isEditing - Whether form is in edit mode
 * @param {Array} readOnlyFields - Array of field names that should be read-only
 * @param {string} gridClass - Tailwind grid classes for O2O layout
 * @param {function} handleFieldVisibility - Function to determine if field should be hidden
 * @param {function} onCustomChangeCallback - Callback when field value changes
 * @param {number} labelWidth - Width of labels in pixels
 * @param {string} inputWidth - Default width of inputs
 * @param {string} defaultTab - Optional default tab to select
 * @param {string} tabsClassName - Optional custom class for tabs container
 * @param {boolean} showAllErrorsOnSubmit - Show all errors on form submit
 * @param {object} fieldLayoutConfig - Custom layout config
 * @param {boolean} showNavButtons - Show navigation buttons
 * @param {function} onCancel - Cancel button callback
 * @param {string} submitLabel - Submit button label
 * @param {string} cancelLabel - Cancel button label
 * @param {string} nextLabel - Next button label
 * @param {string} previousLabel - Previous button label
 */
const TabbedFormFields = forwardRef(({
  oneToOneFields,
  oneToManyFields,
  oneToManyFieldName = 'onetomany_data',
  currentModuleData = {},
  isEditing = false,
  readOnlyFields = [],
  gridClass = 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3',
  handleFieldVisibility = DEFAULT_VISIBILITY,
  onCustomChangeCallback = DEFAULT_CALLBACK,
  labelWidth = 120,
  inputWidth = '200px',
  defaultTab = '',
  tabsClassName = '',
  showAllErrorsOnSubmit = false,
  fieldLayoutConfig = {},
  showNavButtons = false,
  onCancel = DEFAULT_CALLBACK,
  submitLabel = 'Submit',
  cancelLabel = 'Cancel',
  nextLabel = 'Next',
  previousLabel = 'Previous',
}, ref) => {
  const { errors, submitCount } = useFormikContext();

  // Track previous submitCount for error navigation
  const prevSubmitCountRef = useRef(0);

  // Null-safe array handling
  const o2oFields = oneToOneFields || [];
  const o2mFields = oneToManyFields || [];

  // Memoize merged fields for CategoryTabs
  const allFields = useMemo(
    () => [...o2oFields, ...o2mFields],
    [o2oFields, o2mFields]
  );

  // Extract unique tab names from BOTH O2O and O2M fields
  const tabs = useMemo(() => {
    const tabSet = new Set();

    // Extract from O2O fields
    o2oFields.forEach(field => {
      const tabName = extractTabName(field.category);
      tabSet.add(tabName);
    });

    // Extract from O2M fields
    o2mFields.forEach(field => {
      const tabName = extractTabName(field.category);
      if (tabName) tabSet.add(tabName);
    });

    // Convert to array and move 'Other' to end
    return [...tabSet].sort((a, b) => {
      if (a === 'Other') return 1;
      if (b === 'Other') return -1;
      return 0;
    });
  }, [o2oFields, o2mFields]);

  // Map field names to their tabs for error navigation
  const fieldToTabMap = useMemo(() => {
    const map = {};
    o2oFields.forEach(field => {
      const fieldName = field.name || field.fieldName;
      if (!fieldName) return; // Skip fields without name
      map[fieldName] = extractTabName(field.category);
    });
    return map;
  }, [o2oFields]);

  // Group O2O fields by tab and section
  const o2oFieldsByTab = useMemo(() => {
    const grouped = {};
    tabs.forEach(tab => {
      grouped[tab] = { noSection: [], sections: {} };
    });

    o2oFields.forEach(field => {
      const category = (field.category || '').trim() || 'Other';
      let tabName, sectionName;

      if (category.includes('_')) {
        const parts = category.split('_');
        tabName = parts[0].trim() || 'Other';
        sectionName = parts.slice(1).join('_').trim();
      } else {
        tabName = category;
        sectionName = null;
      }

      if (!grouped[tabName]) {
        grouped[tabName] = { noSection: [], sections: {} };
      }

      if (sectionName) {
        if (!grouped[tabName].sections[sectionName]) {
          grouped[tabName].sections[sectionName] = [];
        }
        grouped[tabName].sections[sectionName].push(field);
      } else {
        grouped[tabName].noSection.push(field);
      }
    });

    return grouped;
  }, [o2oFields, tabs]);

  // Group O2M fields by tab
  const o2mFieldsByTab = useMemo(() => {
    const grouped = {};
    tabs.forEach(tab => {
      grouped[tab] = [];
    });

    o2mFields.forEach(field => {
      const tabName = extractTabName(field.category);

      if (!grouped[tabName]) {
        grouped[tabName] = [];
      }
      grouped[tabName].push(field);
    });

    return grouped;
  }, [o2mFields, tabs]);

  // Active tab state
  const [activeTab, setActiveTab] = useState('');

  // Set initial active tab (functional update avoids activeTab dependency)
  useEffect(() => {
    if (tabs.length > 0) {
      setActiveTab(prev => prev || defaultTab || tabs[0]);
    }
  }, [tabs, defaultTab]);

  // Update active tab if defaultTab prop changes
  useEffect(() => {
    if (defaultTab && tabs.includes(defaultTab)) {
      setActiveTab(defaultTab);
    }
  }, [defaultTab, tabs]);

  // Auto-navigate to first error tab on form submit
  useEffect(() => {
    if (submitCount > prevSubmitCountRef.current && errors && Object.keys(errors).length > 0) {
      const firstErrorTab = tabs.find(tab => {
        return Object.keys(errors).some(errorField => fieldToTabMap[errorField] === tab);
      });

      if (firstErrorTab) {
        setActiveTab(prev => (prev !== firstErrorTab ? firstErrorTab : prev));
      }
    }
    prevSubmitCountRef.current = submitCount;
  }, [submitCount, errors, fieldToTabMap, tabs]);

  // Memoized handlers to prevent unnecessary re-renders
  const handleTabChange = useCallback((tab) => {
    setActiveTab(tab);
  }, []);

  const handlePrevious = useCallback(() => {
    setActiveTab(prev => {
      const idx = tabs.indexOf(prev);
      return idx > 0 ? tabs[idx - 1] : prev;
    });
  }, [tabs]);

  const handleNext = useCallback(() => {
    setActiveTab(prev => {
      const idx = tabs.indexOf(prev);
      return idx < tabs.length - 1 ? tabs[idx + 1] : prev;
    });
  }, [tabs]);

  // Navigation helpers
  const currentTabIndex = tabs.indexOf(activeTab);
  const isFirstTab = currentTabIndex === 0;
  const isLastTab = currentTabIndex === tabs.length - 1;

  // Get O2O fields for active tab
  const activeO2OData = o2oFieldsByTab[activeTab] || { noSection: [], sections: {} };
  const hasO2OFields = activeO2OData.noSection.length > 0 || Object.keys(activeO2OData.sections).length > 0;

  // Get O2M fields for active tab
  const activeO2MFields = o2mFieldsByTab[activeTab] || [];
  const hasO2MFields = activeO2MFields.length > 0;

  // Memoize common props for OneToOneFields
  const o2oCommonProps = useMemo(() => ({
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
  }), [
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
  ]);

  // Don't render if no fields or no tabs
  if (o2oFields.length === 0 && o2mFields.length === 0) {
    return null;
  }

  if (tabs.length === 0) {
    return null;
  }

  return (
    <div className="tabbed-form-fields">
      {/* Tabs */}
      <CategoryTabs
        moduleFields={allFields}
        activeTab={activeTab}
        onTabChange={handleTabChange}
        className={`mb-4 ${tabsClassName}`}
      />

      {/* O2O Fields */}
      {hasO2OFields && (() => {
        // Check if sidebar layout should be used for current tab
        const useSidebarLayout = fieldLayoutConfig.sidebarField &&
          fieldLayoutConfig.sidebarTabs?.includes(activeTab);

        // Split fields for sidebar layout
        const sidebarFieldData = useSidebarLayout
          ? activeO2OData.noSection.find(f => f.name === fieldLayoutConfig.sidebarField)
          : null;
        const mainFields = useSidebarLayout
          ? activeO2OData.noSection.filter(f => f.name !== fieldLayoutConfig.sidebarField)
          : activeO2OData.noSection;

        return (
          <div className="space-y-6">
            {/* Fields without section */}
            {activeO2OData.noSection.length > 0 && (
              <div className="ghost-card">
                {useSidebarLayout && sidebarFieldData ? (
                  <div className="flex gap-6">
                    {/* Sidebar - Image */}
                    <div className="flex-shrink-0" style={{ width: fieldLayoutConfig.sidebarWidth || '200px' }}>
                      <OneToOneFields
                        moduleFields={[sidebarFieldData]}
                        {...o2oCommonProps}
                        gridClass="grid-cols-1"
                      />
                    </div>
                    {/* Main fields grid */}
                    <div className="flex-1">
                      <OneToOneFields
                        moduleFields={mainFields}
                        {...o2oCommonProps}
                        ref={ref}
                      />
                    </div>
                  </div>
                ) : (
                  <OneToOneFields
                    moduleFields={activeO2OData.noSection}
                    {...o2oCommonProps}
                    ref={ref}
                  />
                )}
              </div>
            )}

            {/* Sections with headers - filter empty sections */}
            {Object.entries(activeO2OData.sections)
              .filter(([, fields]) => fields.length > 0)
              .map(([sectionName, fields]) => (
                <div key={sectionName} className="ghost-card">
                  <h3 className="text-base font-semibold mb-4 text-gray-900 dark:text-gray-100">
                    {sectionName}
                  </h3>
                  <OneToOneFields
                    moduleFields={fields}
                    {...o2oCommonProps}
                  />
                </div>
              ))}
          </div>
        );
      })()}

      {/* O2M Fields */}
      {hasO2MFields && (
        <div className="mt-6">
          <div className="ghost-card">
            <h3 className="text-base font-semibold mb-4 text-gray-900 dark:text-gray-100">
              Additional Details
            </h3>
            <OneToManyFields
              moduleFields={activeO2MFields}
              fieldName={oneToManyFieldName}
              currentModuleData={currentModuleData}
              isEditing={isEditing}
              onCustomChangeCallback={onCustomChangeCallback}
              showAllErrorsOnSubmit={showAllErrorsOnSubmit}
            />
          </div>
        </div>
      )}

      {/* Navigation Buttons */}
      {showNavButtons && (
        <div className="flex justify-end items-center mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          <div className="flex gap-3">
            <PrimaryButton type="button" variant="outline" onClick={onCancel}>
              {cancelLabel}
            </PrimaryButton>

            {!isFirstTab && (
              <PrimaryButton type="button" variant="outline_2" onClick={handlePrevious}>
                {previousLabel}
              </PrimaryButton>
            )}

            {isLastTab ? (
              <PrimaryButton type="submit" variant="primary">
                {isEditing ? 'Update' : submitLabel}
              </PrimaryButton>
            ) : (
              <PrimaryButton type="button" variant="primary" onClick={handleNext}>
                {nextLabel}
              </PrimaryButton>
            )}
          </div>
        </div>
      )}
    </div>
  );
});

TabbedFormFields.displayName = 'TabbedFormFields';

export default TabbedFormFields;
