import { useState, forwardRef } from 'react';
import classNames from 'classnames';

const SelectType1 = forwardRef(({
  label,
  name,
  value,
  onChange,
  onBlur,
  options = [],
  placeholder = 'Select an option',
  variant = 'normal',
  size = 'md',
  error = '',
  required = false,
  disabled = false,
  className = '',
  ...props
}, ref) => {
  const [isFocused, setIsFocused] = useState(false);
  const hasValue = value && value !== '';
  const isFloating = variant === 'floating';
  const isSm = size === 'sm';
  const labelFloated = isFocused || hasValue;

  const handleFocus = () => setIsFocused(true);
  const handleBlur = (e) => {
    setIsFocused(false);
    if (onBlur) onBlur(e);
  };

  return (
    <div className={classNames('w-full', className)}>
      {/* Normal Label */}
      {!isFloating && label && (
        <label htmlFor={name} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {/* Select Container */}
      <div className="relative">
        {/* Floating Label */}
        {isFloating && label && (
          <label
            htmlFor={name}
            className={classNames(
              'absolute left-3 transition-all duration-200 pointer-events-none z-10 px-1',
              {
                // Floated state - on the border
                'top-0 -translate-y-1/2 text-xs bg-white dark:bg-dark-100': labelFloated,
                'text-primary-600 dark:text-primary-400': labelFloated && !error,
                'text-red-500': labelFloated && error,
                // Default state - centered as placeholder
                'top-1/2 -translate-y-1/2 text-sm text-gray-500 dark:text-gray-400 bg-transparent': !labelFloated,
              }
            )}
          >
            {label}
            {required && <span className="text-red-500 ml-1">*</span>}
          </label>
        )}

        {/* Select Field */}
        <select
          ref={ref}
          id={name}
          name={name}
          value={value || ''}
          onChange={onChange}
          onFocus={handleFocus}
          onBlur={handleBlur}
          disabled={disabled}
          className={classNames(
            'w-full px-3 rounded-lg border appearance-none',
            {
              // Padding based on variant and size
              'py-1.5': !isFloating && isSm,
              'py-2': (!isFloating && !isSm) || (isFloating && isSm),
              'py-3': isFloating && !isSm,
            },
            'focus:outline-none',
            'transition-all duration-200',
            {
              'focus:border-primary-500': !error,
              'border-border_color dark:border-border_color_dark': !error,
              'hover:border-primary-400': !error && !disabled,
              'border-red-500': error,
              'bg-white dark:bg-dark-100': !disabled,
              'bg-gray-100 dark:bg-dark-200': disabled,
              'text-gray-900 dark:text-gray-100': !disabled,
              'text-gray-500 dark:text-gray-500': disabled,
              'cursor-not-allowed': disabled,
            }
          )}
          {...props}
        >
          <option value="" disabled hidden>{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>

        {/* Dropdown Arrow */}
        <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
          <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>

      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
});

SelectType1.displayName = 'SelectType1';
export default SelectType1;
