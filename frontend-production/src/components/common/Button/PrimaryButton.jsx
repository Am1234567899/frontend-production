import { forwardRef, memo } from 'react';

const LoadingSpinner = ({ variant }) => {
    const spinnerColors = {
        primary: 'border-white',
        secondary: 'border-gray-900 dark:border-gray-100',
        outline: 'border-[var(--color-accent)]',
        outline_2: 'border-[var(--color-accent)]',
        danger: 'border-white',
        ghost: 'border-gray-700 dark:border-gray-300',
    };

    return (
        <svg
            className="animate-spin h-4 w-4"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
        >
            <circle
                className="opacity-25"
                cx="12"
                cy="12"
                r="10"
                stroke="currentColor"
                strokeWidth="4"
            ></circle>
            <path
                className={`opacity-75 ${spinnerColors[variant]}`}
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            ></path>
        </svg>
    );
};

const PrimaryButton = forwardRef(({
    children,
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    disabled = false,
    isLoading = false,
    type = 'button',
    onClick,
    className = '',
    ...props
},
    ref
) => {
    const baseClasses =
        'inline-flex items-center  font-medium rounded-lg transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed ';

    const variantClasses = {
        primary:
            'bg-[var(--color-accent)]/80 hover:bg-[var(--color-accent-hover)] text-white',
        secondary:
            'bg-gray-200 hover:bg-gray-300 dark:bg-dark-100 dark:hover:bg-dark-200 text-gray-900 dark:text-gray-100 focus:ring-gray-500 active:bg-gray-400 dark:active:bg-dark-300',
        outline:
            'border-1 border-border_color dark:border-border_color_dark  text-gray-400',
        outline_2:
            'border border-[var(--color-accent)] text-[var(--color-accent)] hover:bg-[var(--color-accent-light)] dark:hover:bg-[var(--color-accent)]/10',
        danger:
            'bg-red-500 hover:bg-red-600 text-white focus:ring-red-500 active:bg-red-700',
        ghost:
            'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-dark-100 focus:ring-gray-500 active:bg-gray-200 dark:active:bg-dark-200',
    };

    const sizeClasses = {
        sm: 'px-3 py-1 text-sm gap-2',
        md: 'px-4 py-1.5 text-base gap-2',
        lg: 'px-6 py-2.5 text-lg gap-3',
    };

    const widthClass = fullWidth ? 'w-full' : '';
    const isDisabled = disabled || isLoading;

    return (
        <button
            ref={ref}
            type={type}
            onClick={!isDisabled ? onClick : undefined}
            disabled={isDisabled}
            aria-busy={isLoading}
            aria-disabled={isDisabled}
            className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${className} ${isDisabled ? '' : 'cursor-pointer'
                }`}
            {...props}
        >
            {isLoading && (
                <span className="flex items-center">
                    <LoadingSpinner variant={variant} />
                </span>
            )}
            <span className={`w-full flex ${isLoading ? 'opacity-70' : ''}`}>{children}</span>
        </button>
    );
}
);

PrimaryButton.displayName = 'PrimaryButton';
export default memo(PrimaryButton);
