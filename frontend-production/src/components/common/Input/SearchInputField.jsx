import { Search } from 'lucide-react';
import InputType1 from './InputType1';

export default function SearchInputField({
  value,
  onChange,
  placeholder = 'Search...',
  disabled = false,
  autoFocus = false,
  className = '',
  iconPosition = 'left',
  ...props
}) {
  return (
    <div className={`relative ${className}`}>
      <Search
        className={`absolute z-10 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 ${iconPosition === 'left' ? 'left-4' : 'right-4'
          }`}
      />
      <InputType1
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
        autoFocus={autoFocus}
        inputClassName={iconPosition === 'left' ? 'pl-10' : 'pl-3 pr-10'}
        {...props}
      />
    </div>
  );
}
