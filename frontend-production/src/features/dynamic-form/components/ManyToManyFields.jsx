import { useEffect, useMemo } from 'react';
import { FieldArray, useFormikContext, getIn } from 'formik';
import { Plus, Trash2, Pencil, Check, X } from 'lucide-react';
import toast from 'react-hot-toast';
import RenderInputField from './RenderInputField';
import useEditingRows from '../hooks/useEditingRows';
import { createEmptyRow, rowHasAnyData, validateRowRequiredFields } from '../utils/fieldHelpers';

/**
 * ManyToManyFields - Nested table for many-to-many relationships inside OneToMany rows
 * @param {Array} moduleFields - Array of field configurations
 * @param {string} fieldName - Field name for this M2M array
 * @param {string} parentFieldName - Parent OneToMany field name
 * @param {number} parentIndex - Parent row index
 * @param {object} currentModuleData - Module metadata
 * @param {boolean} isEditing - Whether form is in edit mode
 * @param {boolean} disableAddRemoveButtons - Disable add/remove functionality
 * @param {function} onCustomChangeCallback - Callback when field value changes
 * @param {boolean} conditionalMandatory - If any field has data, all become mandatory
 */
const ManyToManyFields = ({
  moduleFields = [],
  fieldName = '',
  parentFieldName = null,
  parentIndex = null,
  currentModuleData = {},
  isEditing = false,
  disableAddRemoveButtons = false,
  onCustomChangeCallback = () => { },
  conditionalMandatory = false,
  showAllErrorsOnSubmit = false,
}) => {
  const { values, setFieldValue, errors } = useFormikContext();

  // Build full field path for nested arrays
  const fullFieldName = parentFieldName !== null && parentIndex !== null
    ? `${parentFieldName}[${parentIndex}].${fieldName}`
    : fieldName;

  // Get data list using getIn for nested access
  const rawDataList = getIn(values, fullFieldName);

  // If it's undefined or an empty array, force one empty row for rendering
  const dataList = Array.isArray(rawDataList) && rawDataList.length > 0
    ? rawDataList
    : [createEmptyRow(moduleFields)];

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
    return field.minWidth ? `${field.minWidth}px` : '120px';
  };

  // Handle add row
  const handleAddRow = (arrayHelpers) => {
    // Validate last row if it has data
    const lastRowIndex = dataList.length - 1;
    if (lastRowIndex >= 0) {
      const lastRowData = dataList[lastRowIndex];
      const hasData = rowHasAnyData(lastRowData, moduleFields);

      if (hasData) {
        const { isValid, missingFields } = validateRowRequiredFields(
          lastRowData,
          moduleFields,
          conditionalMandatory
        );

        if (!isValid) {
          toast.error(`Please fill required fields: ${missingFields.join(', ')}`);
          return;
        }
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
      setFieldValue(`${fullFieldName}[${rowIndex}]`, originalData);
    }
  };

  // Get field errors for a row
  const getRowErrors = (rowIndex) => {
    const rowErrors = getIn(errors, `${fullFieldName}[${rowIndex}]`);
    return rowErrors && typeof rowErrors === 'object' ? rowErrors : {};
  };

  return (
    <FieldArray name={fullFieldName}>
      {(arrayHelpers) => (
        <div className="w-full">
          {/* Table - more compact for nested use */}
          <div className="overflow-x-auto border border-gray-200 dark:border-dark-200 rounded-lg">
            <table className="w-full border-collapse text-sm">
              {/* Header */}
              <thead>
                <tr className="bg-gray-100 dark:bg-dark-300">
                  {/* Row number */}
                  <th className="px-2 py-2 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider border-b border-gray-200 dark:border-dark-200 w-10">
                    #
                  </th>

                  {/* Field headers */}
                  {moduleFields.map((field) => (
                    <th
                      key={field.name}
                      className="px-2 py-2 text-left text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider border-b border-gray-200 dark:border-dark-200"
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
                    <th className="px-2 py-2 text-center text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider border-b border-gray-200 dark:border-dark-200 w-20 sticky right-0 bg-gray-100 dark:bg-dark-300">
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
                      <td className="px-2 py-1.5 text-xs text-gray-500 dark:text-gray-400 w-10">
                        {rowIndex + 1}
                      </td>

                      {/* Field cells */}
                      {moduleFields.map((field) => (
                        <td
                          key={field.name}
                          className="px-1 py-1.5"
                          style={{ minWidth: getColumnWidth(field) }}
                        >
                          <RenderInputField
                            moduleField={field}
                            name={`${fullFieldName}[${rowIndex}].${field.name}`}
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
                        <td className="px-2 py-1.5 sticky right-0 bg-inherit">
                          <div className="flex items-center justify-center gap-0.5">
                            {/* Edit mode: show tick/cross */}
                            {isEditable && (isEditing || hasAddedRowInCreate) ? (
                              <>
                                <button
                                  type="button"
                                  onClick={() => onTickClick(rowIndex)}
                                  className="p-1 text-green-600 hover:bg-green-100 dark:hover:bg-green-900/30 rounded transition-colors"
                                  title="Confirm"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onCrossClick(rowIndex)}
                                  className="p-1 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 rounded transition-colors"
                                  title="Cancel"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </>
                            ) : (
                              <>
                                {/* Show edit button in edit mode or after first add */}
                                {(isEditing || hasAddedRowInCreate) && !isEditable && (
                                  <button
                                    type="button"
                                    onClick={() => onEditClick(rowIndex)}
                                    className="p-1 text-blue-600 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded transition-colors"
                                    title="Edit"
                                  >
                                    <Pencil className="w-3.5 h-3.5" />
                                  </button>
                                )}

                                {/* Remove button */}
                                {!disableAddRemoveButtons && dataList.length > 1 && (
                                  <button
                                    type="button"
                                    onClick={() => handleRemoveRow(arrayHelpers, rowIndex)}
                                    className="p-1 text-red-600 hover:bg-red-100 dark:hover:bg-red-900/30 rounded transition-colors"
                                    title="Remove"
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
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
              </tbody>
            </table>
          </div>

          {/* Add Row Button - smaller for nested table */}
          {!disableAddRemoveButtons && (
            <div className="mt-2">
              <button
                type="button"
                onClick={() => handleAddRow(arrayHelpers)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-primary-600 bg-primary-50 dark:bg-primary-900/20 hover:bg-primary-100 dark:hover:bg-primary-900/30 rounded-lg transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
                Add Row
              </button>
            </div>
          )}
        </div>
      )}
    </FieldArray>
  );
};

export default ManyToManyFields;
