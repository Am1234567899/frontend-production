import { forwardRef } from 'react';

/**
 * Row selection checkbox component
 */
const RowSelection = forwardRef(
  ({ checked, indeterminate, onChange, disabled = false, className = '' }, ref) => {
    return (
      <input
        ref={(el) => {
          if (el) {
            el.indeterminate = indeterminate;
          }
          if (typeof ref === 'function') {
            ref(el);
          } else if (ref) {
            ref.current = el;
          }
        }}
        type="checkbox"
        checked={checked}
        onChange={onChange}
        disabled={disabled}
        className={`
          h-4 w-4
          text-primary-600
          focus:ring-primary-500
          focus:ring-offset-0
          border-gray-300 dark:border-dark-200
          rounded
          cursor-pointer
          disabled:opacity-50
          disabled:cursor-not-allowed
          transition-colors
          ${className}
        `}
      />
    );
  }
);

RowSelection.displayName = 'RowSelection';

/**
 * Header checkbox for select all
 */
export const HeaderSelection = ({ table }) => {
  const isAllSelected = table.getIsAllRowsSelected();
  const isSomeSelected = table.getIsSomeRowsSelected();

  return (
    <RowSelection
      checked={isAllSelected}
      indeterminate={isSomeSelected}
      onChange={table.getToggleAllRowsSelectedHandler()}
    />
  );
};

/**
 * Cell checkbox for row selection
 */
export const CellSelection = ({ row }) => {
  return (
    <RowSelection
      checked={row.getIsSelected()}
      disabled={!row.getCanSelect()}
      onChange={row.getToggleSelectedHandler()}
    />
  );
};

export default RowSelection;
