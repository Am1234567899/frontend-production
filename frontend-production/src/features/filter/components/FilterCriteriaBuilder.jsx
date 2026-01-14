import { useState, useCallback, useMemo } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Plus } from 'lucide-react';
import FilterRow from './FilterRow';
import LogicToggle from './LogicToggle';
import CriteriaPattern from './CriteriaPattern';
import { createEmptyFilterRow, buildFilterPayload } from '../utils/filterConstants';
import { setFilterState as setFilterStateRedux, clearFilterState, selectFilterState } from '../../../store/slices/filterSlice';

/**
 * FilterCriteriaBuilder - Main filter criteria builder component
 * Manages multiple filter rows with AND/OR logic
 */
const FilterCriteriaBuilder = ({
  columns = [],
  initialCriteria = null,
  onApply,
  onReset,
  disabled = false,
}) => {
  const dispatch = useDispatch();
  const persistedFilterState = useSelector(selectFilterState);

  // Initialize state from Redux persisted state, then initialCriteria prop, or create empty
  const [filterState, setFilterState] = useState(() => {
    // First priority: Redux persisted state (if criteria exists)
    if (persistedFilterState.criteria && persistedFilterState.criteria.length > 0) {
      return {
        criteria: persistedFilterState.criteria,
        patternString: persistedFilterState.patternString || '',
      };
    }
    // Second priority: initialCriteria prop
    if (initialCriteria) {
      return initialCriteria;
    }
    // Default: create empty row
    return {
      criteria: [createEmptyFilterRow()],
      patternString: '', // Custom pattern string (empty = auto-generated)
    };
  });

  const { criteria, patternString } = filterState;

  // Handle logic toggle for a specific row (AND/OR)
  const handleLogicChange = useCallback((rowIndex, newLogic) => {
    setFilterState(prev => ({
      ...prev,
      criteria: prev.criteria.map((row, index) =>
        index === rowIndex ? { ...row, logicWithNext: newLogic } : row
      ),
      patternString: '', // Clear custom pattern when logic changes via toggle
    }));
  }, []);

  // Handle pattern change from CriteriaPattern component
  const handlePatternChange = useCallback((operators, newPatternString) => {
    setFilterState(prev => ({
      ...prev,
      criteria: prev.criteria.map((row, index) => ({
        ...row,
        logicWithNext: operators[index] || row.logicWithNext,
      })),
      patternString: newPatternString,
    }));
  }, []);

  // Handle row change
  const handleRowChange = useCallback((rowId, newData) => {
    setFilterState(prev => ({
      ...prev,
      criteria: prev.criteria.map(row =>
        row.id === rowId ? newData : row
      ),
    }));
  }, []);

  // Handle row removal
  const handleRowRemove = useCallback((rowId) => {
    setFilterState(prev => {
      const newCriteria = prev.criteria.filter(row => row.id !== rowId);
      // Ensure at least one row remains
      if (newCriteria.length === 0) {
        newCriteria.push(createEmptyFilterRow());
      }
      return {
        ...prev,
        criteria: newCriteria,
        patternString: '', // Clear custom pattern when rows change
      };
    });
  }, []);

  // Handle add row
  const handleAddRow = useCallback(() => {
    setFilterState(prev => ({
      ...prev,
      criteria: [...prev.criteria, createEmptyFilterRow()],
      patternString: '', // Clear custom pattern when rows change
    }));
  }, []);

  // Handle apply filter
  const handleApply = useCallback(() => {
    const payload = buildFilterPayload(filterState);
    console.log('=== Filter Criteria Applied ===');
    console.log('Filter State:', filterState);
    console.log('API Payload:', payload);
    console.log('===============================');
    // Persist filter state to Redux so it's available when modal reopens
    dispatch(setFilterStateRedux(filterState));
    if (onApply) {
      onApply(payload);
    }
  }, [filterState, onApply, dispatch]);

  // Handle reset filter
  const handleReset = useCallback(() => {
    const resetState = {
      criteria: [createEmptyFilterRow()],
      patternString: '',
    };
    setFilterState(resetState);
    // Clear Redux state so filter is cleared when modal reopens
    dispatch(clearFilterState());
    console.log('=== Filter Criteria Reset ===');
    if (onReset) {
      onReset();
    }
  }, [onReset, dispatch]);

  // Check if any valid filter criteria exists
  const hasValidCriteria = useMemo(() => {
    return criteria.some(row => row.column && row.expression);
  }, [criteria]);

  return (
    <div className="space-y-2">
      {/* Header */}
      <div className="flex items-center gap-3 px-2 py-2 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide border-b border-gray-200 dark:border-gray-700">
        <div className="w-8 text-center">S.No</div>
        <div className="flex-1 min-w-[180px]">Column</div>
        <div className="flex-1 min-w-[150px]">Expression</div>
        <div className="flex-1 min-w-[150px]">Value</div>
        <div className="w-8" />
      </div>

      {/* Filter Rows */}
      <div className="space-y-0">
        {criteria.map((row, index) => (
          <div key={row.id}>
            {/* Logic Toggle (between rows) */}
            {index > 0 && (
              <LogicToggle
                value={criteria[index - 1].logicWithNext}
                onChange={(newLogic) => handleLogicChange(index - 1, newLogic)}
                disabled={disabled}
              />
            )}

            {/* Filter Row */}
            <FilterRow
              rowNumber={index + 1}
              data={row}
              columns={columns}
              onChange={(newData) => handleRowChange(row.id, newData)}
              onRemove={() => handleRowRemove(row.id)}
              showRemove={criteria.length > 1}
              disabled={disabled}
            />
          </div>
        ))}
      </div>

      {/* Add Row Button */}
      <div className="flex items-center pt-2">
        <div className="w-8" /> {/* Spacer for alignment */}
        <button
          type="button"
          onClick={handleAddRow}
          disabled={disabled}
          className="inline-flex items-center gap-2 px-3 py-1.5 text-sm font-medium text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-lg transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus className="w-4 h-4" />
          <span>Add Row</span>
        </button>
      </div>

      {/* Criteria Pattern */}
      <CriteriaPattern
        criteria={criteria}
        patternString={patternString}
        onPatternChange={handlePatternChange}
        disabled={disabled}
      />

      {/* Action Buttons */}
      <div className="flex justify-end gap-3 pt-4 mt-4 border-t border-gray-200 dark:border-dark-300">
        <button
          type="button"
          onClick={handleReset}
          disabled={disabled}
          className="px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-gray-100 dark:bg-dark-200 hover:bg-gray-200 dark:hover:bg-dark-300 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Reset
        </button>
        <button
          type="button"
          onClick={handleApply}
          disabled={disabled || !hasValidCriteria}
          className="px-4 py-2 text-sm font-medium text-white bg-primary-500 hover:bg-primary-600 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Apply Filter
        </button>
      </div>
    </div>
  );
};

export default FilterCriteriaBuilder;
