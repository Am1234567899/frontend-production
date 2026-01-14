import { useState, useRef, useEffect, forwardRef } from 'react';
import { Calendar as CalendarIcon } from 'lucide-react';
import classNames from 'classnames';
import Calendar from './Calendar';
import { parseMultiFormatDate, formatDate, isValidDate } from './dateUtils';

const DatePicker = forwardRef(({
    label,
    name,
    value,
    onChange,
    onBlur,
    placeholder = 'Select date',
    variant = 'normal',
    size = 'md',
    displayFormat = 'dd/MM/yyyy',
    error = '',
    required = false,
    disabled = false,
    minDate,
    maxDate,
    className = '',
    ...props
}, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [isFocused, setIsFocused] = useState(false);
    const dropdownRef = useRef(null);
    const inputRef = useRef(null);

    const isSm = size === 'sm';

    // Sync input value with external value
    useEffect(() => {
        if (value && isValidDate(value)) {
            setInputValue(formatDate(value, displayFormat));
        } else if (!value) {
            setInputValue('');
        }
    }, [value, displayFormat]);

    // Click outside handler
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            return () => document.removeEventListener('mousedown', handleClickOutside);
        }
    }, [isOpen]);

    // Keyboard handler
    const handleKeyDown = (e) => {
        if (disabled) return;

        if (e.key === 'Escape') {
            setIsOpen(false);
            inputRef.current?.blur();
        } else if (e.key === 'Enter' && isOpen) {
            e.preventDefault();
        }
    };

    // Handle input change (typing)
    const handleInputChange = (e) => {
        // Only allow date characters: 0-9, /, -, .
        const newValue = e.target.value.replace(/[^0-9\/\-\.]/g, '');
        setInputValue(newValue);

        // Only try to parse if input looks complete (has 2 separators)
        const separatorCount = (newValue.match(/[\/\-\.]/g) || []).length;
        if (separatorCount >= 2) {
            const parsed = parseMultiFormatDate(newValue);
            if (parsed) {
                onChange?.(parsed);
            }
        }
    };

    // Handle input blur
    const handleInputBlur = (e) => {
        setIsFocused(false);

        // Try to parse on blur
        if (inputValue) {
            const parsed = parseMultiFormatDate(inputValue);
            if (parsed) {
                onChange?.(parsed);
                setInputValue(formatDate(parsed, displayFormat));
            } else if (value) {
                // Reset to current value if parse failed
                setInputValue(formatDate(value, displayFormat));
            }
        }

        onBlur?.(e);
    };

    // Handle input focus
    const handleInputFocus = () => {
        setIsFocused(true);
        if (!disabled) {
            setIsOpen(true);
        }
    };

    // Handle calendar icon click
    const handleIconClick = () => {
        if (!disabled) {
            if (isOpen) {
                setIsOpen(false);
                inputRef.current?.blur();
            } else {
                setIsOpen(true);
                inputRef.current?.focus();
            }
        }
    };

    // Handle date selection from calendar
    const handleDateSelect = (date) => {
        onChange?.(date);
        setInputValue(formatDate(date, displayFormat));
        setIsOpen(false);
    };

    const isFloating = variant === 'floating';
    const hasValue = inputValue && inputValue.length > 0;
    const labelFloated = isFocused || hasValue;

    return (
        <div
            className={classNames('relative', className)}
            ref={dropdownRef}
        >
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

            {/* Input Container */}
            <div className="relative">
                {/* Floating Label */}
                {isFloating && label && (
                    <label
                        htmlFor={name}
                        className={classNames(
                            'absolute left-3 transition-all duration-200 pointer-events-none z-10',
                            {
                                // Floated state - on the border with background notch
                                'top-0 -translate-y-1/2 text-xs px-1 bg-white dark:bg-bg_dark_main_2 text-primary-600 dark:text-primary-400': labelFloated,
                                // Default state - centered as placeholder
                                'top-1/2 -translate-y-1/2 text-sm text-gray-500 dark:text-gray-400': !labelFloated,
                            }
                        )}
                    >
                        {label}
                        {required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                )}

                {/* Input Field */}
                <input
                    ref={(node) => {
                        inputRef.current = node;
                        if (typeof ref === 'function') ref(node);
                        else if (ref) ref.current = node;
                    }}
                    id={name}
                    name={name}
                    type="text"
                    value={inputValue}
                    onChange={handleInputChange}
                    onFocus={handleInputFocus}
                    onBlur={handleInputBlur}
                    onKeyDown={handleKeyDown}
                    placeholder={!isFloating ? placeholder : ''}
                    disabled={disabled}
                    required={required}
                    autoComplete="off"
                    className={classNames(
                        'w-full pr-10 rounded-lg border',
                        'focus:outline-none',
                        'transition-all duration-200',
                        {
                            'focus:ring-tab_border_dark': !error,
                            // Padding
                            'px-3': true,
                            'py-1.5': !isFloating && isSm,
                            'py-2': (!isFloating && !isSm) || (isFloating && isSm),
                            'py-3': isFloating && !isSm,

                            // Border colors
                            'border-border_color dark:border-border_color_dark': !error,
                            'hover:border-tab_border_dark': !error && !disabled,
                            'border-red-500': error,

                            // Background
                            'bg-bg_light_main_4/20 dark:bg-bg_dark_1/30': !disabled,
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

                {/* Calendar Icon */}
                <button
                    type="button"
                    onClick={handleIconClick}
                    disabled={disabled}
                    tabIndex={-1}
                    className={classNames(
                        'absolute right-3 top-1/2 -translate-y-1/2',
                        'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300',
                        'transition-colors cursor-pointer',
                        { 'cursor-not-allowed': disabled }
                    )}
                >
                    <CalendarIcon className="w-5 h-5" />
                </button>
            </div>

            {/* Dropdown Calendar */}
            {isOpen && (
                <div className="absolute top-full mt-1.5 left-0 z-50">
                    <Calendar
                        selectedDate={value}
                        onSelect={handleDateSelect}
                        minDate={minDate}
                        maxDate={maxDate}
                    />
                </div>
            )}

            {/* Error Message */}
            {error && (
                <p className="mt-1 text-sm text-red-500">{error}</p>
            )}
        </div>
    );
});

DatePicker.displayName = 'DatePicker';

export default DatePicker;
