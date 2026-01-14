import { memo, useState } from 'react';
import { Check } from 'lucide-react';

const PrimaryCheckbox = ({
  checked = false,
  onChange = () => {},
  disabled = false,
  label = '',
  size = 'md',
  className = '',
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  const iconSizes = {
    sm: 'w-3 h-3',
    md: 'w-3.5 h-3.5',
    lg: 'w-4 h-4',
  };

  const labelSizes = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  const handleChange = (e) => {
    if (!disabled) {
      onChange(e);
    }
  };

  return (
    <label
      className={`inline-flex items-center gap-2 cursor-pointer select-none ${disabled ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="relative">
        <input
          type="checkbox"
          checked={checked}
          onChange={handleChange}
          disabled={disabled}
          className="sr-only"
        />
        <div
          className={`
            ${sizeClasses[size]}
            rounded
            border-2
            transition-all
            duration-200
            flex
            items-center
            justify-center
            bg-white
            dark:bg-dark-100
            ${checked
              ? 'border-primary-500'
              : isHovered && !disabled
                ? 'border-primary-400'
                : 'border-gray-300 dark:border-gray-600'
            }
            ${!disabled && 'hover:border-primary-400'}
          `}
        >
          {checked && (
            <Check
              className={`${iconSizes[size]} text-primary-500`}
              strokeWidth={3}
            />
          )}
        </div>
      </div>
      {label && (
        <span
          className={`
            ${labelSizes[size]}
            text-gray-700
            dark:text-gray-300
            ${disabled ? '' : 'hover:text-gray-900 dark:hover:text-gray-100'}
          `}
        >
          {label}
        </span>
      )}
    </label>
  );
};

export default memo(PrimaryCheckbox);
