import { useState, useRef, forwardRef, useEffect } from 'react';
import { Upload, X } from 'lucide-react';
import classNames from 'classnames';

const ImageUpload = forwardRef(({
    label,
    name,
    value,
    onChange,
    onBlur,
    variant = 'normal',
    size = 'md',
    error = '',
    required = false,
    disabled = false,
    accept = 'image/*',
    className = '',
    ...props
}, ref) => {
    const [isDragging, setIsDragging] = useState(false);
    const [previewUrl, setPreviewUrl] = useState(null);
    const fileInputRef = useRef(null);

    const isFloating = variant === 'floating';
    const isSm = size === 'sm';
    const hasValue = value && (value instanceof File || typeof value === 'string');
    // For file upload, label should always be floated (at top) since there's no text input
    const labelFloated = true;

    // Generate preview URL for the image
    useEffect(() => {
        if (value instanceof File) {
            const url = URL.createObjectURL(value);
            setPreviewUrl(url);
            return () => URL.revokeObjectURL(url);
        } else if (typeof value === 'string' && value) {
            setPreviewUrl(value);
        } else {
            setPreviewUrl(null);
        }
    }, [value]);

    // Get display name for the file
    const getFileName = () => {
        if (!value) return '';
        if (value instanceof File) return value.name;
        if (typeof value === 'string') {
            // If it's a URL, extract filename
            const parts = value.split('/');
            return parts[parts.length - 1] || value;
        }
        return '';
    };

    const handleDragEnter = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!disabled) setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);

        if (disabled) return;

        const files = e.dataTransfer.files;
        if (files && files.length > 0) {
            const file = files[0];
            if (file.type.startsWith('image/')) {
                onChange?.(file);
            }
        }
    };

    const handleFileSelect = (e) => {
        const file = e.target.files?.[0];
        if (file) {
            onChange?.(file);
        }
    };

    const handleClick = () => {
        if (!disabled) {
            fileInputRef.current?.click();
        }
    };

    const handleClear = (e) => {
        e.stopPropagation();
        onChange?.(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleFocus = () => setIsFocused(true);
    const handleBlur = (e) => {
        setIsFocused(false);
        onBlur?.(e);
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

            {/* Upload Container */}
            <div className="relative">
                {/* Floating Label */}
                {isFloating && label && (
                    <label
                        htmlFor={name}
                        className={classNames(
                            'absolute left-3 transition-all duration-200 pointer-events-none z-10 px-1',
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

                {/* Hidden File Input */}
                <input
                    ref={(node) => {
                        fileInputRef.current = node;
                        if (typeof ref === 'function') ref(node);
                        else if (ref) ref.current = node;
                    }}
                    type="file"
                    id={name}
                    name={name}
                    accept={accept}
                    onChange={handleFileSelect}
                    onFocus={handleFocus}
                    onBlur={handleBlur}
                    disabled={disabled}
                    className="hidden"
                    {...props}
                />

                {/* Drop Zone / Upload Area */}
                <div
                    onClick={handleClick}
                    onDragEnter={handleDragEnter}
                    onDragLeave={handleDragLeave}
                    onDragOver={handleDragOver}
                    onDrop={handleDrop}
                    className={classNames(
                        'w-full px-3 rounded-lg border-2 border-dashed',
                        {
                            // Padding based on variant and size
                            'py-1.5': !isFloating && isSm,
                            'py-2': (!isFloating && !isSm) || (isFloating && isSm),
                            'py-3': isFloating && !isSm,
                        },
                        'flex items-center gap-3',
                        'transition-all duration-200',
                        {
                            // Dragging state
                            'border-primary-500 bg-primary-50 dark:bg-primary-900/20': isDragging,
                            // Normal states
                            'border-border_color dark:border-border_color_dark': !isDragging && !error,
                            'hover:border-primary-400 dark:hover:border-primary-400': !disabled && !isDragging && !error,
                            'border-red-500': error,
                            // Background
                            'bg-white dark:bg-dark-100': !disabled && !isDragging,
                            'bg-gray-100 dark:bg-dark-200': disabled,
                            // Cursor
                            'cursor-pointer': !disabled,
                            'cursor-not-allowed opacity-50': disabled,
                        }
                    )}
                >
                    {/* Icon / Preview */}
                    <div className={classNames(
                        'shrink-0 w-12 h-12 rounded-lg flex items-center justify-center overflow-hidden',
                        {
                            'bg-primary-100 dark:bg-primary-900/30 text-primary-500': !error && !previewUrl,
                            'bg-red-100 dark:bg-red-900/30 text-red-500': error && !previewUrl,
                        }
                    )}>
                        {previewUrl ? (
                            <img
                                src={previewUrl}
                                alt="Preview"
                                className="w-full h-full object-cover rounded-lg"
                            />
                        ) : (
                            <Upload className="w-5 h-5" />
                        )}
                    </div>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                        {hasValue ? (
                            <p className="text-sm text-gray-900 dark:text-gray-100 truncate">
                                {getFileName()}
                            </p>
                        ) : (
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                                {isDragging ? 'Drop image here' : 'Click or drag image to upload'}
                            </p>
                        )}
                    </div>

                    {/* Clear Button */}
                    {hasValue && !disabled && (
                        <button
                            type="button"
                            onClick={handleClear}
                            className="shrink-0 p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    )}
                </div>
            </div>

            {/* Error Message */}
            {error && (
                <p className="mt-1 text-sm text-red-500">{error}</p>
            )}
        </div>
    );
});

ImageUpload.displayName = 'ImageUpload';

export default ImageUpload;
