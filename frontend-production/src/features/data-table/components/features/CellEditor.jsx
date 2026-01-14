import { useState, useEffect, useRef } from 'react';
import { Check, X } from 'lucide-react';

/**
 * Inline cell editor component
 */
const CellEditor = ({
  value: initialValue,
  row,
  column,
  table,
  onSave,
  onCancel,
  type = 'text',
  options = [],
  validate,
}) => {
  const [value, setValue] = useState(initialValue);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  // Focus input on mount
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
      if (type === 'text' || type === 'number') {
        inputRef.current.select();
      }
    }
  }, [type]);

  // Handle save
  const handleSave = () => {
    if (validate) {
      const validationError = validate(value, row.original);
      if (validationError) {
        setError(validationError);
        return;
      }
    }
    onSave(value);
  };

  // Handle cancel
  const handleCancel = () => {
    onCancel();
  };

  // Handle keyboard events
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      handleCancel();
    }
  };

  // Handle blur
  const handleBlur = (e) => {
    // Don't cancel if clicking save/cancel buttons
    if (e.relatedTarget?.dataset?.action) {
      return;
    }
    handleSave();
  };

  // Render input based on type
  const renderInput = () => {
    const baseClasses =
      'w-full px-2 py-1 text-sm border-2 rounded focus:outline-none transition-colors';
    const normalClasses = `${baseClasses} border-primary-500 bg-white dark:bg-dark-100 text-gray-900 dark:text-gray-100`;
    const errorClasses = `${baseClasses} border-red-500 bg-red-50 dark:bg-red-900/20 text-gray-900 dark:text-gray-100`;

    switch (type) {
      case 'number':
        return (
          <input
            ref={inputRef}
            type="number"
            value={value ?? ''}
            onChange={(e) => {
              setValue(e.target.valueAsNumber || null);
              setError(null);
            }}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            className={error ? errorClasses : normalClasses}
          />
        );

      case 'date':
        return (
          <input
            ref={inputRef}
            type="date"
            value={value ?? ''}
            onChange={(e) => {
              setValue(e.target.value);
              setError(null);
            }}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            className={error ? errorClasses : normalClasses}
          />
        );

      case 'select':
        return (
          <select
            ref={inputRef}
            value={value ?? ''}
            onChange={(e) => {
              setValue(e.target.value);
              setError(null);
              // Auto-save on select change
              setTimeout(() => handleSave(), 0);
            }}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            className={error ? errorClasses : normalClasses}
          >
            <option value="">Select...</option>
            {options.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        );

      case 'textarea':
        return (
          <textarea
            ref={inputRef}
            value={value ?? ''}
            onChange={(e) => {
              setValue(e.target.value);
              setError(null);
            }}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                handleCancel();
              }
            }}
            onBlur={handleBlur}
            rows={3}
            className={error ? errorClasses : normalClasses}
          />
        );

      case 'text':
      default:
        return (
          <input
            ref={inputRef}
            type="text"
            value={value ?? ''}
            onChange={(e) => {
              setValue(e.target.value);
              setError(null);
            }}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            className={error ? errorClasses : normalClasses}
          />
        );
    }
  };

  return (
    <div className="relative">
      <div className="flex items-center gap-1">
        {renderInput()}
        <button
          data-action="save"
          onClick={handleSave}
          className="p-1 text-green-600 hover:text-green-700 dark:text-green-400 dark:hover:text-green-300"
          title="Save (Enter)"
        >
          <Check className="w-4 h-4" />
        </button>
        <button
          data-action="cancel"
          onClick={handleCancel}
          className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
          title="Cancel (Escape)"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      {error && (
        <p className="absolute top-full left-0 mt-1 text-xs text-red-500">
          {error}
        </p>
      )}
    </div>
  );
};

export default CellEditor;
