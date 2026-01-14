import { memo } from 'react';
import { flexRender } from '@tanstack/react-table';
import TableCell from './TableCell';
import { RowExpansionContent } from '../features/RowExpansion';
import { DENSITY_STYLES } from '../../utils/defaults';

/**
 * Table row component
 * Memoized to prevent re-renders during column resize
 */
const TableRow = memo(({
  row,
  table,
  columnOrder,
  columnPinning,
  isSelected = false,
  visibleColumnCount,
  onRowClick,
  onRowDoubleClick,
  enableExpanding = false,
  renderExpandedRow,
  enableCellEditing = false,
  onCellEdit,
  editingCell,
  setEditingCell,
  density = 'normal',
  className = '',
}) => {
  const isExpanded = row.getIsExpanded();
  const visibleCells = row.getVisibleCells();
  const densityStyle = DENSITY_STYLES[density] || DENSITY_STYLES.normal;

  const handleRowDoubleClick = (e) => {
    if (onRowDoubleClick) {
      onRowDoubleClick(row.original, row, e);
    }
  };

  return (
    <>
      <tr
        className={`
          data-table-row
          transition-colors duration-150
          ${isSelected ? 'bg-primary-50 dark:bg-primary-900/20' : 'hover:bg-gray-50 dark:hover:bg-dark-200'}
          ${isExpanded ? 'bg-gray-50 dark:bg-dark-200' : ''}
          ${className}
        `}
        onDoubleClick={handleRowDoubleClick}
        tabIndex={0}
      >
        {visibleCells.map((cell) => (
          <TableCell
            key={cell.id}
            cell={cell}
            row={row}
            table={table}
            isSelected={isSelected}
            columnPinning={columnPinning}
            enableEditing={enableCellEditing && cell.column.columnDef.enableEditing}
            onCellEdit={onCellEdit}
            editingCell={editingCell}
            setEditingCell={setEditingCell}
            density={density}
            onRowClick={onRowClick}
          />
        ))}
      </tr>

      {/* Expanded row content */}
      {enableExpanding && isExpanded && renderExpandedRow && (
        <RowExpansionContent
          row={row}
          colSpan={visibleCells.length}
          renderContent={renderExpandedRow}
        />
      )}
    </>
  );
});

TableRow.displayName = 'TableRow';

export default TableRow;
