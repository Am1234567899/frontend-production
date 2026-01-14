import { parse, format, isValid } from 'date-fns';

// Supported date formats for parsing user input
const PARSE_FORMATS = [
    'yyyy-MM-dd',   // ISO: 2024-01-15
    'dd/MM/yyyy',   // UK: 15/01/2024
    'MM/dd/yyyy',   // US: 01/15/2024
    'dd-MM-yyyy',   // 15-01-2024
    'MM-dd-yyyy',   // 01-15-2024
    'dd.MM.yyyy',   // European: 15.01.2024
    'yyyy/MM/dd',   // 2024/01/15
];

/**
 * Parse a date string in multiple formats
 * @param {string} input - Date string to parse
 * @returns {Date|null} - Parsed Date object or null if invalid
 */
export const parseMultiFormatDate = (input) => {
    if (!input || typeof input !== 'string') return null;

    const trimmed = input.trim();
    if (!trimmed) return null;

    // Try each format
    for (const formatStr of PARSE_FORMATS) {
        try {
            const parsed = parse(trimmed, formatStr, new Date());
            if (isValid(parsed)) {
                // Sanity check: year should be reasonable (1900-2100)
                const year = parsed.getFullYear();
                if (year >= 1900 && year <= 2100) {
                    return parsed;
                }
            }
        } catch {
            // Continue to next format
        }
    }

    return null;
};

/**
 * Format a Date object to string
 * @param {Date} date - Date to format
 * @param {string} formatStr - Format string (default: 'dd/MM/yyyy')
 * @returns {string} - Formatted date string
 */
export const formatDate = (date, formatStr = 'dd/MM/yyyy') => {
    if (!date || !isValid(date)) return '';
    try {
        return format(date, formatStr);
    } catch {
        return '';
    }
};

/**
 * Check if a Date object is valid
 * @param {Date} date - Date to check
 * @returns {boolean} - True if valid
 */
export const isValidDate = (date) => {
    return date instanceof Date && isValid(date);
};

/**
 * Get days in a month for calendar rendering
 * @param {Date} date - Any date in the target month
 * @returns {Array} - Array of day objects for calendar grid
 */
export const getCalendarDays = (date) => {
    const year = date.getFullYear();
    const month = date.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();

    // Get start day (Monday = 0, Sunday = 6)
    let startDay = firstDay.getDay() - 1;
    if (startDay < 0) startDay = 6;

    // Get days from previous month
    const prevMonth = new Date(year, month, 0);
    const prevMonthDays = prevMonth.getDate();

    const days = [];

    // Previous month days
    for (let i = startDay - 1; i >= 0; i--) {
        days.push({
            day: prevMonthDays - i,
            isCurrentMonth: false,
            date: new Date(year, month - 1, prevMonthDays - i),
        });
    }

    // Current month days
    for (let i = 1; i <= daysInMonth; i++) {
        days.push({
            day: i,
            isCurrentMonth: true,
            date: new Date(year, month, i),
        });
    }

    // Next month days (fill to complete 6 rows = 42 cells)
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
        days.push({
            day: i,
            isCurrentMonth: false,
            date: new Date(year, month + 1, i),
        });
    }

    return days;
};

/**
 * Check if two dates are the same day
 * @param {Date} date1
 * @param {Date} date2
 * @returns {boolean}
 */
export const isSameDay = (date1, date2) => {
    if (!date1 || !date2) return false;
    return (
        date1.getFullYear() === date2.getFullYear() &&
        date1.getMonth() === date2.getMonth() &&
        date1.getDate() === date2.getDate()
    );
};

/**
 * Check if a date is today
 * @param {Date} date
 * @returns {boolean}
 */
export const isToday = (date) => {
    return isSameDay(date, new Date());
};

export const MONTHS = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
];

export const DAYS_OF_WEEK = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
