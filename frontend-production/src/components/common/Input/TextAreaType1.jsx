import { useState, forwardRef } from 'react';
import classNames from 'classnames';

const TextAreaType1 = forwardRef(({
    label,
    name,
    value,
    onChange,
    onBlur,
    onClear,
    placeholder = '',
    variant = 'normal',
    size = 'md',
    error = '',
    required = false,
    disabled = false,
    rows = 3,
    maxLength,
    className = '',
    ...props
}, ref) => {
    const [isFocused, setIsFocused] = useState(false);
    const hasValue = value !== undefined && value !== null && value !== '';
    const isFloating = variant === 'floating';
    const isSm = size === 'sm';
    const labelFloated = isFocused || hasValue;

    const handleFocus = () => setIsFocused(true);
    const handleBlur = (e) => {
        setIsFocused(false);
        if (onBlur) onBlur(e);
    };

    const handleClear = () => {
        const syntheticEvent = {
            target: { name, value: '' }
        };
        if (onChange) onChange(syntheticEvent);
        if (onClear) onClear();
    };

    return (
        <div className={classNames('w-full', className)}>
            {/* Normal Label */}
            {!isFloating && label && (
                <label
                    htmlFor={name}
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}

            {/* TextArea Container */}
            <div className="relative">
                {/* Floating Label */}
                {isFloating && label && (
                    <label
                        htmlFor={name}
                        className={classNames(
                            'absolute left-3 transition-all duration-200 pointer-events-none px-1',
                            {
                                // Floated state - on the border
                                'top-0 -translate-y-1/2 text-xs bg-white dark:bg-dark-100': labelFloated,
                                'text-primary-600 dark:text-primary-400': labelFloated && !error,
                                'text-red-500': labelFloated && error,
                                // Default state - at top of textarea
                                'top-3 text-sm text-gray-500 dark:text-gray-400 bg-transparent': !labelFloated,
                            }
                        )}
                    >
                        {label}
                        {required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                )}

                {/* TextArea Field */}
                <textarea
                    ref={ref}
                    id={name}
                    name={name}
                    value={value}
                    onChange={onChange}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    placeholder={labelFloated ? placeholder : ''}
                    disabled={disabled}
                    required={required}
                    rows={rows}
                    maxLength={maxLength}
                    className={classNames(
                        'w-full pl-3 rounded-lg border resize-none',
                        hasValue && !disabled ? 'pr-10' : 'pr-3',
                        'focus:outline-none',
                        'transition-all duration-200',
                        {
                            'focus:ring-tab_border_dark': !error,
                            // Padding based on variant and size
                            'py-1.5': !isFloating && isSm,
                            'py-2': (!isFloating && !isSm) || (isFloating && isSm),
                            'py-3': isFloating && !isSm,

                            // Border colors
                            'border-border_color dark:border-border_color_dark': !error,
                            'hover:border-tab_border_dark': !error && !disabled,
                            'border-red-500': error,

                            // Background
                            'bg-white dark:bg-dark-100': !disabled,
                            'bg-gray-100 dark:bg-dark-200': disabled,

                            // Text
                            'text-gray-900 dark:text-gray-100': !disabled,
                            'text-gray-500 dark:text-gray-500': disabled,

                            // Placeholder
                            'placeholder:text-gray-400 dark:placeholder:text-gray-500': true,

                            // Cursor
                            'cursor-not-allowed': disabled,
                        }
                    )}
                    {...props}
                />

                {/* Clear Button */}
                {hasValue && !disabled && (
                    <button
                        type="button"
                        onClick={handleClear}
                        className="absolute right-0 top-3 px-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 focus:outline-none transition-colors cursor-pointer border-l border-border_color dark:border-border_color_dark"
                    >
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                )}
            </div>

            {/* Error Message */}
            {error && (
                <p className="mt-1 text-sm text-red-500">{error}</p>
            )}
        </div>
    );
});

TextAreaType1.displayName = 'TextAreaType1';

export default TextAreaType1;
