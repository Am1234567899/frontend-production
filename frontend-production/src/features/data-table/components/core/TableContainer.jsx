import { forwardRef } from 'react';

/**
 * Table container with scrolling support
 */
const TableContainer = forwardRef(
  ({ children, maxHeight = '600px', className = '' }, ref) => {
    return (
      <div
        ref={ref}
        className={`overflow-auto custom-scrollbar ${className}`}
        style={{ maxHeight }}
      >
        {children}
      </div>
    );
  }
);

TableContainer.displayName = 'TableContainer';

export default TableContainer;
