import { useState, useRef, useEffect } from 'react';
import { X, Search, ChevronDown, Check } from 'lucide-react';
import { useDebounce } from '../../hooks/useDebounce';
import { FILTER_TYPES } from '../../utils/defaults';

/**
 * Column filter component with different filter types
 */
const ColumnFilter = ({ column, table }) => {
  const columnDef = column.columnDef;
  const filterType = columnDef.filterType || FILTER_TYPES.TEXT;
  const filterOptions = columnDef.filterOptions || [];
  const filterValue = column.getFilterValue();

  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState(filterValue ?? '');
  const debouncedValue = useDebounce(inputValue, 300);
  const dropdownRef = useRef(null);

  // Update filter when debounced value changes
  useEffect(() => {
    if (filterType === FILTER_TYPES.TEXT || filterType === FILTER_TYPES.NUMBER) {
      column.setFilterValue(debouncedValue || undefined);
    }
  }, [debouncedValue, column, filterType]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Clear filter
  const clearFilter = () => {
    setInputValue('');
    column.setFilterValue(undefined);
    setIsOpen(false);
  };

  // Handle select filter change
  const handleSelectChange = (value) => {
    const currentValue = filterValue;
    if (filterType === FILTER_TYPES.MULTI_SELECT) {
      const newValue = currentValue?.includes(value)
        ? currentValue.filter((v) => v !== value)
        : [...(currentValue || []), value];
      column.setFilterValue(newValue.length > 0 ? newValue : undefined);
    } else {
      column.setFilterValue(currentValue === value ? undefined : value);
      setIsOpen(false);
    }
  };

  // Handle range filter change
  const handleRangeChange = (key, value) => {
    const currentValue = filterValue || {};
    const newValue = { ...currentValue, [key]: value || undefined };
    if (!newValue.min && !newValue.max && !newValue.start && !newValue.end) {
      column.setFilterValue(undefined);
    } else {
      column.setFilterValue(newValue);
    }
  };

  // Text/Number filter
  if (filterType === FILTER_TYPES.TEXT || filterType === FILTER_TYPES.NUMBER) {
    return (
      <div className="relative mt-1">
        <div className="relative">
          <Search className="absolute left-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
          <input
            type={filterType === FILTER_TYPES.NUMBER ? 'number' : 'text'}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={`Filter...`}
            className="w-full pl-7 pr-7 py-1.5 text-xs border border-gray-300 dark:border-dark-200 rounded bg-white dark:bg-dark-100 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-primary-500 focus:border-primary-500"
          />
          {inputValue && (
            <button
              onClick={clearFilter}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    );
  }

  // Select filter
  if (filterType === FILTER_TYPES.SELECT || filterType === FILTER_TYPES.MULTI_SELECT) {
    const isMulti = filterType === FILTER_TYPES.MULTI_SELECT;
    const selectedValues = isMulti ? (filterValue || []) : filterValue;
    const hasValue = isMulti ? selectedValues.length > 0 : selectedValues !== undefined;

    return (
      <div className="relative mt-1" ref={dropdownRef}>
        <button
          onClick={() => setIsOpen(!isOpen)}
          className={`w-full flex items-center justify-between px-2 py-1.5 text-xs border rounded bg-white dark:bg-dark-100 text-left transition-colors ${
            hasValue
              ? 'border-primary-500 text-primary-600 dark:text-primary-400'
              : 'border-gray-300 dark:border-dark-200 text-gray-600 dark:text-gray-400'
          } focus:outline-none focus:ring-1 focus:ring-primary-500`}
        >
          <span className="truncate">
            {hasValue
              ? isMulti
                ? `${selectedValues.length} selected`
                : filterOptions.find((o) => o.value === selectedValues)?.label || selectedValues
              : 'Select...'}
          </span>
          <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        </button>

        {isOpen && (
          <div className="data-table-filter-dropdown mt-1 bg-white dark:bg-dark-100 border border-gray-200 dark:border-dark-200 rounded-lg shadow-lg">
            {/* Clear option */}
            {hasValue && (
              <button
                onClick={clearFilter}
                className="w-full px-3 py-2 text-xs text-left text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 border-b border-gray-200 dark:border-dark-200"
              >
                Clear filter
              </button>
            )}

            {/* Options */}
            <div className="max-h-48 overflow-y-auto">
              {filterOptions.map((option) => {
                const isSelected = isMulti
                  ? selectedValues.includes(option.value)
                  : selectedValues === option.value;

                return (
                  <button
                    key={option.value}
                    onClick={() => handleSelectChange(option.value)}
                    className={`w-full flex items-center gap-2 px-3 py-2 text-xs text-left hover:bg-gray-50 dark:hover:bg-dark-200 ${
                      isSelected ? 'bg-primary-50 dark:bg-primary-900/20' : ''
                    }`}
                  >
                    {isMulti && (
                      <div
                        className={`w-4 h-4 rounded border flex items-center justify-center ${
                          isSelected
                            ? 'bg-primary-500 border-primary-500 text-white'
                            : 'border-gray-300 dark:border-dark-200'
                        }`}
                      >
                        {isSelected && <Check className="w-3 h-3" />}
                      </div>
                    )}
                    <span
                      className={
                        isSelected
                          ? 'text-primary-600 dark:text-primary-400 font-medium'
                          : 'text-gray-700 dark:text-gray-300'
                      }
                    >
                      {option.label}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>
    );
  }

  // Number range filter
  if (filterType === FILTER_TYPES.NUMBER) {
    return (
      <div className="flex gap-1 mt-1">
        <input
          type="number"
          value={filterValue?.min ?? ''}
          onChange={(e) => handleRangeChange('min', e.target.value)}
          placeholder="Min"
          className="w-1/2 px-2 py-1.5 text-xs border border-gray-300 dark:border-dark-200 rounded bg-white dark:bg-dark-100 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-primary-500"
        />
        <input
          type="number"
          value={filterValue?.max ?? ''}
          onChange={(e) => handleRangeChange('max', e.target.value)}
          placeholder="Max"
          className="w-1/2 px-2 py-1.5 text-xs border border-gray-300 dark:border-dark-200 rounded bg-white dark:bg-dark-100 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-primary-500"
        />
      </div>
    );
  }

  // Date range filter
  if (filterType === FILTER_TYPES.DATE_RANGE || filterType === FILTER_TYPES.DATE) {
    return (
      <div className="flex gap-1 mt-1">
        <input
          type="date"
          value={filterValue?.start ?? ''}
          onChange={(e) => handleRangeChange('start', e.target.value)}
          className="w-1/2 px-2 py-1.5 text-xs border border-gray-300 dark:border-dark-200 rounded bg-white dark:bg-dark-100 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-primary-500"
        />
        <input
          type="date"
          value={filterValue?.end ?? ''}
          onChange={(e) => handleRangeChange('end', e.target.value)}
          className="w-1/2 px-2 py-1.5 text-xs border border-gray-300 dark:border-dark-200 rounded bg-white dark:bg-dark-100 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-1 focus:ring-primary-500"
        />
      </div>
    );
  }

  return null;
};

export default ColumnFilter;
