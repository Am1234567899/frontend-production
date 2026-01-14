import { useState, useRef, useEffect } from 'react';
import { Trash2, X, ChevronDown, Check, XCircle, Lock, Unlock, ToggleLeft, ToggleRight } from 'lucide-react';
import OverlayModal from '../../../../components/common/OverlayModal';
import PrimaryButton from '../../../../components/common/Button/PrimaryButton';
import InputType1 from '../../../../components/common/Input/InputType1';

/**
 * Bulk actions component for selected rows
 */
const BulkActions = ({
  table,
  selectedCount,
  onClearSelection,
  onBulkDelete,
  onBulkAction,
  className = '',
}) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const dropdownRef = useRef(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  if (selectedCount === 0) {
    return null;
  }

  const selectedRows = table.getSelectedRowModel().rows.map((r) => r.original);

  // Handle delete with confirmation
  const handleDeleteClick = () => {
    setIsDeleteModalOpen(true);
    setDeleteConfirmText('');
  };

  const handleConfirmDelete = () => {
    if (deleteConfirmText === 'DELETE') {
      onBulkDelete?.(selectedRows);
      setIsDeleteModalOpen(false);
      setDeleteConfirmText('');
    }
  };

  // Handle bulk action selection
  const handleBulkAction = (action) => {
    onBulkAction?.(action, selectedRows);
    setIsDropdownOpen(false);
  };

  // Bulk action options
  const bulkActionOptions = [
    { key: 'approved', label: 'Approved', icon: Check },
    { key: 'unapproved', label: 'UnApproved', icon: XCircle },
    { key: 'lock', label: 'Lock', icon: Lock },
    { key: 'unlock', label: 'UnLocked', icon: Unlock },
    { key: 'active', label: 'Active', icon: ToggleRight },
    { key: 'inactive', label: 'Inactive', icon: ToggleLeft },
  ];

  return (
    <>
      <div
        className={`inline-flex items-center gap-3 ${className}`}
      >
        {/* Selection count */}
        <span className="text-sm font-medium text-primary-700 dark:text-primary-300">
          {selectedCount} row{selectedCount !== 1 ? 's' : ''} selected
        </span>

        {/* Divider */}
        <div className="h-4 w-px bg-primary-200 dark:bg-primary-700" />

        {/* Delete button */}
        <PrimaryButton variant="outline_2" size="sm" onClick={handleDeleteClick}>
          <span className="flex items-center gap-2">
            <Trash2 className="w-4 h-4" />
            Delete
          </span>
        </PrimaryButton>

        {/* Bulk Action Dropdown */}
        <div className="relative" ref={dropdownRef}>
          <PrimaryButton variant="outline_2" size="sm" onClick={() => setIsDropdownOpen(!isDropdownOpen)}>
            <span className="flex items-center gap-2">
              Bulk Action
              <ChevronDown className={`w-4 h-4 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </span>
          </PrimaryButton>

          {/* Dropdown menu */}
          {isDropdownOpen && (
            <div className="absolute top-full left-0 mt-1 w-40 bg-white dark:bg-dark-100 border border-gray-200 dark:border-dark-300 rounded-lg shadow-lg z-50">
              {bulkActionOptions.map((option) => (
                <button
                  key={option.key}
                  onClick={() => handleBulkAction(option.key)}
                  className="flex items-center gap-2 w-full px-3 py-2 text-sm text-left text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-dark-200 first:rounded-t-lg last:rounded-b-lg"
                >
                  <option.icon className="w-4 h-4" />
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Clear selection */}
        <PrimaryButton variant="outline_2" size="sm" onClick={onClearSelection}>
          <X className="w-4 h-4" />
        </PrimaryButton>
      </div>

      {/* Delete Confirmation Modal */}
      <OverlayModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        showCloseButton={false}
        maxWidth="max-w-md"
      >
        <div className="p-6 text-center">
          {/* Title */}
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
            Delete Records?
          </h2>

          {/* Subtitle */}
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Are you sure you want to delete {selectedCount} {selectedCount !== 1 ? 'records' : 'record'}?
          </p>

          {/* Confirmation Input */}
          <div className="text-left mb-4">
            <InputType1
              label='Type in "DELETE" to confirm'
              name="deleteConfirmText"
              type="text"
              value={deleteConfirmText}
              onChange={(e) => setDeleteConfirmText(e.target.value)}
              error={deleteConfirmText && deleteConfirmText !== 'DELETE' ? "You must type 'DELETE' to confirm." : ''}
              autoFocus
            />
          </div>

          {/* Buttons */}
          <div className="flex gap-3 mt-5 justify-end">
            <PrimaryButton
              variant="outline"
              size="sm"
              onClick={() => {
                setIsDeleteModalOpen(false);
                setDeleteConfirmText('');
              }}
            >
              Leave & Discard changes
            </PrimaryButton>
            <PrimaryButton
              variant="danger"
              size="sm"
              onClick={handleConfirmDelete}
              disabled={deleteConfirmText !== 'DELETE'}
            >
              Delete
            </PrimaryButton>
          </div>
        </div>
      </OverlayModal>
    </>
  );
};

export default BulkActions;
