/**
 * Column resizer drag handle with auto-fit on double-click
 */
const ColumnResizer = ({ header, table }) => {
  const isResizing = header.column.getIsResizing();

  const handleDoubleClick = () => {
    // Get all cells in this column to measure content width
    const columnId = header.column.id;
    const rows = table.getRowModel().rows;

    // Create a hidden element to measure text width
    const measureEl = document.createElement('span');
    measureEl.style.visibility = 'hidden';
    measureEl.style.position = 'absolute';
    measureEl.style.whiteSpace = 'nowrap';
    measureEl.style.fontSize = '14px';
    measureEl.style.fontFamily = 'inherit';
    document.body.appendChild(measureEl);

    // Measure header width
    const headerText = header.column.columnDef.header || '';
    measureEl.textContent = typeof headerText === 'string' ? headerText : columnId;
    let maxWidth = measureEl.offsetWidth;

    // Measure each cell's content
    rows.forEach(row => {
      const cell = row.getAllCells().find(c => c.column.id === columnId);
      if (cell) {
        const value = cell.getValue();
        measureEl.textContent = value != null ? String(value) : '';
        maxWidth = Math.max(maxWidth, measureEl.offsetWidth);
      }
    });

    document.body.removeChild(measureEl);

    // Add padding (32px for cell padding) and clamp between min/max
    const minSize = header.column.columnDef.minSize || 50;
    const maxSize = header.column.columnDef.maxSize || 800;
    const newSize = Math.min(Math.max(maxWidth + 40, minSize), maxSize);

    // Update the column sizing state
    table.setColumnSizing(prev => ({
      ...prev,
      [columnId]: newSize
    }));
  };

  return (
    <div
      onMouseDown={header.getResizeHandler()}
      onTouchStart={header.getResizeHandler()}
      onDoubleClick={handleDoubleClick}
      className={`column-resize-handle ${isResizing ? 'isResizing' : ''}`}
      style={{ cursor: 'col-resize' }}
      title="Drag to resize, double-click to auto-fit"
    />
  );
};

export default ColumnResizer;
