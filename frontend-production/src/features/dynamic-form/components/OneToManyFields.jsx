import { useEffect, useMemo } from 'react';
import { FieldArray, useFormikContext } from 'formik';
import { Plus, Trash2, Pencil, Check, X } from 'lucide-react';
import toast from 'react-hot-toast';
import RenderInputField from './RenderInputField';
import useEditingRows from '../hooks/useEditingRows';
import { createEmptyRow, rowHasAnyData, validateRowRequiredFields } from '../utils/fieldHelpers';

/**
 * OneToManyFields - Table-based repeating rows using Formik FieldArray
 *
 * @param {Array} moduleFields - Array of field configurations
 * @param {string} fieldName - Formik array field name
 * @param {object} currentModuleData - Module metadata
 * @param {boolean} isEditing - Whether form is in edit mode
 * @param {boolean} disableAddRemoveButtons - Disable add/remove functionality
 * @param {function} onBeforeAddRow - Validation callback before adding row
 * @param {function} onCustomChangeCallback - Callback when field value changes
 * @param {boolean} conditionalMandatory - If any field has data, all become mandatory
 */
const OneToManyFields = ({
  moduleFields = [],
  fieldName = '',
  currentModuleData = {},
  isEditing = false,
  disableAddRemoveButtons = false,
  onBeforeAddRow = null,
  onCustomChangeCallback = () => { },
  conditionalMandatory = false,
  showAllErrorsOnSubmit = false,
}) => {
  const { values, setFieldValue, errors } = useFormikContext();
  const dataList = Array.isArray(values?.[fieldName]) ? values[fieldName] : [];

  // Use editing rows hook
  const {
    editingRows,
    hasAddedRowInCreate,
    isRowEditing,
    shouldShowActionColumn,
    handleEditClick,
    handleTickClick,
    handleCrossClick,
    addEditingRow,
    removeEditingRow,
    makeAllRowsEditable,
  } = useEditingRows(isEditing);

  // In CREATE mode, ensure all rows are editable when initially rendered
  useEffect(() => {
    if (!isEditing && !hasAddedRowInCreate && dataList.length > 0) {
      makeAllRowsEditable(dataList.length);
    }
  }, [isEditing, hasAddedRowInCreate, dataList.length, makeAllRowsEditable]);

  // Check if ANY row has data - used for conditional mandatory
  const anyRowHasData = useMemo(() => {
    if (!conditionalMandatory) return false;
    return dataList.some((rowData) => rowHasAnyData(rowData, moduleFields));
  }, [dataList, conditionalMandatory, moduleFields]);

  // Check if action column should be visible
  const showActionColumn = shouldShowActionColumn(dataList.length, disableAddRemoveButtons);

  // Get column widths from field config
  const getColumnWidth = (field) => {
    return field.minWidth ? `${field.minWidth}px` : '150px';
  };

  // Handle add row
  const handleAddRow = (arrayHelpers) => {
    // Run custom validation if provided
    if (onBeforeAddRow && !onBeforeAddRow(dataList)) {
      return;
    }

    // Always validate mandatory fields in the last row before adding new row
    const lastRowIndex = dataList.length - 1;
    if (lastRowIndex >= 0) {
      const lastRowData = dataList[lastRowIndex];

      const { isValid, missingFields } = validateRowRequiredFields(
        lastRowData,
        moduleFields,
        false // Don't use conditionalMandatory, just check mandatory fields
      );

      if (!isValid) {
        toast.error(`Please fill required fields: ${missingFields.join(', ')}`);
        return;
      }
    }

    // Create empty row and add
    const emptyRow = createEmptyRow(moduleFields);
    arrayHelpers.push(emptyRow);

    // Make new row editable
    addEditingRow(dataList.length);
  };

  // Handle remove row
  const handleRemoveRow = (arrayHelpers, rowIndex) => {
    arrayHelpers.remove(rowIndex);
    removeEditingRow(rowIndex);
  };

  // Handle edit click
  const onEditClick = (rowIndex) => {
    handleEditClick(rowIndex, dataList[rowIndex]);
  };

  // Handle tick (confirm) click
  const onTickClick = (rowIndex) => {
    const rowData = dataList[rowIndex];
    const hasData = rowHasAnyData(rowData, moduleFields);

    if (hasData) {
      const { isValid, missingFields } = validateRowRequiredFields(
        rowData,
        moduleFields,
        conditionalMandatory
      );

      if (!isValid) {
        toast.error(`Please fill required fields: ${missingFields.join(', ')}`);
        return;
      }
    }

    handleTickClick(rowIndex);
  };

  // Handle cross (cancel) click
  const onCrossClick = (rowIndex) => {
    const originalData = handleCrossClick(rowIndex);
    if (originalData) {
      setFieldValue(`${fieldName}[${rowIndex}]`, originalData);
    }
  };

  // Get field errors for a row
  const getRowErrors = (rowIndex) => {
    const rowErrors = errors?.[fieldName]?.[rowIndex];
    return rowErrors && typeof rowErrors === 'object' ? rowErrors : {};
  };

  return (
    <FieldArray name={fieldName}>
      {(arrayHelpers) => (
        <div className="w-full">
          {/* Table */}
          <div className="overflow-x-auto border border-gray-200 dark:border-dark-200 rounded-lg">
            <table className="w-full border-collapse">
              {/* Header */}
              <thead>
                <tr className="bg-gray-50 dark:bg-dark-200">
                  {/* Row number */}
                  <th className="px-3 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider border-b border-gray-200 dark:border-dark-200 w-12">
                    #
                  </th>

                  {/* Field headers */}
                  {moduleFields.map((field) => (
                    <th
                      key={field.name}
                      className="px-3 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider border-b border-gray-200 dark:border-dark-200"
                      style={{ minWidth: getColumnWidth(field) }}
                    >
                      <div className="flex items-center gap-1">
                        {field.display_name || field.label || field.name}
                        {(field.mandatory || (conditionalMandatory && anyRowHasData)) && (
                          <span className="text-red-500">*</span>
                        )}
                      </div>
                    </th>
                  ))}

                  {/* Action header */}
                  {showActionColumn && (
                    <th className="px-3 py-3 text-center text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider border-b border-gray-200 dark:border-dark-200 w-24 sticky right-0 bg-gray-50 dark:bg-dark-200">
                      Actions
                    </th>
                  )}
                </tr>
              </thead>

              {/* Body */}
              <tbody>
                {dataList.map((rowData, rowIndex) => {
                  const isEditable = isRowEditing(rowIndex);
                  const rowErrors = getRowErrors(rowIndex);
                  const hasErrors = Object.keys(rowErrors).length > 0;

                  return (
                    <tr
                      key={rowIndex}
                      className={`
                        border-b border-gray-200 dark:border-dark-200 last:border-b-0
                        ${hasErrors ? 'bg-red-50 dark:bg-red-900/10' : 'bg-white dark:bg-dark-100'}
                        hover:bg-gray-50 dark:hover:bg-dark-200
                      `}
                    >
                      {/* Row number */}
                      <td className="px-3 py-2 text-sm text-gray-500 dark:text-gray-400 w-12">
                        {rowIndex + 1}
                      </td>

                      {/* Field cells */}
                      {moduleFields.map((field) => (
                        <td
                          key={field.name}
                          className="px-2 py-2"
                          style={{ minWidth: getColumnWidth(field) }}
                        >
                          <RenderInputField
                            moduleField={field}
                            name={`${fieldName}[${rowIndex}].${field.name}`}
                            index={rowIndex}
                            values={rowData}
                            setFieldValue={(name, value) => setFieldValue(name, value)}
                            isOneToOneFields={false}
                            isReadOnly={!isEditable}
                            isEditing={isEditing}
                            onCustomChangeCallback={onCustomChangeCallback}
                            inputWidth="100%"
                            showAllErrorsOnSubmit={showAllErrorsOnSubmit}
                          />
                        </td>
                      ))}

                      {/* Action cell */}
                      {showActionColumn && (
                        <td className="px-3 py-2 sticky right-0 bg-inherit">
                          <div className="flex items-center justify-center gap-1">
                            {/* Edit mode: show tick/cross */}
                            {isEditable && (isEditing || hasAddedRowInCreate) ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => onTickClick(rowIndex)}
                                  className="p-1.5 text-green-600 hover:bg-green-100 dark:hover:bg-green-900/30 rounded-lg transition-colors"
                                  title="Confirm"
                                >
                                  <Check className="w-4 h-4" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onCrossClick(rowIndex)}
                                  className="p-1.5 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                                  title="Cancel"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </>
                            ) : (
                              <>
                                {/* Show edit button in edit mode or after first add */}
                                {(isEditing || hasAddedRowInCreate) && !isEditable && (
                                  <button
                                    type="button"
                                    onClick={() => onEditClick(rowIndex)}
                                    className="p-1.5 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-lg transition-colors"
                                    title="Edit"
                                  >
                                    <Pencil className="w-4 h-4" />
                                  </button>
                                )}

                                {/* Remove button */}
                                {!disableAddRemoveButtons && dataList.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveRow(arrayHelpers, rowIndex)}
                                    className="p-1.5 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                                    title="Remove"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                )}
                              </>
                            )}
                          </div>
                        </td>
                      )}
                    </tr>
                  );
                })}

                {/* Empty state */}
                {dataList.length === 0 && (
                  <tr>
                    <td
                      colSpan={moduleFields.length + (showActionColumn ? 2 : 1)}
                      className="px-4 py-8 text-center text-gray-500 dark:text-gray-400"
                    >
                      No rows yet. Click "Add Row" to add one.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          {/* Add Row Button */}
          {!disableAddRemoveButtons && (
            <div className="mt-3">
              <button
                type="button"
                onClick={() => handleAddRow(arrayHelpers)}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-primary-600 bg-primary-50 dark:bg-primary-900/20 hover:bg-primary-100 dark:hover:bg-primary-900/30 rounded-lg transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add Row
              </button>
            </div>
          )}
        </div>
      )}
    </FieldArray>
  );
};

export default OneToManyFields;
