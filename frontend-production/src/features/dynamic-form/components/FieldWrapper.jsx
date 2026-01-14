import React from 'react';
import { Info } from 'lucide-react';

/**
 * FieldWrapper - Wraps form fields with label, mandatory indicator, and error display
 *
 * @param {string} label - Field label text
 * @param {ReactNode} children - The input field component
 * @param {boolean} isError - Whether the field has an error
 * @param {boolean} isMandatoryField - Whether the field is required
 * @param {boolean} isOneToOneFields - true = horizontal layout (label left, input right), false = table cell
 * @param {string} inputWidth - Width of the input field
 * @param {number} labelWidth - Width of the label in pixels
 * @param {string} description - Optional description/tooltip text
 * @param {string} className - Additional CSS classes
 */
const FieldWrapper = ({
  label,
  children,
  isError = false,
  isMandatoryField = false,
  isOneToOneFields = true,
  inputWidth = '200px',
  labelWidth = 120,
  description,
  className = '',
}) => {
  // Table cell layout (used in OneToMany/ManyToMany tables)
  if (!isOneToOneFields) {
    return (
      <div className={`flex flex-col w-full ${className}`}>
        {children}
      </div>
    );
  }

  // Horizontal layout for OneToOne fields
  return (
    <div className={`flex items-start gap-2 ${className}`}>
      {/* Label section */}
      <div
        className="flex items-center justify-end shrink-0 pt-2"
        style={{ width: labelWidth ? `${labelWidth}px` : 'auto' }}
      >
        <div className="flex items-center gap-1">
          {/* Description tooltip */}
          {description && (
            <div className="relative group">
              <Info className="w-4 h-4 text-gray-400 cursor-help" />
              <div className="absolute z-50 hidden group-hover:block bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-2 text-xs text-white bg-gray-800 rounded-lg shadow-lg whitespace-nowrap max-w-xs">
                {description}
                <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 border-4 border-transparent border-t-gray-800" />
              </div>
            </div>
          )}

          {/* Label text */}
          <label className="text-sm font-medium text-gray-700 dark:text-gray-300 text-right">
            {label}
          </label>

          {/* Mandatory asterisk */}
          {isMandatoryField && (
            <span className="text-red-500 ml-0.5">*</span>
          )}
        </div>
      </div>

      {/* Input section */}
      <div
        className="flex flex-col"
        style={{ width: inputWidth, minWidth: inputWidth }}
      >
        {children}
      </div>
    </div>
  );
};

export default FieldWrapper;
