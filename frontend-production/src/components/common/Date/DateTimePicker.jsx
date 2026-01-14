import { useState, useRef, useEffect, forwardRef } from 'react';
import { Calendar as CalendarIcon } from 'lucide-react';
import classNames from 'classnames';
import Calendar from './Calendar';
import { formatDate, isValidDate } from './dateUtils';

const DateTimePicker = forwardRef(({
    label,
    name,
    value,
    onChange,
    onBlur,
    placeholder = 'Select date & time',
    variant = 'normal',
    size = 'md',
    displayFormat = 'dd/MM/yyyy HH:mm',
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
    const [hours, setHours] = useState('00');
    const [minutes, setMinutes] = useState('00');
    const dropdownRef = useRef(null);
    const inputRef = useRef(null);

    const isSm = size === 'sm';

    // Sync input value and time with external value
    useEffect(() => {
        if (value && isValidDate(value)) {
            setInputValue(formatDate(value, displayFormat));
            setHours(String(value.getHours()).padStart(2, '0'));
            setMinutes(String(value.getMinutes()).padStart(2, '0'));
        } else if (!value) {
            setInputValue('');
            setHours('00');
            setMinutes('00');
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
        const newValue = e.target.value.replace(/[^0-9\/\-\.\s:]/g, '');
        setInputValue(newValue);
    };

    // Handle input blur
    const handleInputBlur = (e) => {
        setIsFocused(false);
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
        const newDate = new Date(date);
        newDate.setHours(parseInt(hours, 10) || 0);
        newDate.setMinutes(parseInt(minutes, 10) || 0);
        onChange?.(newDate);
        setInputValue(formatDate(newDate, displayFormat));
    };

    // Handle time change
    const handleTimeChange = (type, val) => {
        let newVal = val.replace(/\D/g, '');

        if (type === 'hours') {
            if (parseInt(newVal, 10) > 23) newVal = '23';
            setHours(newVal.padStart(2, '0'));
        } else {
            if (parseInt(newVal, 10) > 59) newVal = '59';
            setMinutes(newVal.padStart(2, '0'));
        }

        // Update the value if we have a date selected
        if (value && isValidDate(value)) {
            const newDate = new Date(value);
            if (type === 'hours') {
                newDate.setHours(parseInt(newVal, 10) || 0);
            } else {
                newDate.setMinutes(parseInt(newVal, 10) || 0);
            }
            onChange?.(newDate);
            setInputValue(formatDate(newDate, displayFormat));
        }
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
                                'top-0 -translate-y-1/2 text-xs px-1 bg-white dark:bg-dark-100 text-primary-600 dark:text-primary-400': labelFloated,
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
                            'border-border_color dark:border-border_color_dark': !error,
                            'hover:border-tab_border_dark': !error && !disabled,
                            'border-red-500': error,
                            'bg-white dark:bg-dark-100': !disabled,
                            'bg-gray-100 dark:bg-dark-200': disabled,
                            'text-gray-900 dark:text-gray-100': !disabled,
                            'text-gray-500 dark:text-gray-500': disabled,
                            'placeholder:text-gray-400 dark:placeholder:text-gray-500': true,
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

            {/* Dropdown Calendar + Time */}
            {isOpen && (
                <div className="absolute top-full mt-1.5 left-0 z-50">
                    <div className="bg-white dark:bg-dark-100 rounded-lg shadow-lg border border-border_color dark:border-border_color_dark overflow-hidden">
                        <Calendar
                            selectedDate={value}
                            onSelect={handleDateSelect}
                            minDate={minDate}
                            maxDate={maxDate}
                        />

                        {/* Time Picker */}
                        <div className="px-4 py-3 border-t border-border_color dark:border-border_color_dark">
                            <div className="flex items-center justify-center gap-2">
                                <span className="text-sm text-gray-600 dark:text-gray-400">Time:</span>
                                <input
                                    type="text"
                                    value={hours}
                                    onChange={(e) => handleTimeChange('hours', e.target.value)}
                                    maxLength={2}
                                    className="w-12 px-2 py-1 text-center text-sm border border-border_color dark:border-border_color_dark rounded bg-white dark:bg-dark-200 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-primary-500"
                                    placeholder="HH"
                                />
                                <span className="text-gray-600 dark:text-gray-400">:</span>
                                <input
                                    type="text"
                                    value={minutes}
                                    onChange={(e) => handleTimeChange('minutes', e.target.value)}
                                    maxLength={2}
                                    className="w-12 px-2 py-1 text-center text-sm border border-border_color dark:border-border_color_dark rounded bg-white dark:bg-dark-200 text-gray-900 dark:text-gray-100 focus:outline-none focus:border-primary-500"
                                    placeholder="MM"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Error Message */}
            {error && (
                <p className="mt-1 text-sm text-red-500">{error}</p>
            )}
        </div>
    );
});

DateTimePicker.displayName = 'DateTimePicker';

export default DateTimePicker;
