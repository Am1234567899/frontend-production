import { useState } from 'react';
import TableRow from './TableRow';

/**
 * Table body component with optional virtualization
 */
const TableBody = ({
  table,
  rows,
  onRowClick,
  onRowDoubleClick,
  enableExpanding = false,
  renderExpandedRow,
  enableCellEditing = false,
  onCellEdit,
  density = 'normal',
  // Virtualization props
  virtualizer,
  virtualRows,
  paddingTop = 0,
  paddingBottom = 0,
  className = '',
}) => {
  const [editingCell, setEditingCell] = useState(null);

  // Get column order to pass to rows for re-render trigger
  const columnOrder = table.getState().columnOrder;
  // Get column pinning state to pass to rows for re-render trigger
  const columnPinning = table.getState().columnPinning;

  // Use virtual rows if provided, otherwise use regular rows
  const rowsToRender = virtualRows || rows;
  const isVirtualized = !!virtualRows;

  return (
    <tbody
      className={`divide-y divide-gray-200 dark:divide-dark-200 bg-white dark:bg-dark-100 ${className}`}
    >
      {/* Virtual padding top */}
      {isVirtualized && paddingTop > 0 && (
        <tr>
          <td style={{ height: paddingTop }} />
        </tr>
      )}

      {rowsToRender.map((virtualOrRow) => {
        // Handle virtualized vs non-virtualized rows
        const row = isVirtualized ? rows[virtualOrRow.index] : virtualOrRow;
        const virtualIndex = isVirtualized ? virtualOrRow.index : undefined;

        return (
          <TableRow
            key={row.id}
            row={row}
            table={table}
            columnOrder={columnOrder}
            columnPinning={columnPinning}
            isSelected={row.getIsSelected()}
            visibleColumnCount={row.getVisibleCells().length}
            onRowClick={onRowClick}
            onRowDoubleClick={onRowDoubleClick}
            enableExpanding={enableExpanding}
            renderExpandedRow={renderExpandedRow}
            enableCellEditing={enableCellEditing}
            onCellEdit={onCellEdit}
            editingCell={editingCell}
            setEditingCell={setEditingCell}
            density={density}
            style={
              isVirtualized
                ? {
                  height: virtualOrRow.size,
                  transform: `translateY(${virtualOrRow.start - virtualIndex * virtualOrRow.size}px)`,
                }
                : undefined
            }
          />
        );
      })}

      {/* Virtual padding bottom */}
      {isVirtualized && paddingBottom > 0 && (
        <tr>
          <td style={{ height: paddingBottom }} />
        </tr>
      )}
    </tbody>
  );
};

export default TableBody;
