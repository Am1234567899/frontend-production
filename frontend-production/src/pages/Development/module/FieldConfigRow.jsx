import { useState, memo } from 'react';
import { ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import InputType1 from '../../../components/common/Input/InputType1';
import DropdownSelect from '../../../features/dropdown/components/DropdownSelect';
import PrimaryCheckbox from '../../../components/common/Checkbox/PrimaryCheckbox';
import { FIELD_TYPES, lookUpExpressionsUtility } from '../utils/constants';

const FieldConfigRow = ({
  fieldName,
  field,
  onFieldNameChange,
  onFieldChange,
  onRemove,
  errors = [],
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleFieldChange = (e) => {
    const { name, value, type, checked } = e.target;
    const finalValue = type === 'checkbox' ? checked : value;
    onFieldChange(fieldName, name, finalValue);
  };

  const handleBooleanOptionChange = (e, key) => {
    const value = e.target.value;
    onFieldChange(fieldName, 'options', { ...field.options, [key]: value });
  };

  const handleChoicesChange = (e) => {
    const value = e.target.value;
    const optionsArray = value.split(',').map((opt) => opt.trim()).filter((opt) => opt);
    onFieldChange(fieldName, 'options', optionsArray);
  };

  return (
    <div className={`border rounded-xl p-4 shadow-sm hover:shadow-md transition-shadow ${errors.length > 0 ? 'border-red-500' : isExpanded ? 'border-primary-500' : 'border-gray-200 dark:border-dark-200'} bg-white dark:bg-dark-100`}>
      {/* Header Row */}
      <div className="flex items-center gap-4">
        <div className="flex-1 flex flex-wrap gap-4">
          {/* Field Name */}
          <div className="w-[calc(25%-12px)]">
            <InputType1
              label="Field Name"
              name="fieldName"
              value={fieldName}
              onChange={(e) => onFieldNameChange(fieldName, e.target.value)}
              placeholder="e.g., field_name"
              error={errors.find((err) => err.includes('Field name'))}
              required
              variant="floating"
              size="sm"
            />
          </div>

          {/* Display Name */}
          <div className="w-[calc(25%-12px)]">
            <InputType1
              label="Display Name"
              name="display_name"
              value={field.display_name}
              onChange={handleFieldChange}
              placeholder="Display Name"
              error={errors.find((err) => err.includes('Display name'))}
              required
              variant="floating"
              size="sm"
            />
          </div>

          {/* Field Type */}
          <div className="w-[calc(25%-12px)]">
            <DropdownSelect
              label="Field Type"
              name="field_type"
              value={field.field_type}
              onChange={(value) => onFieldChange(fieldName, 'field_type', value)}
              options={FIELD_TYPES}
              error={errors.find((err) => err.includes('Field type'))}
              required
              variant="floating"
              size="sm"
            />
          </div>

          {/* Form Order Index */}
          <div className="w-[calc(25%-12px)]">
            <InputType1
              label="Form Order Index"
              name="form_order_index"
              type="number"
              value={field.form_order_index}
              placeholder="1"
              readOnly
              variant="floating"
              size="sm"
            />
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 dark:bg-dark-200 dark:hover:bg-dark-300 text-gray-600 dark:text-gray-400 transition cursor-pointer"
            title={isExpanded ? 'Collapse' : 'Expand'}
          >
            {isExpanded ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
          <button
            type="button"
            onClick={() => onRemove(fieldName)}
            className="p-2 rounded-lg bg-gray-100 hover:bg-orange-100 dark:bg-dark-200 dark:hover:bg-orange-900/30 text-gray-600 hover:text-orange-500 dark:text-gray-400 dark:hover:text-orange-400 transition cursor-pointer"
            title="Remove field"
          >
            <Trash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Error Messages */}
      {errors.length > 0 && (
        <div className="mb-3">
          {errors.map((error, index) => (
            <p key={index} className="text-sm text-red-500">
              {error}
            </p>
          ))}
        </div>
      )}

      {/* Expanded Section */}
      {isExpanded && (
        <div className="border-t border-gray-200 dark:border-dark-200 pt-4 mt-4">
          <div className="grid grid-cols-1 gap-4">
            {/* Boolean Options - Show only for boolean type */}
            {field.field_type === 'boolean' && (
              <div className="flex flex-wrap gap-4">
                <div className="w-[calc(25%-12px)]">
                  <InputType1
                    label="True Label"
                    name="options_true"
                    value={field.options?.true || ''}
                    onChange={(e) => handleBooleanOptionChange(e, 'true')}
                    placeholder="e.g., Active"
                    error={errors.find((err) => err.includes('True label'))}
                    required
                    variant="floating"
                    size="sm"
                  />
                </div>
                <div className="w-[calc(25%-12px)]">
                  <InputType1
                    label="False Label"
                    name="options_false"
                    value={field.options?.false || ''}
                    onChange={(e) => handleBooleanOptionChange(e, 'false')}
                    placeholder="e.g., Inactive"
                    error={errors.find((err) => err.includes('False label'))}
                    required
                    variant="floating"
                    size="sm"
                  />
                </div>
              </div>
            )}

            {/* Dynamic input fields using flex wrap */}
            <div className="flex flex-wrap gap-4">
              {(field.field_type === 'related_field' ||
                field.field_type === 'related_field_params' ||
                field.field_type === 'related_field_multiselect') && (
                  <div className="w-[calc(25%-12px)]">
                    <InputType1
                      label="Related Field Name"
                      name="related_field_name"
                      value={field.related_field_name}
                      onChange={handleFieldChange}
                      placeholder="Related model name"
                      error={errors.find((err) => err.includes('Related field name'))}
                      required
                      variant="floating"
                      size="sm"
                    />
                  </div>
                )}
              <div className="w-[calc(25%-12px)]">
                <InputType1
                  label="Options (comma-separated)"
                  name="options_choices"
                  value={
                    Array.isArray(field.options)
                      ? field.options.length > 0 && typeof field.options[0] === 'object'
                        ? JSON.stringify(field.options)
                        : field.options.join(', ')
                      : ''
                  }
                  onChange={handleChoicesChange}
                  placeholder="e.g., Option 1, Option 2"
                  error={errors.find((err) => err.includes('choice'))}
                  variant="floating"
                  size="sm"
                />
              </div>
              <div className="w-[calc(25%-12px)]">
                <InputType1
                  label="Min Width"
                  name="minWidth"
                  type="text"
                  value={field.minWidth}
                  onChange={handleFieldChange}
                  placeholder="e.g., 100px"
                  variant="floating"
                  size="sm"
                />
              </div>
              <div className="w-[calc(25%-12px)]">
                <InputType1
                  label="Max Width"
                  name="maxWidth"
                  type="text"
                  value={field.maxWidth}
                  onChange={handleFieldChange}
                  placeholder="e.g., 300px"
                  variant="floating"
                  size="sm"
                />
              </div>
              <div className="w-[calc(25%-12px)]">
                <InputType1
                  label="Max Length"
                  name="maxLength"
                  type="number"
                  value={field.maxLength}
                  onChange={handleFieldChange}
                  placeholder="Max length"
                  min="1"
                  variant="floating"
                  size="sm"
                />
              </div>
              <div className="w-[calc(25%-12px)]">
                <InputType1
                  label="Category"
                  name="category"
                  value={field.category}
                  onChange={handleFieldChange}
                  placeholder="Category"
                  variant="floating"
                  size="sm"
                />
              </div>
              <div className="w-[calc(25%-12px)]">
                <InputType1
                  label="Parent Key"
                  name="pararent_key"
                  value={field.pararent_key}
                  onChange={handleFieldChange}
                  placeholder="Parent field key"
                  variant="floating"
                  size="sm"
                />
              </div>
              <div className="w-[calc(25%-12px)]">
                <InputType1
                  label="Additional Label"
                  name="additional_label"
                  value={field.additional_label}
                  onChange={handleFieldChange}
                  placeholder="Additional label"
                  variant="floating"
                  size="sm"
                />
              </div>
              <div className="w-[calc(25%-12px)]">
                <InputType1
                  label="List View Order Index"
                  name="list_view_order_index"
                  type="number"
                  value={field.list_view_order_index}
                  placeholder="1"
                  readOnly
                  variant="floating"
                  size="sm"
                />
              </div>
            </div>

            {/* Lookup Expressions - Read Only */}
            <InputType1
              label="Lookup Expressions"
              name="look_up_expressions"
              value={
                field.look_up_expressions
                  ?.map((exp) => lookUpExpressionsUtility[exp] || exp)
                  .join(', ') || ''
              }
              placeholder="Auto-assigned based on field type"
              readOnly
              className="bg-gray-50 dark:bg-dark-200"
              variant="floating"
              size="sm"
            />

            {/* Boolean Flags */}
            <div className="grid grid-cols-4 gap-4">
              <PrimaryCheckbox
                checked={field.locked}
                onChange={(e) => onFieldChange(fieldName, 'locked', e.target.checked)}
                label="Locked"
                size="sm"
              />

              <PrimaryCheckbox
                checked={field.display_def}
                onChange={(e) => onFieldChange(fieldName, 'display_def', e.target.checked)}
                label="Display Default"
                size="sm"
              />

              <PrimaryCheckbox
                checked={field.read_only}
                onChange={(e) => onFieldChange(fieldName, 'read_only', e.target.checked)}
                label="Read Only"
                size="sm"
              />

              <PrimaryCheckbox
                checked={field.mandatory}
                onChange={(e) => onFieldChange(fieldName, 'mandatory', e.target.checked)}
                label="Mandatory"
                size="sm"
              />

              <PrimaryCheckbox
                checked={field.unique}
                onChange={(e) => onFieldChange(fieldName, 'unique', e.target.checked)}
                label="Unique"
                size="sm"
              />

              <PrimaryCheckbox
                checked={field.isHyperLink}
                onChange={(e) => onFieldChange(fieldName, 'isHyperLink', e.target.checked)}
                label="Is Hyperlink"
                size="sm"
              />

              <PrimaryCheckbox
                checked={field.left_pin}
                onChange={(e) => onFieldChange(fieldName, 'left_pin', e.target.checked)}
                label="Pin Left"
                size="sm"
              />

              <PrimaryCheckbox
                checked={field.right_pin}
                onChange={(e) => onFieldChange(fieldName, 'right_pin', e.target.checked)}
                label="Pin Right"
                size="sm"
              />
              <PrimaryCheckbox
                checked={field.is_system_generated}
                onChange={(e) => onFieldChange(fieldName, 'is_system_generated', e.target.checked)}
                label="Is System Generated"
                size="sm"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default memo(FieldConfigRow);
