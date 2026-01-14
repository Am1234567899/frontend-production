import { useMemo } from 'react';
import DynamicTabs from '../../../../components/common/DynamicTabs';

/**
 * CategoryTabs - Extracts unique tab names from field categories and renders tabs
 *
 * Category format: "TabName" or "TabName_SectionName"
 * - "Professional Information" → Tab: Professional Information
 * - "Professional Information_Basic" → Tab: Professional Information
 *
 * @param {Array} moduleFields - Array of field configurations with 'category' property
 * @param {string} activeTab - Currently active tab (controlled)
 * @param {function} onTabChange - Callback when tab changes
 * @param {string} className - Optional custom class for container
 */
const CategoryTabs = ({
  moduleFields = [],
  activeTab = '',
  onTabChange = () => {},
  className = '',
}) => {
  // Extract unique tab names (part before underscore or full category)
  const tabs = useMemo(() => {
    const tabSet = new Set();

    moduleFields.forEach(field => {
      const category = field.category?.trim() || 'Other';
      const tabName = category.includes('_')
        ? category.split('_')[0].trim()
        : category;
      tabSet.add(tabName);
    });

    // Convert to array and move 'Other' to end
    const tabArray = [...tabSet].sort((a, b) => {
      if (a === 'Other') return 1;
      if (b === 'Other') return -1;
      return 0; // Preserve original order for other tabs
    });

    return tabArray;
  }, [moduleFields]);

  // Don't render if no tabs or only one tab
  if (tabs.length <= 1) {
    return null;
  }

  return (
    <div className={`border-b border-border_color dark:border-border_color_dark ${className}`}>
      <DynamicTabs
        tabKeys={tabs}
        activeTab={activeTab}
        onSelect={onTabChange}
      />
    </div>
  );
};

export default CategoryTabs;
