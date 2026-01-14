import { ChevronRight, ChevronDown } from 'lucide-react';

/**
 * Row expansion toggle button
 */
export const RowExpansionToggle = ({ row, className = '' }) => {
  const canExpand = row.getCanExpand();
  const isExpanded = row.getIsExpanded();

  if (!canExpand) {
    return <div className={`w-5 ${className}`} />;
  }

  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        row.toggleExpanded();
      }}
      className={`
        p-0.5 rounded
        text-gray-500 dark:text-gray-400
        hover:text-gray-700 dark:hover:text-gray-300
        hover:bg-gray-100 dark:hover:bg-dark-200
        transition-all duration-150
        ${className}
      `}
    >
      {isExpanded ? (
        <ChevronDown className="w-4 h-4" />
      ) : (
        <ChevronRight className="w-4 h-4" />
      )}
    </button>
  );
};

/**
 * Expanded row content wrapper
 */
export const RowExpansionContent = ({
  row,
  colSpan,
  renderContent,
  className = '',
}) => {
  if (!row.getIsExpanded()) {
    return null;
  }

  return (
    <tr className="bg-gray-50 dark:bg-dark-200">
      <td colSpan={colSpan} className={`p-0 ${className}`}>
        <div className="row-expansion-content px-6 py-4">
          {typeof renderContent === 'function'
            ? renderContent(row.original, row)
            : renderContent}
        </div>
      </td>
    </tr>
  );
};

/**
 * Create expansion column definition
 */
export const createExpansionColumn = (options = {}) => ({
  id: 'expand',
  header: () => null,
  size: 40,
  enableSorting: false,
  enableFiltering: false,
  enableResizing: false,
  enableHiding: false,
  cell: ({ row }) => <RowExpansionToggle row={row} />,
  ...options,
});

export default RowExpansionToggle;
