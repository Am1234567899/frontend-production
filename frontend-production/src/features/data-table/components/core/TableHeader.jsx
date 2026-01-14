import ColumnHeader from '../features/ColumnHeader';

/**
 * Table header component
 */
const TableHeader = ({
  table,
  enableFiltering = true,
  enableResizing = true,
  density = 'normal',
  className = '',
}) => {
  const headerGroups = table.getHeaderGroups();
  // Get selection state to pass to headers for re-render trigger
  const rowSelection = table.getState().rowSelection;
  // Get column pinning state to pass to headers for re-render trigger
  const columnPinning = table.getState().columnPinning;

  return (
    <thead className={`bg-gray-50 dark:bg-dark-200 sticky top-0 z-10 ${className}`}>
      {headerGroups.map((headerGroup) => (
        <tr
          key={headerGroup.id}
          className="border-b border-gray-200 dark:border-dark-200"
        >
          {headerGroup.headers
            .filter((header) => header.column.getIsVisible())
            .map((header) => (
              <ColumnHeader
                key={header.id}
                header={header}
                table={table}
                isSorted={header.column.getIsSorted()}
                rowSelection={rowSelection}
                columnPinning={columnPinning}
                enableFiltering={enableFiltering}
                enableResizing={enableResizing}
                density={density}
              />
            ))}
        </tr>
      ))}
    </thead>
  );
};

export default TableHeader;
