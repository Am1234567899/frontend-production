import { useState, useRef, useEffect, useMemo } from 'react';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Settings, RotateCcw, GripVertical, Pin, PinOff } from 'lucide-react';

/**
 * Sortable column item with visibility and pinning controls
 */
const SortableColumnItem = ({ column, onToggleVisibility, onPin, enablePinning }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: column.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const isVisible = column.getIsVisible();
  const isPinnedLeft = column.getIsPinned() === 'left';
  const isPinnedRight = column.getIsPinned() === 'right';
  const header = column.columnDef.header;
  const label = typeof header === 'string' ? header : column.id;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`flex items-center gap-2 px-3 py-2 hover:bg-gray-50 dark:hover:bg-dark-200 ${
        isDragging ? 'bg-gray-100 dark:bg-dark-200 rounded' : ''
      }`}
    >
      {/* Drag handle */}
      <button
        {...attributes}
        {...listeners}
        className="p-1 cursor-grab text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 touch-none"
      >
        <GripVertical className="w-4 h-4" />
      </button>

      {/* Visibility checkbox */}
      <button
        onClick={() => onToggleVisibility(column)}
        className="flex-shrink-0"
      >
        <div
          className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
            isVisible
              ? 'bg-primary-500 border-primary-500 text-white'
              : 'border-gray-300 dark:border-dark-200'
          }`}
        >
          {isVisible && (
            <svg
              className="w-3 h-3"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M2 6l3 3 5-6" />
            </svg>
          )}
        </div>
      </button>

      {/* Column name */}
      <span
        className={`flex-1 text-sm truncate ${
          isVisible
            ? 'text-gray-900 dark:text-gray-100'
            : 'text-gray-400 dark:text-gray-500'
        }`}
      >
        {label}
      </span>

      {/* Pin controls */}
      {enablePinning && (
        <div className="flex items-center gap-0.5">
          <button
            onClick={() => onPin(column, 'left')}
            className={`p-1 rounded transition-colors ${
              isPinnedLeft
                ? 'text-primary-500 bg-primary-50 dark:bg-primary-900/20'
                : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
            }`}
            title="Pin to left"
          >
            <Pin className="w-3.5 h-3.5 rotate-[-45deg]" />
          </button>
          <button
            onClick={() => onPin(column, false)}
            className={`p-1 rounded transition-colors ${
              !isPinnedLeft && !isPinnedRight
                ? 'text-primary-500 bg-primary-50 dark:bg-primary-900/20'
                : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
            }`}
            title="Unpin"
          >
            <PinOff className="w-3.5 h-3.5" />
          </button>
          <button
            onClick={() => onPin(column, 'right')}
            className={`p-1 rounded transition-colors ${
              isPinnedRight
                ? 'text-primary-500 bg-primary-50 dark:bg-primary-900/20'
                : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
            }`}
            title="Pin to right"
          >
            <Pin className="w-3.5 h-3.5 rotate-[45deg]" />
          </button>
        </div>
      )}
    </div>
  );
};

/**
 * Column settings panel with visibility, ordering, and pinning
 */
const ColumnSettings = ({ table, enablePinning = false, className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [dropdownPosition, setDropdownPosition] = useState({ top: 0, right: 0 });
  const dropdownRef = useRef(null);
  const buttonRef = useRef(null);

  const allColumns = table.getAllLeafColumns();
  const toggleableColumns = useMemo(
    () => allColumns.filter((column) => column.columnDef.enableHiding !== false),
    [allColumns]
  );

  // Get current column order or use default
  const columnOrder = table.getState().columnOrder;
  const orderedColumns = useMemo(() => {
    if (columnOrder.length === 0) {
      return toggleableColumns;
    }
    return [...toggleableColumns].sort((a, b) => {
      const aIndex = columnOrder.indexOf(a.id);
      const bIndex = columnOrder.indexOf(b.id);
      if (aIndex === -1) return 1;
      if (bIndex === -1) return -1;
      return aIndex - bIndex;
    });
  }, [toggleableColumns, columnOrder]);

  // DnD sensors
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 5,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Calculate dropdown position when opening
  const handleToggle = () => {
    if (!isOpen && buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      setDropdownPosition({
        top: rect.bottom + 4,
        right: window.innerWidth - rect.right,
      });
    }
    setIsOpen(!isOpen);
  };

  // Count visible columns
  const visibleCount = toggleableColumns.filter((col) => col.getIsVisible()).length;
  const totalCount = toggleableColumns.length;

  // Reset all
  const resetAll = () => {
    table.resetColumnVisibility();
    table.resetColumnOrder();
    table.resetColumnPinning?.();
  };

  // Toggle visibility
  const handleToggleVisibility = (column) => {
    column.toggleVisibility();
  };

  // Pin column
  const handlePin = (column, position) => {
    column.pin(position);
  };

  // Handle drag end
  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (over && active.id !== over.id) {
      const oldIndex = orderedColumns.findIndex((col) => col.id === active.id);
      const newIndex = orderedColumns.findIndex((col) => col.id === over.id);

      const newToggleableOrder = arrayMove(
        orderedColumns.map((col) => col.id),
        oldIndex,
        newIndex
      );

      // Get non-toggleable column IDs (selection, expansion, serial) - keep them first
      const nonToggleableIds = allColumns
        .filter((col) => col.columnDef.enableHiding === false)
        .map((col) => col.id);

      // Build full order: non-toggleable columns first, then reordered toggleable columns
      const fullOrder = [...nonToggleableIds, ...newToggleableOrder];
      table.setColumnOrder(fullOrder);
    }
  };

  return (
    <div className={`relative ${className}`}>
      <button
        ref={buttonRef}
        onClick={handleToggle}
        className="flex items-center gap-2 px-3 py-2 text-sm border border-gray-300 dark:border-dark-200 rounded-lg bg-white dark:bg-dark-100 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-200 transition-colors"
      >
        <Settings className="w-4 h-4" />
        <span>Columns</span>
        <span className="text-xs text-gray-400">
          ({visibleCount}/{totalCount})
        </span>
      </button>

      {isOpen && (
        <div
          ref={dropdownRef}
          className="fixed z-[9999] min-w-[280px] bg-white dark:bg-dark-100 border border-gray-200 dark:border-dark-200 rounded-lg shadow-lg export-menu"
          style={{
            top: dropdownPosition.top,
            right: dropdownPosition.right,
          }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-3 py-2 border-b border-gray-200 dark:border-dark-200">
            <span className="text-sm font-medium text-gray-900 dark:text-gray-100">
              Column Settings
            </span>
            <button
              onClick={resetAll}
              className="p-1 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              title="Reset all"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Instructions */}
          <div className="px-3 py-2 text-xs text-gray-500 dark:text-gray-400 border-b border-gray-200 dark:border-dark-200">
            Drag to reorder {enablePinning && '• Pin columns left/right'}
          </div>

          {/* Column list with DnD */}
          <div className="column-visibility-panel py-1">
            <DndContext
              sensors={sensors}
              collisionDetection={closestCenter}
              onDragEnd={handleDragEnd}
            >
              <SortableContext
                items={orderedColumns.map((col) => col.id)}
                strategy={verticalListSortingStrategy}
              >
                {orderedColumns.map((column) => (
                  <SortableColumnItem
                    key={column.id}
                    column={column}
                    onToggleVisibility={handleToggleVisibility}
                    onPin={handlePin}
                    enablePinning={enablePinning}
                  />
                ))}
              </SortableContext>
            </DndContext>
          </div>
        </div>
      )}
    </div>
  );
};

export default ColumnSettings;
