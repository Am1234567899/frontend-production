import { useState, useCallback, useEffect } from 'react';
import FieldConfigRow from './FieldConfigRow';
import ModelParserModal from './ModelParserModal';
import DynamicTabs from '../../../components/common/DynamicTabs';
import { RELATIONSHIP_TYPES, createNewField, getLookupExpressionsForFieldType } from '../utils/constants';
import PrimaryButton from '../../../components/common/Button/PrimaryButton';
import { v4 as uuidv4 } from 'uuid';

const RenderFieldConfig = ({
  fieldConfig,
  setFieldConfig,
  errors = {},
}) => {
  const [activeTab, setActiveTab] = useState('One to One');
  const [showModelParser, setShowModelParser] = useState(false);

  // Ensure all fields have stable IDs for backward compatibility
  useEffect(() => {
    const currentFields = fieldConfig[activeTab] || {};
    const fieldsNeedingIds = Object.entries(currentFields).filter(([_, field]) => !field.id);

    if (fieldsNeedingIds.length > 0) {
      setFieldConfig((prev) => {
        const newConfig = { ...prev };
        const updatedTabFields = { ...newConfig[activeTab] };

        fieldsNeedingIds.forEach(([fieldName, field]) => {
          updatedTabFields[fieldName] = { ...field, id: uuidv4() };
        });

        newConfig[activeTab] = updatedTabFields;
        return newConfig;
      });
    }
  }, [activeTab, fieldConfig, setFieldConfig]);

  const handleAddField = () => {
    const currentFields = fieldConfig[activeTab] || {};
    const fieldCount = Object.keys(currentFields).length;
    const maxOrderIndex = Math.max(
      0,
      ...Object.values(currentFields).map((f) => f.form_order_index || 0)
    );

    const newFieldName = `new_field_${fieldCount + 1}`;
    const newField = createNewField(maxOrderIndex + 1);
    newField.id = uuidv4();

    setFieldConfig((prev) => ({
      ...prev,
      [activeTab]: {
        ...prev[activeTab],
        [newFieldName]: newField,
      },
    }));
  };

  const handleRemoveField = useCallback((fieldName) => {
    setFieldConfig((prev) => {
      const newConfig = { ...prev };
      const { [fieldName]: removed, ...rest } = newConfig[activeTab];
      newConfig[activeTab] = rest;
      return newConfig;
    });
  }, [activeTab, setFieldConfig]);

  const handleFieldNameChange = useCallback((oldFieldName, newFieldName) => {
    if (oldFieldName === newFieldName) return;

    setFieldConfig((prev) => {
      const newConfig = { ...prev };
      const field = newConfig[activeTab][oldFieldName];

      // Remove old field name and add with new name
      delete newConfig[activeTab][oldFieldName];
      newConfig[activeTab][newFieldName] = {
        ...field,
        isModified: true,
      };

      return newConfig;
    });
  }, [activeTab, setFieldConfig]);

  const handleFieldChange = useCallback((fieldName, key, value) => {
    setFieldConfig((prev) => {
      const newConfig = { ...prev };
      const field = { ...newConfig[activeTab][fieldName] };

      // Special handling for field_type change
      if (key === 'field_type') {
        // Cache current options if they exist
        if (field.field_type && field.options) {
          field.options_cache = {
            ...field.options_cache,
            [field.field_type]: field.options,
          };
        }

        // Update field type
        field.field_type = value;

        // Auto-assign lookup expressions
        field.look_up_expressions = getLookupExpressionsForFieldType(value);

        // Initialize or restore options
        if (field.options_cache[value]) {
          field.options = field.options_cache[value];
        } else if (value === 'boolean') {
          field.options = { true: '', false: '' };
        } else if (
          value === 'choices' ||
          value === 'choicesRadio' ||
          value === 'multiselect_array'
        ) {
          field.options = [];
        } else {
          field.options = [];
        }
      } else {
        // Regular field update
        field[key] = value;
      }

      field.isModified = true;
      newConfig[activeTab][fieldName] = field;

      return newConfig;
    });
  }, [activeTab, setFieldConfig]);

  const handleApplyParsedFields = (groupedFields) => {
    setFieldConfig((prev) => {
      const newConfig = { ...prev };

      Object.entries(groupedFields).forEach(([relationType, fields]) => {
        if (fields.length === 0) {
          return;
        }

        const currentFields = newConfig[relationType] || {};
        const fieldNames = Object.keys(currentFields);

        // Check if only the default test field exists - if so, remove it
        const isOnlyDefaultTestField =
          fieldNames.length === 1 &&
          fieldNames[0] === 'test_field_1' &&
          (currentFields['test_field_1']?.id?.startsWith('default-') ||
            currentFields['test_field_1']?.display_name === 'Test Field');

        if (isOnlyDefaultTestField) {
          // Remove default test field and start fresh
          newConfig[relationType] = {};
        }

        // Get starting order index
        let startOrderIndex = 1;
        const existingFields = Object.values(newConfig[relationType] || {});
        if (existingFields.length > 0) {
          const maxOrderIndex = Math.max(...existingFields.map((f) => f.form_order_index || 0));
          startOrderIndex = maxOrderIndex + 1;
        }

        // Add each parsed field
        fields.forEach((field, index) => {
          const fieldName = field.field_name;
          newConfig[relationType][fieldName] = {
            id: uuidv4(),
            display_name: field.display_name,
            field_type: field.field_type,
            locked: field.locked || false,
            display_def: field.display_default !== undefined ? field.display_default : true,
            read_only: field.read_only || false,
            mandatory: field.mandatory || false,
            is_system_generated: false,
            unique: field.unique || false,
            isHyperLink: false,
            left_pin: false,
            right_pin: false,
            options: field.field_type === 'boolean' ? (field.options || { true: '', false: '' }) : (field.choices || []),
            options_cache: {},
            related_field_name: field.related_model || '',
            form_order_index: startOrderIndex + index,
            list_view_order_index: startOrderIndex + index,
            look_up_expressions: getLookupExpressionsForFieldType(field.field_type),
            minWidth: '',
            maxWidth: '',
            maxLength: field.maxLength || '',
            category: '',
            pararent_key: '',
            additional_label: '',
            description: '',
            isModified: true,
          };
        });
      });

      return newConfig;
    });
  };

  const currentFields = fieldConfig[activeTab] || {};
  const currentErrors = errors[activeTab] || {};

  return (
    <div className="w-full h-full flex flex-col max-h-[calc(100vh-200px)]">
      {/* Tabs and Buttons Row - Sticky */}
      <div className=" pl-6  pr-3 flex items-center justify-between pb-2 border-b border-gray-200 dark:border-dark-200 sticky top-0 z-10 bg-white dark:bg-dark-100 pt-4">
        {/* Relationship Tabs */}
        <DynamicTabs
          tabKeys={RELATIONSHIP_TYPES}
          activeTab={activeTab}
          onSelect={(value) => setActiveTab(value)}
        />

        {/* Action Buttons */}
        <div className="flex gap-2">
          <PrimaryButton
            size="md"
            onClick={() => setShowModelParser(true)}
          >
            Generate from Model
          </PrimaryButton>
          <PrimaryButton
            size="md"
            onClick={handleAddField}
          >
            Add Field
          </PrimaryButton>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto pt-2 pl-7 pr-2 rounded">
        {/* Fields List */}
        <div className="space-y-4">
          {Object.keys(currentFields).length === 0 ? (
            <div className="text-center text-gray-500 dark:text-gray-400">
              No fields added yet. Click "Add Field" to create a new field.
            </div>
          ) : (
            Object.entries(currentFields)
              .sort(([, a], [, b]) => (a.form_order_index || 0) - (b.form_order_index || 0))
              .map(([fieldName, field]) => (
                <FieldConfigRow
                  key={field.id || fieldName}
                  fieldName={fieldName}
                  field={field}
                  onFieldNameChange={handleFieldNameChange}
                  onFieldChange={handleFieldChange}
                  onRemove={handleRemoveField}
                  errors={currentErrors[fieldName] || []}
                />
              ))
          )}
        </div>
      </div>

      {/* Model Parser Modal */}
      {showModelParser && (
        <ModelParserModal
          onClose={() => setShowModelParser(false)}
          onApply={handleApplyParsedFields}
        />
      )}
    </div>
  );
};

export default RenderFieldConfig;
