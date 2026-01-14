import { memo } from 'react';
import { ArrowUp, ArrowDown, ArrowUpDown } from 'lucide-react';
import { flexRender } from '@tanstack/react-table';
import ColumnFilter from './ColumnFilter';
import ColumnResizer from './ColumnResizer';
import { DENSITY_STYLES } from '../../utils/defaults';

/**
 * Column header with sorting, filtering, and resizing
 * Memoized to prevent re-renders during column resize
 */
const ColumnHeader = memo(({
  header,
  table,
  isSorted = false,
  rowSelection,
  columnPinning,
  enableFiltering = true,
  enableResizing = true,
  density = 'normal',
}) => {
  const column = header.column;
  const columnDef = column.columnDef;
  const canSort = column.getCanSort();
  const canFilter = column.getCanFilter() && columnDef.enableFiltering !== false;
  const canResize = column.getCanResize() && columnDef.enableResizing !== false;

  const densityStyle = DENSITY_STYLES[density] || DENSITY_STYLES.normal;

  // Get column pinning info
  const isPinned = column.getIsPinned();
  const pinnedStyle = isPinned
    ? {
        position: 'sticky',
        left: isPinned === 'left' ? column.getStart('left') : undefined,
        right: isPinned === 'right' ? column.getAfter('right') : undefined,
        zIndex: 11,
        boxShadow: isPinned === 'left'
          ? '4px 0 8px -4px rgba(0, 0, 0, 0.15)'
          : '-4px 0 8px -4px rgba(0, 0, 0, 0.15)',
      }
    : {};

  // Handle sort click
  const handleSortClick = (e) => {
    if (canSort) {
      const handler = column.getToggleSortingHandler();
      handler?.(e);
    }
  };

  // Sort icon
  const SortIcon = () => {
    if (!canSort) return null;

    if (isSorted === 'asc') {
      return <ArrowUp className="w-4 h-4 text-primary-500" />;
    }
    if (isSorted === 'desc') {
      return <ArrowDown className="w-4 h-4 text-primary-500" />;
    }
    return <ArrowUpDown className="w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity" />;
  };

  // Check if this is a placeholder header (for grouping)
  if (header.isPlaceholder) {
    return <th className={densityStyle.headerPadding} style={{ width: `var(--col-${header.id}-size)` }} />;
  }

  return (
    <th
      className={`
        ${densityStyle.headerPadding}
        text-left ${densityStyle.fontSize} font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider
        ${isPinned ? 'bg-blue-50 dark:bg-blue-900/20' : 'bg-gray-50 dark:bg-dark-200'}
        data-table-header-cell
        ${canSort ? 'sortable cursor-pointer select-none' : ''}
        ${isSorted ? 'sorted' : ''}
        ${isPinned ? 'pinned' : ''}
        relative group
      `}
      style={{
        width: `var(--col-${header.id}-size)`,
        minWidth: columnDef.minSize,
        maxWidth: columnDef.maxSize,
        ...pinnedStyle,
      }}
      colSpan={header.colSpan}
    >
      {/* Header content */}
      <div
        className={`flex items-center gap-2 ${canSort ? 'cursor-pointer' : ''}`}
        onClick={handleSortClick}
      >
        <span className={!['select', 'expand', 'serialNo', 'actions'].includes(column.id) ? 'truncate' : ''}>
          {flexRender(columnDef.header, header.getContext())}
        </span>
        <SortIcon />
      </div>

      {/* Column filter */}
      {enableFiltering && canFilter && (
        <ColumnFilter column={column} table={table} />
      )}

      {/* Column resizer */}
      {enableResizing && canResize && (
        <ColumnResizer header={header} table={table} />
      )}
    </th>
  );
});

ColumnHeader.displayName = 'ColumnHeader';

export default ColumnHeader;
