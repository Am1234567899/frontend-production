import { useState, useEffect, useMemo } from 'react';
import { Check, X } from 'lucide-react';
import {
  generatePatternString,
  parsePatternString,
  validatePattern,
} from '../utils/filterConstants';

/**
 * CriteriaPattern - Displays and allows editing of the filter criteria pattern
 * Shows pattern like "(1 AND 2)" with "Edit Pattern" link
 * Edit mode shows input with save/cancel buttons
 */
const CriteriaPattern = ({
  criteria = [],
  patternString = '',
  onPatternChange,
  disabled = false,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState('');
  const [error, setError] = useState('');

  // Generate current pattern from criteria
  const currentPattern = useMemo(() => {
    return patternString || generatePatternString(criteria);
  }, [criteria, patternString]);

  // Update edit value when pattern changes
  useEffect(() => {
    if (!isEditing) {
      setEditValue(currentPattern);
    }
  }, [currentPattern, isEditing]);

  // Handle edit button click
  const handleEditClick = () => {
    setEditValue(currentPattern);
    setError('');
    setIsEditing(true);
  };

  // Handle cancel button click
  const handleCancel = () => {
    setEditValue(currentPattern);
    setError('');
    setIsEditing(false);
  };

  // Handle save button click
  const handleSave = () => {
    const rowCount = criteria.length;

    // Validate the pattern
    if (!validatePattern(editValue, rowCount)) {
      setError(`Invalid pattern. Use numbers 1-${rowCount} with AND/OR operators.`);
      return;
    }

    // Parse operators from the pattern
    const operators = parsePatternString(editValue, rowCount);

    if (operators && onPatternChange) {
      onPatternChange(operators, editValue);
    }

    setError('');
    setIsEditing(false);
  };

  // Handle input change
  const handleInputChange = (e) => {
    setEditValue(e.target.value);
    if (error) setError('');
  };

  // Handle enter key press
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  // Don't show if only one row
  if (criteria.length < 2) {
    return null;
  }

  return (
    <div className="flex items-center gap-3 px-2 py-2">
      <span className="text-sm font-bold text-gray-800 dark:text-gray-200 whitespace-nowrap">
        Criteria Pattern
      </span>

      {isEditing ? (
        // Edit Mode
        <div className="flex items-center gap-2">
          <input
            type="text"
            value={editValue}
            onChange={handleInputChange}
            onKeyDown={handleKeyDown}
            disabled={disabled}
            autoFocus
            className="w-64 px-3 py-1.5 text-sm border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-dark-200 text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
            placeholder="e.g., ((1 AND 2) OR 3)"
          />
          {/* Save Button */}
          <button
            type="button"
            onClick={handleSave}
            disabled={disabled}
            className="w-7 h-7 flex items-center justify-center rounded-full text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            title="Save"
          >
            <Check className="w-5 h-5" />
          </button>
          {/* Cancel Button */}
          <button
            type="button"
            onClick={handleCancel}
            disabled={disabled}
            className="w-7 h-7 flex items-center justify-center rounded-full text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
            title="Cancel"
          >
            <X className="w-5 h-5" />
          </button>
          {/* Error Message */}
          {error && (
            <span className="text-xs text-red-500">{error}</span>
          )}
        </div>
      ) : (
        // Display Mode
        <>
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {currentPattern}
          </span>
          <button
            type="button"
            onClick={handleEditClick}
            disabled={disabled}
            className="text-sm font-medium text-primary-600 dark:text-primary-400 hover:text-primary-700 dark:hover:text-primary-300 hover:underline cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Edit Pattern
          </button>
        </>
      )}
    </div>
  );
};

export default CriteriaPattern;
