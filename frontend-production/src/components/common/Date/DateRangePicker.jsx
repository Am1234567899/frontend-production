import { useState, useRef, useEffect, forwardRef } from 'react';
import { createPortal } from 'react-dom';
import { Calendar as CalendarIcon } from 'lucide-react';
import classNames from 'classnames';
import Calendar from './Calendar';
import { parseMultiFormatDate, formatDate, isValidDate } from './dateUtils';

const DateRangePicker = forwardRef(({
    value,
    value2,
    onChange,
    placeholder = 'Select Date Range',
    displayFormat = 'dd/MM/yyyy',
    disabled = false,
    className = '',
    ...props
}, ref) => {
    const [isOpen, setIsOpen] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [selectionStep, setSelectionStep] = useState('start'); // 'start' | 'end'
    const [tempStartDate, setTempStartDate] = useState(null);
    const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0 });
    const dropdownRef = useRef(null);
    const calendarRef = useRef(null);
    const inputRef = useRef(null);

    // Parse value strings to Date objects
    const startDate = value ? parseMultiFormatDate(value) : null;
    const endDate = value2 ? parseMultiFormatDate(value2) : null;

    // Sync input value with external values
    useEffect(() => {
        if (startDate && endDate) {
            setInputValue(`${formatDate(startDate, displayFormat)} - ${formatDate(endDate, displayFormat)}`);
        } else if (startDate) {
            setInputValue(formatDate(startDate, displayFormat));
        } else {
            setInputValue('');
        }
    }, [value, value2, displayFormat, startDate, endDate]);

    // Click outside handler
    useEffect(() => {
        const handleClickOutside = (event) => {
            const isOutsideInput = dropdownRef.current && !dropdownRef.current.contains(event.target);
            const isOutsideCalendar = calendarRef.current && !calendarRef.current.contains(event.target);

            if (isOutsideInput && isOutsideCalendar) {
                setIsOpen(false);
                // Reset selection if not complete
                if (selectionStep === 'end') {
                    setSelectionStep('start');
                    setTempStartDate(null);
                }
            }
        };

        if (isOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            return () => document.removeEventListener('mousedown', handleClickOutside);
        }
    }, [isOpen, selectionStep]);

    // Keyboard handler
    const handleKeyDown = (e) => {
        if (disabled) return;

        if (e.key === 'Escape') {
            setIsOpen(false);
            setSelectionStep('start');
            setTempStartDate(null);
            inputRef.current?.blur();
        }
    };

    // Handle input change (typing)
    const handleInputChange = (e) => {
        const newValue = e.target.value;
        setInputValue(newValue);

        // Try to parse range format: "DD/MM/YYYY - DD/MM/YYYY"
        const parts = newValue.split(' - ');
        if (parts.length === 2) {
            const start = parseMultiFormatDate(parts[0].trim());
            const end = parseMultiFormatDate(parts[1].trim());
            if (start && end && start <= end) {
                onChange?.(formatDate(start, 'yyyy-MM-dd'), formatDate(end, 'yyyy-MM-dd'));
            }
        }
    };

    // Calculate dropdown position
    const updateDropdownPosition = () => {
        const rect = inputRef.current?.getBoundingClientRect();
        if (rect) {
            setDropdownPosition({
                top: rect.bottom + 6,
                left: rect.left,
            });
        }
    };

    // Handle input focus
    const handleInputFocus = () => {
        if (!disabled) {
            updateDropdownPosition();
            setIsOpen(true);
        }
    };

    // Handle calendar icon click
    const handleIconClick = () => {
        if (!disabled) {
            if (isOpen) {
                setIsOpen(false);
                setSelectionStep('start');
                setTempStartDate(null);
            } else {
                updateDropdownPosition();
                setIsOpen(true);
                inputRef.current?.focus();
            }
        }
    };

    // Handle date selection from calendar
    const handleDateSelect = (date) => {
        if (selectionStep === 'start') {
            // First click - set start date
            setTempStartDate(date);
            setSelectionStep('end');
        } else {
            // Second click - set end date
            let start = tempStartDate;
            let end = date;

            // Ensure start <= end
            if (start > end) {
                [start, end] = [end, start];
            }

            onChange?.(formatDate(start, 'yyyy-MM-dd'), formatDate(end, 'yyyy-MM-dd'));
            setIsOpen(false);
            setSelectionStep('start');
            setTempStartDate(null);
        }
    };

    // Get the range dates for calendar highlighting
    const getRangeForCalendar = () => {
        if (selectionStep === 'end' && tempStartDate) {
            // During selection, show temp start
            return { rangeStart: tempStartDate, rangeEnd: null };
        }
        if (startDate && endDate) {
            return { rangeStart: startDate, rangeEnd: endDate };
        }
        return { rangeStart: null, rangeEnd: null };
    };

    const { rangeStart, rangeEnd } = getRangeForCalendar();

    return (
        <div
            className={classNames('relative flex-1', className)}
            ref={dropdownRef}
        >
            {/* Input Container */}
            <div className="relative">
                {/* Input Field */}
                <input
                    ref={(node) => {
                        inputRef.current = node;
                        if (typeof ref === 'function') ref(node);
                        else if (ref) ref.current = node;
                    }}
                    type="text"
                    value={inputValue}
                    onChange={handleInputChange}
                    onFocus={handleInputFocus}
                    onKeyDown={handleKeyDown}
                    placeholder={placeholder}
                    disabled={disabled}
                    autoComplete="off"
                    className={classNames(
                        'w-full pr-10 rounded-lg border',
                        'focus:outline-none',
                        'transition-all duration-200',
                        'px-3 py-2',
                        {
                            'focus:ring-tab_border_dark': true,
                            'border-border_color dark:border-border_color_dark': true,
                            'hover:border-tab_border_dark': !disabled,
                            'bg-bg_light_main_4/20 dark:bg-bg_dark_1/30': !disabled,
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

            {/* Dropdown Calendar - rendered via portal to avoid modal clipping */}
            {isOpen && createPortal(
                <div
                    ref={calendarRef}
                    style={{
                        position: 'fixed',
                        top: dropdownPosition.top,
                        left: dropdownPosition.left,
                        zIndex: 9999,
                    }}
                >
                    <div className="bg-bg_light_main_2 dark:bg-bg_dark_main_2 rounded-lg shadow-xl border border-border_color dark:border-border_color_dark p-2">
                        {/* Selection hint */}
                        <div className="text-xs text-gray-500 dark:text-gray-400 mb-2 px-2">
                            {selectionStep === 'start'
                                ? 'Select start date'
                                : 'Select end date'}
                        </div>
                        <Calendar
                            selectedDate={selectionStep === 'start' ? startDate : endDate}
                            onSelect={handleDateSelect}
                            rangeStart={rangeStart}
                            rangeEnd={rangeEnd}
                            isRangeMode={true}
                        />
                    </div>
                </div>,
                document.body
            )}
        </div>
    );
});

DateRangePicker.displayName = 'DateRangePicker';

export default DateRangePicker;
