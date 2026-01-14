import { useState, useMemo, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { getCalendarDays, isSameDay, isToday, MONTHS, DAYS_OF_WEEK } from './dateUtils';

export default function Calendar({
    selectedDate,
    onSelect,
    minDate,
    maxDate,
    // Range selection props
    rangeStart,
    rangeEnd,
    isRangeMode = false,
}) {
    const [viewDate, setViewDate] = useState(() => {
        return selectedDate instanceof Date ? selectedDate : new Date();
    });

    // Sync viewDate when selectedDate changes (only if month/year differs)
    useEffect(() => {
        if (selectedDate instanceof Date) {
            const newMonth = selectedDate.getMonth();
            const newYear = selectedDate.getFullYear();
            if (viewDate.getMonth() !== newMonth || viewDate.getFullYear() !== newYear) {
                setViewDate(new Date(newYear, newMonth, 1));
            }
        }
    }, [selectedDate]); // viewDate intentionally excluded to prevent loops

    const days = useMemo(() => getCalendarDays(viewDate), [viewDate]);

    const prevYear = () => {
        setViewDate(new Date(viewDate.getFullYear() - 1, viewDate.getMonth(), 1));
    };

    const nextYear = () => {
        setViewDate(new Date(viewDate.getFullYear() + 1, viewDate.getMonth(), 1));
    };

    const prevMonth = () => {
        setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1));
    };

    const nextMonth = () => {
        setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1));
    };

    const handleDayClick = (dayObj) => {
        if (isDateDisabled(dayObj.date)) return;
        onSelect(dayObj.date);
    };

    const isDateDisabled = (date) => {
        if (minDate && date < minDate) return true;
        if (maxDate && date > maxDate) return true;
        return false;
    };

    return (
        <div className="p-4 bg-bg_light_main_2 dark:bg-bg_dark_main_2 rounded-lg shadow-xl border border-border_color dark:border-border_color_dark min-w-[280px]">
            {/* Header Navigation */}
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1">
                    <button
                        type="button"
                        onClick={prevYear}
                        className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-200 text-gray-500 dark:text-gray-400 transition-colors"
                        aria-label="Previous year"
                    >
                        <ChevronsLeft className="w-4 h-4" />
                    </button>
                    <button
                        type="button"
                        onClick={prevMonth}
                        className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-200 text-gray-500 dark:text-gray-400 transition-colors"
                        aria-label="Previous month"
                    >
                        <ChevronLeft className="w-4 h-4" />
                    </button>
                </div>

                <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                    {MONTHS[viewDate.getMonth()]} {viewDate.getFullYear()}
                </span>

                <div className="flex items-center gap-1">
                    <button
                        type="button"
                        onClick={nextMonth}
                        className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-200 text-gray-500 dark:text-gray-400 transition-colors"
                        aria-label="Next month"
                    >
                        <ChevronRight className="w-4 h-4" />
                    </button>
                    <button
                        type="button"
                        onClick={nextYear}
                        className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-200 text-gray-500 dark:text-gray-400 transition-colors"
                        aria-label="Next year"
                    >
                        <ChevronsRight className="w-4 h-4" />
                    </button>
                </div>
            </div>

            {/* Days of Week Header */}
            <div className="grid grid-cols-7 gap-1 mb-2">
                {DAYS_OF_WEEK.map((day) => (
                    <div
                        key={day}
                        className="text-center text-xs font-medium text-gray-400 dark:text-gray-500 py-1"
                    >
                        {day}
                    </div>
                ))}
            </div>

            {/* Calendar Grid */}
            <div className="grid grid-cols-7 gap-1">
                {days.map((dayObj, index) => {
                    const isSelected = selectedDate && isSameDay(dayObj.date, selectedDate);
                    const isTodayDate = isToday(dayObj.date);
                    const isDisabled = isDateDisabled(dayObj.date);

                    // Range highlighting
                    const isRangeStart = isRangeMode && rangeStart && isSameDay(dayObj.date, rangeStart);
                    const isRangeEnd = isRangeMode && rangeEnd && isSameDay(dayObj.date, rangeEnd);
                    const isInRange = isRangeMode && rangeStart && rangeEnd &&
                        dayObj.date > rangeStart && dayObj.date < rangeEnd;

                    return (
                        <button
                            type="button"
                            key={index}
                            onClick={() => handleDayClick(dayObj)}
                            disabled={isDisabled}
                            className={`
                                aspect-square flex items-center justify-center text-sm rounded-lg transition-colors
                                ${isRangeStart || isRangeEnd
                                    ? 'bg-datepicker_selected text-white font-medium'
                                    : isInRange
                                        ? 'bg-datepicker_selected/20 text-gray-900 dark:text-gray-100'
                                        : isSelected
                                            ? 'bg-datepicker_selected text-white font-medium'
                                            : isTodayDate
                                                ? 'bg-gray-100 dark:bg-dark-200 text-gray-900 dark:text-gray-100 font-medium'
                                                : dayObj.isCurrentMonth
                                                    ? 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-200'
                                                    : 'text-gray-300 dark:text-gray-600 hover:bg-gray-50 dark:hover:bg-dark-300'
                                }
                                ${isDisabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
                            `}
                        >
                            {dayObj.day}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
