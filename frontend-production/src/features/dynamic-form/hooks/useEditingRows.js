import { useState, useCallback } from 'react';

/**
 * useEditingRows - Hook for managing row editing state in table-based forms
 *
 * @param {boolean} isEditing - Whether the form is in edit mode (existing data)
 * @returns {object} Row editing state and handlers
 */
const useEditingRows = (isEditing = false) => {
  // Which rows are currently being edited (array of row indices)
  // In CREATE mode: [0] - first row starts editable
  // In EDIT mode: [] - all existing rows start readonly
  const [editingRows, setEditingRows] = useState(() => !isEditing ? [0] : []);

  // Track if user has clicked "Add Row" in create mode
  // Once clicked, edit button functionality kicks in
  const [hasAddedRowInCreate, setHasAddedRowInCreate] = useState(false);

  // Store original row data when edit button is clicked (for reverting on cancel)
  const [originalRowData, setOriginalRowData] = useState({});

  /**
   * Check if a row is currently being edited
   */
  const isRowEditing = useCallback((rowIndex) => {
    return editingRows.includes(rowIndex);
  }, [editingRows]);

  /**
   * Handle edit button click - store original data and enable editing
   */
  const handleEditClick = useCallback((rowIndex, currentRowData) => {
    setOriginalRowData((prev) => ({
      ...prev,
      [rowIndex]: { ...currentRowData },
    }));
    setEditingRows((prev) => [...prev, rowIndex]);
  }, []);

  /**
   * Handle tick (confirm) click - save current changes and make row readonly
   * Changes are already in formik state, just make row readonly
   */
  const handleTickClick = useCallback((rowIndex) => {
    setEditingRows((prev) => prev.filter((idx) => idx !== rowIndex));
    setOriginalRowData((prev) => {
      const newData = { ...prev };
      delete newData[rowIndex];
      return newData;
    });
  }, []);

  /**
   * Handle cross (cancel) click - returns original data to restore
   * Caller should use setFieldValue to restore the original data
   */
  const handleCrossClick = useCallback((rowIndex) => {
    const original = originalRowData[rowIndex];

    setEditingRows((prev) => prev.filter((idx) => idx !== rowIndex));
    setOriginalRowData((prev) => {
      const newData = { ...prev };
      delete newData[rowIndex];
      return newData;
    });

    return original;
  }, [originalRowData]);

  /**
   * Add a new row to editing state
   */
  const addEditingRow = useCallback((rowIndex) => {
    setEditingRows((prev) => [...prev, rowIndex]);
    if (!isEditing) {
      setHasAddedRowInCreate(true);
    }
  }, [isEditing]);

  /**
   * Remove a row from editing state (e.g., when row is deleted)
   */
  const removeEditingRow = useCallback((rowIndex) => {
    setEditingRows((prev) => prev.filter((idx) => idx !== rowIndex));
    setOriginalRowData((prev) => {
      const newData = { ...prev };
      delete newData[rowIndex];
      return newData;
    });
  }, []);

  /**
   * Make all rows editable (for create mode initial state)
   */
  const makeAllRowsEditable = useCallback((rowCount) => {
    const allRowIndexes = Array.from({ length: rowCount }, (_, i) => i);
    setEditingRows(allRowIndexes);
  }, []);

  /**
   * Make a row readonly after successful validation
   */
  const makeRowReadonly = useCallback((rowIndex) => {
    setEditingRows((prev) => prev.filter((idx) => idx !== rowIndex));
    if (!isEditing) {
      setHasAddedRowInCreate(true);
    }
  }, [isEditing]);

  /**
   * Check if action column should be visible
   * Show when: edit icons can appear, remove icons can appear
   */
  const shouldShowActionColumn = useCallback((dataLength, disableAddRemoveButtons = false) => {
    const hasEditIcons = isEditing || hasAddedRowInCreate;
    const hasRemoveIcons = !disableAddRemoveButtons && dataLength > 1;
    return hasEditIcons || hasRemoveIcons || !disableAddRemoveButtons;
  }, [isEditing, hasAddedRowInCreate]);

  /**
   * Get the original data for a row (if being edited)
   */
  const getOriginalRowData = useCallback((rowIndex) => {
    return originalRowData[rowIndex];
  }, [originalRowData]);

  /**
   * Reset editing state (e.g., when form is reset)
   */
  const resetEditingState = useCallback(() => {
    setEditingRows(!isEditing ? [0] : []);
    setHasAddedRowInCreate(false);
    setOriginalRowData({});
  }, [isEditing]);

  return {
    // State
    editingRows,
    hasAddedRowInCreate,
    originalRowData,

    // Checkers
    isRowEditing,
    shouldShowActionColumn,
    getOriginalRowData,

    // Actions
    handleEditClick,
    handleTickClick,
    handleCrossClick,
    addEditingRow,
    removeEditingRow,
    makeAllRowsEditable,
    makeRowReadonly,
    resetEditingState,
  };
};

export default useEditingRows;
