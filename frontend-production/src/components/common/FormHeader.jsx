import { useState, useRef, useEffect } from 'react';
import { X, ChevronDown, Settings2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import classNames from 'classnames';
import ToggleSwitch from './ToggleSwitch';
import PrimaryButton from './Button/PrimaryButton';
import { CommentsHistory } from '../../features/comment-history';

const FormHeader = ({
    title,
    subtitle,
    onClose,
    statusFields = [],
    values = {},
    setFieldValue,
    id,
    isEditing = false,
    created_by_detail,
    className = '',
}) => {
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);
    const dropdownRef = useRef(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsDropdownOpen(false);
            }
        };

        if (isDropdownOpen) {
            document.addEventListener('mousedown', handleClickOutside);
            return () => document.removeEventListener('mousedown', handleClickOutside);
        }
    }, [isDropdownOpen]);

    const hasControls = statusFields.length > 0;

    // Helper to get status label for a boolean field
    const getStatusLabel = (field, value) => {
        const name = field.name || field.fieldName || '';
        if (name.includes('active')) return value ? 'Active' : 'Inactive';
        if (name.includes('lock')) return value ? 'Locked' : 'UnLocked';
        if (name.includes('approv')) return value ? 'Approved' : 'Pending';
        return value ? 'Yes' : 'No';
    };

    return (
        <div className={classNames('relative', className)}>
            <div className="flex items-center justify-between gap-4 pb-4 mb-4 border-b border-border_color dark:border-border_color_dark">
                {/* Left - Title */}
                <div className="flex-1 min-w-0">
                    <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100 truncate">
                        {title}
                    </h1>
                    {subtitle && (
                        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 truncate">
                            {subtitle}
                        </p>
                    )}
                </div>

                {/* Right - Controls & Close */}
                <div className="flex items-center gap-3 shrink-0">
                    {/* Controls Button */}
                    {hasControls && (
                        <div ref={dropdownRef} className="relative">
                            <PrimaryButton
                                type="button"
                                variant="outline_2"
                                size='sm'
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                            >
                                <span className="flex items-center gap-2">
                                    <Settings2 className="w-4 h-4" />
                                    Status
                                    <motion.span
                                        animate={{ rotate: isDropdownOpen ? 180 : 0 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <ChevronDown className="w-4 h-4" />
                                    </motion.span>
                                </span>
                            </PrimaryButton>

                            {/* Dropdown */}
                            <AnimatePresence>
                                {isDropdownOpen && (
                                    <motion.div
                                        initial={{ opacity: 0, y: -10, scale: 0.95 }}
                                        animate={{ opacity: 1, y: 0, scale: 1 }}
                                        exit={{ opacity: 0, y: -10, scale: 0.95 }}
                                        transition={{
                                            type: 'spring',
                                            damping: 25,
                                            stiffness: 300,
                                        }}
                                        className={classNames(
                                            'absolute right-0 top-full mt-2 z-50',
                                            'bg-white dark:bg-dark-100 rounded-lg shadow-lg',
                                            'border border-border_color dark:border-border_color_dark',
                                            'p-4 min-w-[220px]'
                                        )}
                                    >
                                        <div className="space-y-4">
                                            {statusFields.map((field) => {
                                                const fieldName = field.name || field.fieldName;
                                                const fieldValue = values[fieldName] || false;
                                                const statusLabel = getStatusLabel(field, fieldValue);

                                                return (
                                                    <div
                                                        key={fieldName}
                                                        className="flex items-center justify-between gap-4"
                                                    >
                                                        <div className="flex items-center gap-2">
                                                            <ToggleSwitch
                                                                checked={fieldValue}
                                                                onChange={(newValue) => setFieldValue(fieldName, newValue)}
                                                            />
                                                            <span className={classNames(
                                                                'text-sm font-medium min-w-[70px]',
                                                                fieldValue
                                                                    ? 'text-green-600 dark:text-green-400'
                                                                    : 'text-gray-500 dark:text-gray-400'
                                                            )}>
                                                                {statusLabel}
                                                            </span>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    )}

                    {/* Comments History - only in edit mode */}
                    {isEditing && id && (
                        <CommentsHistory
                            id={id}
                            created_by_detail={created_by_detail}
                        />
                    )}

                    {/* Close Button */}
                    {onClose && (
                        <button
                            type="button"
                            onClick={onClose}
                            className={classNames(
                                'p-2 rounded-lg',
                                'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300',
                                'hover:bg-gray-100 dark:hover:bg-dark-200',
                                'transition-colors cursor-pointer'
                            )}
                            aria-label="Close"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default FormHeader;
