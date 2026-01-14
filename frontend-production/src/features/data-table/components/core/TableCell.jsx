import { memo } from 'react';
import { flexRender } from '@tanstack/react-table';
import CellEditor from '../features/CellEditor';
import { DENSITY_STYLES } from '../../utils/defaults';

/**
 * Table cell component with editing support
 * Memoized to prevent re-renders during column resize
 */
const TableCell = memo(({
  cell,
  row,
  table,
  isSelected,
  columnPinning,
  enableEditing = false,
  onCellEdit,
  editingCell,
  setEditingCell,
  density = 'normal',
  className = '',
  onRowClick,
}) => {
  const column = cell.column;
  const columnDef = column.columnDef;
  const isEditing =
    editingCell?.rowId === row.id && editingCell?.columnId === column.id;
  const isHyperLink = columnDef.isHyperLink === true;

  const densityStyle = DENSITY_STYLES[density] || DENSITY_STYLES.normal;

  const handleClick = (e) => {
    if (isHyperLink && onRowClick) {
      e.stopPropagation();
      onRowClick(row.original, row, e);
    }
  };

  const handleDoubleClick = (e) => {
    e.stopPropagation();
    if (enableEditing && columnDef.enableEditing !== false) {
      setEditingCell?.({ rowId: row.id, columnId: column.id });
    }
  };

  const handleSave = (newValue) => {
    const oldValue = cell.getValue();
    if (newValue !== oldValue) {
      onCellEdit?.(row.original, column.id, newValue, oldValue, row, column);
    }
    setEditingCell?.(null);
  };

  const handleCancel = () => {
    setEditingCell?.(null);
  };

  // Get column pinning info
  const isPinned = column.getIsPinned();
  const pinnedStyle = isPinned
    ? {
      position: 'sticky',
      left: isPinned === 'left' ? column.getStart('left') : undefined,
      right: isPinned === 'right' ? column.getAfter('right') : undefined,
      zIndex: 1,
      boxShadow: isPinned === 'left'
        ? '4px 0 8px -4px rgba(0, 0, 0, 0.15)'
        : '-4px 0 8px -4px rgba(0, 0, 0, 0.15)',
    }
    : {};

  return (
    <td
      className={`
        ${densityStyle.cellPadding}
        ${densityStyle.fontSize}
        ${isHyperLink ? 'text-blue-500 hover:text-blue-600 cursor-pointer' : 'text-(--secondary-color)'}
        ${isPinned ? (isPinned === 'left' ? 'pinned-left' : 'pinned-right') : ''}
        ${isPinned ? 'bg-blue-50 dark:bg-blue-900/10' : ''}
        ${isEditing ? 'p-1' : ''}
        ${className}
      `}
      style={{
        fontFamily: 'var(--font-family)',
        fontSize: 'var(--text-size-base)',
        width: `var(--col-${column.id}-size)`,
        minWidth: columnDef.minSize,
        maxWidth: columnDef.maxSize,
        whiteSpace: columnDef.wrap ? 'normal' : 'nowrap',
        ...(!['select', 'expand', 'serialNo', 'actions'].includes(column.id) ? {
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        } : {}),
        ...pinnedStyle,
      }}
      onClick={isHyperLink ? handleClick : undefined}
      onDoubleClick={enableEditing ? handleDoubleClick : undefined}
    >
      {isEditing ? (
        <CellEditor
          value={cell.getValue()}
          row={row}
          column={column}
          table={table}
          onSave={handleSave}
          onCancel={handleCancel}
          type={columnDef.editorType || 'text'}
          options={columnDef.editorOptions}
          validate={columnDef.validate}
        />
      ) : (
        flexRender(columnDef.cell, cell.getContext())
      )}
    </td>
  );
});

TableCell.displayName = 'TableCell';

export default TableCell;
