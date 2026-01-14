import { useState, forwardRef } from 'react';
import { Eye } from 'lucide-react';
import classNames from 'classnames';
import JsonEditorModal from './JsonEditorModal';

const JsonInput = forwardRef(({
    label,
    name,
    value,
    onChange,
    variant = 'normal',
    size = 'md',
    error = '',
    required = false,
    disabled = false,
    className = '',
    ...props
}, ref) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const isFloating = variant === 'floating';
    const isSm = size === 'sm';

    // Check if value has data
    const hasValue = value && typeof value === 'object' && Object.keys(value).length > 0;

    // Float label only when there's data
    const labelFloated = hasValue;

    const handleOpenModal = () => {
        if (!disabled) {
            setIsModalOpen(true);
        }
    };

    const handleModalSave = (newValue) => {
        onChange?.(newValue);
    };

    return (
        <div className={classNames('w-full', className)}>
            {/* Normal Label */}
            {!isFloating && label && (
                <label
                    htmlFor={name}
                    className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2"
                >
                    {/* {label} */}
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
                            'absolute left-3 transition-all duration-200 pointer-events-none px-1',
                            {
                                'top-0 -translate-y-1/2 text-xs bg-white dark:bg-dark-100': labelFloated,
                                'text-primary-600 dark:text-primary-400': labelFloated && !error,
                                'text-red-500': labelFloated && error,
                                'top-4 text-sm text-gray-500 dark:text-gray-400 bg-transparent': !labelFloated,
                            }
                        )}
                    >
                        {label}
                        {required && <span className="text-red-500 ml-1">*</span>}
                    </label>
                )}

                {/* Button-like Field */}
                <div
                    ref={ref}
                    id={name}
                    onClick={handleOpenModal}
                    className={classNames(
                        'w-full pl-3 pr-12 rounded-lg border flex items-center min-h-[42px]',
                        'transition-all duration-200',
                        {
                            'py-1.5': !isFloating && isSm,
                            'py-2': (!isFloating && !isSm) || (isFloating && isSm),
                            'py-3': isFloating && !isSm,
                            'border-border_color dark:border-border_color_dark': !error && !hasValue,
                            'border-tab_border_dark': hasValue && !error && !disabled,
                            'hover:border-tab_border_dark': !error && !disabled,
                            'border-red-500': error,
                            'bg-white dark:bg-dark-100': !disabled,
                            'bg-gray-100 dark:bg-dark-200': disabled,
                            'cursor-pointer': !disabled,
                            'cursor-not-allowed': disabled,
                        }
                    )}
                >
                    <span className={classNames(
                        'text-sm',
                        {
                            'text-gray-600 dark:text-gray-400': !disabled && hasValue,
                            'text-gray-400 dark:text-gray-500 p-3': disabled || !hasValue,
                        }
                    )}>
                        {hasValue ? 'Edit' : ''}
                    </span>
                </div>

                {/* Eye Button */}
                <button
                    type="button"
                    onClick={handleOpenModal}
                    disabled={disabled}
                    className={classNames(
                        'absolute right-3 top-1/2 -translate-y-1/2',
                        'flex items-center justify-center',
                        'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300',
                        'transition-colors',
                        {
                            'cursor-pointer': !disabled,
                            'cursor-not-allowed opacity-50': disabled,
                        }
                    )}
                >
                    <Eye className="w-5 h-5" />
                </button>
            </div>

            {/* Error Message */}
            {error && (
                <p className="mt-1 text-sm text-red-500">{error}</p>
            )}

            {/* Modal */}
            <JsonEditorModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                value={value}
                onChange={handleModalSave}
                title={`Edit ${label || 'JSON'}`}
            />
        </div>
    );
});

JsonInput.displayName = 'JsonInput';

export default JsonInput;
