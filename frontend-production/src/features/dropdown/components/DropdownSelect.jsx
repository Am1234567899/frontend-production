import { useState, useRef, useLayoutEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { ChevronDown, X } from 'lucide-react';
import SearchInputField from '../../../components/common/Input/SearchInputField';
import PrimaryButton from '../../../components/common/Button/PrimaryButton';
import classNames from 'classnames';

export default function DropdownSelect({
    label,
    icon: Icon,
    options = [],
    value,
    onChange,
    placeholder = "Search...",
    error,
    required = false,
    disabled = false,
    className = '',
    maxHeight = '300px',
    searchable = true,
    name,
    variant = 'normal',
    size = 'md',
}) {
    const isFloating = variant === 'floating';
    const isSm = size === 'sm';
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState('');
    const [dropdownPosition, setDropdownPosition] = useState({ top: 0, left: 0, width: 0, openAbove: false });
    const dropdownRef = useRef(null);
    const triggerRef = useRef(null);
    const panelRef = useRef(null);

    // Filter options based on search term
    const filteredOptions = options.filter(option =>
        option.label.toLowerCase().includes(searchTerm.toLowerCase())
    );

    // Calculate dropdown position with viewport-aware positioning
    const updatePosition = useCallback(() => {
        if (!triggerRef.current) return;

        const triggerRect = triggerRef.current.getBoundingClientRect();
        const panelHeight = panelRef.current?.offsetHeight || parseInt(maxHeight) || 300;
        const gap = 8;

        const spaceBelow = window.innerHeight - triggerRect.bottom;
        const spaceAbove = triggerRect.top;

        // Open above if: not enough space below AND more space above
        const shouldOpenAbove = spaceBelow < panelHeight + gap && spaceAbove > spaceBelow;

        setDropdownPosition({
            top: shouldOpenAbove
                ? triggerRect.top - panelHeight - gap
                : triggerRect.bottom + gap,
            left: triggerRect.left,
            width: triggerRect.width,
            openAbove: shouldOpenAbove,
        });
    }, [maxHeight]);

    // Single effect to handle all dropdown open state logic
    useLayoutEffect(() => {
        if (!isOpen) return;

        let rafId = null;

        // Initial position calculation (runs synchronously before paint)
        updatePosition();

        const handleScrollOrResize = () => {
            if (rafId) return;
            rafId = requestAnimationFrame(() => {
                rafId = null;
                updatePosition();
            });
        };

        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target) &&
                panelRef.current &&
                !panelRef.current.contains(event.target)
            ) {
                setIsOpen(false);
            }
        };

        // Add all event listeners
        window.addEventListener('scroll', handleScrollOrResize, { capture: true, passive: true });
        window.addEventListener('resize', handleScrollOrResize);
        document.addEventListener('mousedown', handleClickOutside);

        // Cleanup all listeners
        return () => {
            window.removeEventListener('scroll', handleScrollOrResize, { capture: true, passive: true });
            window.removeEventListener('resize', handleScrollOrResize);
            document.removeEventListener('mousedown', handleClickOutside);
            if (rafId) cancelAnimationFrame(rafId);
        };
    }, [isOpen, updatePosition, filteredOptions.length]);

    // Handle option selection
    const handleSelect = (optionValue) => {
        onChange(optionValue);
        setIsOpen(false);
        setSearchTerm('');
    };

    // Get selected option label
    const selectedOption = options.find(opt => opt.value === value);
    const labelFloated = isOpen || value;

    return (
        <div className={`relative ${className}`} ref={dropdownRef}>
            {/* Normal Label */}
            {!isFloating && label && (
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    {label}
                    {required && <span className="text-red-500 ml-1">*</span>}
                </label>
            )}

            {/* Trigger Button */}
            <div ref={triggerRef} className="relative">
                {/* Floating Label */}
                {isFloating && label && (
                    <label
                        className={classNames(
                            'absolute left-3 transition-all duration-200 pointer-events-none px-1 z-10',
                            {
                                'top-0 -translate-y-1/2 text-xs bg-white dark:bg-dark-100': labelFloated,
                                'text-primary-600 dark:text-primary-400': labelFloated && !error,
                                'text-red-500': labelFloated && error,
                                'top-1/2 -translate-y-1/2 text-sm text-gray-500 dark:text-gray-400 bg-transparent': !labelFloated,
                            }
                        )}
                    >
                        {label}
                        {required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                )}
                <PrimaryButton
                    variant="outline"
                    type='button'
                    onClick={() => !disabled && setIsOpen(!isOpen)}
                    disabled={disabled}
                    aria-expanded={isOpen}
                    className={`w-full ${error ? 'border-red-500' : ''} ${isOpen || value ? 'border-dropdown_selected' : ''} ${isFloating ? (isSm ? 'py-2' : 'py-3') : (isSm ? 'py-1.5' : '')}`}
                >
                    <div className='w-full flex items-center justify-between '>
                        <div className="flex items-center gap-3">
                            {Icon && <Icon className="w-5 h-5" />}
                            <span className={!selectedOption && isFloating && isOpen ? 'text-gray-400 dark:text-gray-500' : ''}>
                                {selectedOption?.label || (!isFloating ? placeholder : (isOpen ? placeholder : ''))}
                            </span>
                        </div>
                        <div className="flex items-center gap-2">
                            {value && (
                                <X
                                    className="w-4 h-4 hover:text-red-500"
                                    onClick={(e) => {
                                        e.stopPropagation();
                                        onChange('');
                                    }}
                                />
                            )}
                            <ChevronDown
                                className={`w-5 h-5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                            />
                        </div>
                    </div>

                </PrimaryButton>
            </div>

            {/* Dropdown Panel - Using Portal to render at document.body level */}
            {isOpen && createPortal(
                <div
                    ref={panelRef}
                    className="fixed z-9999 bg-bg_light_main_2 dark:bg-bg_dark_main_2 border border-border_color dark:border-border_color_dark rounded-lg shadow-xl overflow-hidden"
                    role="listbox"
                    style={{
                        top: dropdownPosition.top,
                        left: dropdownPosition.left,
                        width: dropdownPosition.width,
                    }}
                >
                    {/* Search Input */}
                    {searchable && (
                        <div className="border-b border-gray-600 dark:border-gray-600 p-3">
                            <SearchInputField
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                placeholder={placeholder}
                                iconPosition="left"
                                autoFocus
                            />
                        </div>
                    )}

                    {/* Options List */}
                    <div
                        className="overflow-y-auto mb-2"
                        style={{ maxHeight }}
                    >
                        {filteredOptions.length > 0 ? (
                            filteredOptions.map((option, index) => (
                                <div
                                    key={`${option.value}-${index}`}
                                    onClick={() => handleSelect(option.value)}
                                    role="option"
                                    aria-selected={value === option.value}
                                    className={classNames(
                                        'flex items-center px-4 py-2 cursor-pointer transition-colors mx-4 my-1 rounded-md hover:bg-dropdown_row_selected',
                                        {
                                            'bg-dropdown_row_selected text-dropdown_selected': value === option.value,
                                            'text-gray-700 dark:text-gray-200': value !== option.value,
                                        }
                                    )}
                                >
                                    <span>{option.label}</span>
                                </div>
                            ))
                        ) : (
                            <div className="px-4 py-8 text-center text-gray-400">
                                No results found
                            </div>
                        )}
                    </div>
                </div>,
                document.body
            )}

            {/* Error Message */}
            {error && (
                <p className="mt-1 text-sm text-red-500">{error}</p>
            )}

            {/* Hidden input for form submission */}
            {name && (
                <input type="hidden" name={name} value={value || ''} />
            )}
        </div>
    );
}
