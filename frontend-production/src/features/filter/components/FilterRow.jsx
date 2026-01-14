import { useMemo } from 'react';
import { Minus } from 'lucide-react';
import classNames from 'classnames';
import DropdownSelect from '../../dropdown/components/DropdownSelect';
import InputType1 from '../../../components/common/Input/InputType1';
import NumberInput from '../../../components/common/Input/NumberInput';
import DatePicker from '../../../components/common/Date/DatePicker';
import DateTimePicker from '../../../components/common/Date/DateTimePicker';
import DateRangePicker from '../../../components/common/Date/DateRangePicker';
import {
  convertExpressionsToOptions,
  expressionRequiresValue,
  expressionRequiresRange,
  getValueInputType,
  DURATION_PRESETS,
  SINGLE_DATE_PRESETS,
  calculateDateRange,
  calculateSingleDate,
} from '../utils/filterConstants';

/**
 * FilterRow - A single filter criteria row
 * Contains: Row number, Column dropdown, Expression dropdown, Value input, Remove button
 */
const FilterRow = ({
  rowNumber,
  data,
  columns = [],
  onChange,
  onRemove,
  showRemove = true,
  disabled = false,
  className = '',
}) => {
  const { column, columnType, expression, value, value2 } = data;

  // Get the selected column data
  const selectedColumn = useMemo(() => {
    return columns.find(col => col.value === column);
  }, [columns, column]);

  // Get expression options from selected column's look_up_expressions
  const expressionOptions = useMemo(() => {
    if (!selectedColumn?.look_up_expressions?.length) return [];
    return convertExpressionsToOptions(selectedColumn.look_up_expressions);
  }, [selectedColumn]);

  // Determine value input type
  const valueInputType = useMemo(() => {
    if (!columnType) return 'text';
    return getValueInputType(columnType);
  }, [columnType]);

  // Check if value input should be shown
  const showValueInput = expression && expressionRequiresValue(expression);
  const showRangeInput = expression && expressionRequiresRange(expression);

  // Check if duration dropdown should be shown (for all date/datetime fields with an expression)
  const showDurationDropdown =
    (valueInputType === 'date' || valueInputType === 'datetime') && expression;

  // Handle column change
  const handleColumnChange = (newColumn) => {
    const col = columns.find(c => c.value === newColumn);
    onChange({
      ...data,
      column: newColumn,
      columnType: col?.type || '',
      columnLabel: col?.label || '',
      expression: '', // Reset expression when column changes
      value: '',
      value2: '',
    });
  };

  // Handle expression change
  const handleExpressionChange = (newExpression) => {
    onChange({
      ...data,
      expression: newExpression,
      duration: 'custom', // Reset duration when expression changes
      value: '',
      value2: '',
    });
  };

  // Handle duration change (for date filters)
  const handleDurationChange = (newDuration) => {
    if (newDuration === 'custom') {
      onChange({ ...data, duration: newDuration, value: '', value2: '' });
    } else if (showRangeInput) {
      // Range/Between operator - use date range calculation
      const { from, to } = calculateDateRange(newDuration);
      onChange({ ...data, duration: newDuration, value: from, value2: to });
    } else {
      // Single-value operators (After/Before/Equal) - use single date calculation
      const dateValue = calculateSingleDate(newDuration);
      onChange({ ...data, duration: newDuration, value: dateValue, value2: '' });
    }
  };

  // Handle date range change (from DateRangePicker)
  const handleDateRangeChange = (from, to) => {
    onChange({ ...data, value: from, value2: to });
  };

  // Format date for display (DD/MM/YYYY)
  const formatDisplayDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr;
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
  };

  // Handle value change
  const handleValueChange = (e) => {
    const newValue = e?.target?.value !== undefined ? e.target.value : e;
    onChange({
      ...data,
      value: newValue,
    });
  };

  // Handle value2 change (for range inputs)
  const handleValue2Change = (e) => {
    const newValue = e?.target?.value !== undefined ? e.target.value : e;
    onChange({
      ...data,
      value2: newValue,
    });
  };

  // Render the appropriate value input based on column type
  const renderValueInput = (isSecondValue = false) => {
    const currentValue = isSecondValue ? value2 : value;
    const handleChange = isSecondValue ? handleValue2Change : handleValueChange;
    const placeholder = isSecondValue ? 'To' : (showRangeInput ? 'From' : 'Value');

    // Get choices for select type columns
    const choices = selectedColumn?.choices || [];

    switch (valueInputType) {
      case 'number':
        return (
          <NumberInput
            name={`filter-value-${data.id}${isSecondValue ? '-2' : ''}`}
            value={currentValue}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled}
            className="flex-1"
          />
        );

      case 'date':
        return (
          <DatePicker
            name={`filter-value-${data.id}${isSecondValue ? '-2' : ''}`}
            value={currentValue}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled}
            className="flex-1"
          />
        );

      case 'datetime':
        return (
          <DateTimePicker
            name={`filter-value-${data.id}${isSecondValue ? '-2' : ''}`}
            value={currentValue}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled}
            className="flex-1"
          />
        );

      case 'boolean':
        return (
          <DropdownSelect
            value={currentValue}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled}
            options={[
              { value: 'true', label: 'Yes' },
              { value: 'false', label: 'No' },
            ]}
            className="flex-1"
          />
        );

      case 'select':
        return (
          <DropdownSelect
            value={currentValue}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled}
            options={choices.map(choice => ({
              value: typeof choice === 'object' ? choice.value : choice,
              label: typeof choice === 'object' ? choice.label : choice,
            }))}
            className="flex-1"
          />
        );

      default:
        return (
          <InputType1
            name={`filter-value-${data.id}${isSecondValue ? '-2' : ''}`}
            value={currentValue}
            onChange={handleChange}
            placeholder={placeholder}
            disabled={disabled}
            className="flex-1"
          />
        );
    }
  };

  return (
    <div className={classNames('flex items-center gap-3', className)}>
      {/* Row Number */}
      <div className="shrink-0 w-8 h-8 flex items-center justify-center rounded-full border border-gray-300 dark:border-gray-600 text-sm font-medium text-gray-600 dark:text-gray-400">
        {rowNumber}
      </div>

      {/* Column Dropdown */}
      <div className="flex-1 min-w-[180px]">
        <DropdownSelect
          value={column}
          onChange={handleColumnChange}
          placeholder="Field Value"
          options={columns}
          disabled={disabled}
          searchPlaceholder="Search..."
        />
      </div>

      {/* Expression Dropdown */}
      <div className="flex-1 min-w-[150px]">
        <DropdownSelect
          value={expression}
          onChange={handleExpressionChange}
          placeholder="Expression"
          options={expressionOptions}
          disabled={disabled || !column}
          clearable={false}
        />
      </div>

      {/* Value Input(s) */}
      <div className={classNames('flex-1 min-w-[150px]', { 'flex gap-2': showRangeInput || showDurationDropdown })}>
        {showDurationDropdown && showRangeInput ? (
          /* Range/Between operator with Duration dropdown */
          <>
            <DropdownSelect
              value={data.duration || 'custom'}
              onChange={handleDurationChange}
              placeholder="Duration"
              options={DURATION_PRESETS}
              disabled={disabled}
              className="min-w-[130px]"
            />
            {data.duration === 'custom' ? (
              <DateRangePicker
                value={value}
                value2={value2}
                onChange={handleDateRangeChange}
                placeholder="Select Date Range"
                disabled={disabled}
              />
            ) : (
              <InputType1
                name={`filter-date-range-${data.id}`}
                value={value && value2 ? `${formatDisplayDate(value)}-${formatDisplayDate(value2)}` : ''}
                readOnly
                disabled
                placeholder="Date Range"
                className="flex-1"
              />
            )}
          </>
        ) : showDurationDropdown && showValueInput ? (
          /* Single-value operators (After/Before/Equal) with Duration dropdown */
          <>
            <DropdownSelect
              value={data.duration || 'custom'}
              onChange={handleDurationChange}
              placeholder="Duration"
              options={SINGLE_DATE_PRESETS}
              disabled={disabled}
              className="min-w-[130px]"
            />
            {data.duration === 'custom' ? (
              <DateRangePicker
                value={value}
                value2={value2}
                onChange={handleDateRangeChange}
                placeholder="Select Date Range"
                disabled={disabled}
              />
            ) : (
              <InputType1
                name={`filter-date-value-${data.id}`}
                value={value ? formatDisplayDate(value) : ''}
                readOnly
                disabled
                placeholder="Date"
                className="flex-1"
              />
            )}
          </>
        ) : showValueInput ? (
          <>
            {renderValueInput(false)}
            {showRangeInput && renderValueInput(true)}
          </>
        ) : (
          <InputType1
            name={`filter-value-${data.id}`}
            value=""
            placeholder="Value"
            disabled
            className="flex-1"
          />
        )}
      </div>

      {/* Remove Button */}
      <div className="shrink-0">
        {showRemove ? (
          <button
            type="button"
            onClick={onRemove}
            disabled={disabled}
            className={classNames(
              'w-8 h-8 flex items-center justify-center rounded-full border transition-colors',
              {
                'border-gray-300 dark:border-gray-600 text-gray-400 hover:text-red-500 hover:border-red-500 cursor-pointer':
                  !disabled,
                'border-gray-200 dark:border-gray-700 text-gray-300 cursor-not-allowed': disabled,
              }
            )}
          >
            <Minus className="w-4 h-4" />
          </button>
        ) : (
          <div className="w-8" /> // Spacer for alignment
        )}
      </div>
    </div>
  );
};

export default FilterRow;
