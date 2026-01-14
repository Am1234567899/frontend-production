import { useMemo } from 'react';
import FilterModal from './FilterModal';
import FilterCriteriaBuilder from './components/FilterCriteriaBuilder';
import { useModuleAPI } from '../../hooks/useModuleAPI';

/**
 * FilterData - Filter modal with criteria builder
 * Uses useModuleAPI hook to get currentModuleDataForForm.onetoone fields
 */
const FilterData = ({
  isOpen,
  onClose,
  onApplyFilter,
  onResetFilter,
}) => {
  // Get module data from useModuleAPI hook
  const { currentModuleDataForForm } = useModuleAPI();

  // Extract filterable columns from currentModuleDataForForm.onetoone
  const columns = useMemo(() => {
    const fields = currentModuleDataForForm?.onetoone || [];
    if (!fields.length) return [];

    return fields
      .filter(field => {
        // Filter out fields that shouldn't be filterable
        const fieldType = field.fieldType || field.field_type || '';
        const excludedTypes = ['image_file', 'json', 'objectJson', 'textarea'];
        return !excludedTypes.includes(fieldType.toLowerCase());
      })
      .map(field => ({
        value: field.name || field.fieldName,
        label: field.display_name || field.name || field.fieldName,
        type: field.fieldType || field.field_type || 'text',
        choices: field.options || field.choices || [],
        // Expressions from backend
        look_up_expressions: field.look_up_expressions || [],
        // Additional field metadata
        related_field_name: field.related_field_name,
        url: field.url,
      }));
  }, [currentModuleDataForForm]);

  // Handle apply filter
  const handleApplyFilter = (payload) => {
    console.log('=== FilterData: Apply Filter ===');
    console.log('Columns available:', columns);
    console.log('Filter Payload:', JSON.stringify(payload, null, 2));
    console.log('================================');

    if (onApplyFilter) {
      onApplyFilter(payload);
    }
    onClose();
  };

  // Handle reset filter
  const handleResetFilter = () => {
    console.log('=== FilterData: Reset Filter ===');

    if (onResetFilter) {
      onResetFilter();
    }
  };

  return (
    <FilterModal isOpen={isOpen} onClose={onClose} title="Filter">
      <FilterCriteriaBuilder
        columns={columns}
        onApply={handleApplyFilter}
        onReset={handleResetFilter}
      />
    </FilterModal>
  );
};

export default FilterData;
