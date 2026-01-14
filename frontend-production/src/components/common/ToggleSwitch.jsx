import { forwardRef, memo } from 'react';

const ToggleSwitch = forwardRef(({
  checked = false,
  onChange,
  disabled = false,
  size = 'md',
  className = '',
}, ref) => {
  const sizeClasses = {
    sm: { track: 'h-5 w-9', thumb: 'h-3 w-3', translate: 'translate-x-5' },
    md: { track: 'h-6 w-11', thumb: 'h-4 w-4', translate: 'translate-x-6' },
    lg: { track: 'h-7 w-14', thumb: 'h-5 w-5', translate: 'translate-x-8' },
  };

  const { track, thumb, translate } = sizeClasses[size];

  return (
    <button
      ref={ref}
      type="button"
      role="switch"
      aria-checked={checked}
      disabled={disabled}
      onClick={() => !disabled && onChange?.(!checked)}
      className={`
        relative inline-flex ${track} items-center rounded-full
        transition-colors duration-200 ease-in-out
        focus:outline-none
        ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}
        ${checked ? 'bg-primary-500' : 'bg-gray-300 dark:bg-gray-600'}
        ${className}
      `}
    >
      <span
        className={`
          inline-block ${thumb} transform rounded-full bg-white shadow-md
          transition-transform duration-200 ease-in-out
          ${checked ? translate : 'translate-x-1'}
        `}
      />
    </button>
  );
});

ToggleSwitch.displayName = 'ToggleSwitch';
export default memo(ToggleSwitch);
