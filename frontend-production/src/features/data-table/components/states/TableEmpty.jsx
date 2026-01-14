import { Database } from 'lucide-react';
import { TABLE_DEFAULTS } from '../../utils/defaults';

/**
 * Empty state for DataTable
 */
const TableEmpty = ({
  message = TABLE_DEFAULTS.emptyMessage,
  subMessage = TABLE_DEFAULTS.emptySubMessage,
  icon: Icon = Database,
  action,
  actionLabel,
  onAction,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      {/* Icon */}
      <div className="w-16 h-16 mb-4 rounded-full bg-gray-100 dark:bg-dark-200 flex items-center justify-center">
        <Icon className="w-8 h-8 text-gray-400 dark:text-gray-500" />
      </div>

      {/* Message */}
      <h3 className="text-lg font-medium text-gray-900 dark:text-gray-100 mb-1">
        {message}
      </h3>

      {/* Sub message */}
      {subMessage && (
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 max-w-sm">
          {subMessage}
        </p>
      )}

      {/* Action button */}
      {action && (
        <button
          onClick={onAction}
          className="inline-flex items-center px-4 py-2 rounded-lg bg-primary-500 text-white hover:bg-primary-600 transition-colors duration-150 text-sm font-medium"
        >
          {actionLabel || action}
        </button>
      )}
    </div>
  );
};

export default TableEmpty;
