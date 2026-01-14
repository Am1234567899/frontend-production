import { X, ArrowRight } from 'lucide-react';
import { format } from 'date-fns';
import classNames from 'classnames';
import { createPortal } from 'react-dom';

const ModifiedDataModal = ({ data, onClose }) => {
  if (!data) return null;

  // Extract changes from the data
  const changes = data.changes || data.modified_fields || [];
  const changesArray = Array.isArray(changes) ? changes : Object.entries(changes).map(([field, values]) => ({
    field,
    old_value: values.old || values[0],
    new_value: values.new || values[1],
  }));

  return createPortal(
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black/50 z-[10000]"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-[10001] flex items-center justify-center p-4">
        <div
          className={classNames(
            'w-full max-w-lg bg-white dark:bg-dark-100 rounded-lg shadow-xl',
            'max-h-[80vh] flex flex-col'
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-border_color dark:border-border_color_dark">
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                Modification Details
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {format(new Date(data.modified_at || data.history_date), 'dd/MM/yyyy hh:mm a')}
                {data.modified_by && ` by ${data.modified_by}`}
              </p>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-200 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5 text-gray-500 dark:text-gray-400" />
            </button>
          </div>

          {/* Changes List */}
          <div className="flex-1 overflow-y-auto p-4">
            {changesArray.length === 0 ? (
              <p className="text-center text-gray-500 dark:text-gray-400 py-8">
                No detailed changes available
              </p>
            ) : (
              <div className="space-y-4">
                {changesArray.map((change, index) => (
                  <div
                    key={index}
                    className="p-3 rounded-lg bg-gray-50 dark:bg-dark-200"
                  >
                    {/* Field Name */}
                    <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2 capitalize">
                      {change.field?.replace(/_/g, ' ')}
                    </p>

                    {/* Old → New Values */}
                    <div className="flex items-center gap-3">
                      {/* Old Value */}
                      <div className="flex-1 p-2 rounded bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800">
                        <p className="text-xs text-red-600 dark:text-red-400 mb-1">Previous</p>
                        <p className="text-sm text-gray-900 dark:text-gray-100 break-words">
                          {change.old_value !== null && change.old_value !== undefined
                            ? String(change.old_value)
                            : <span className="italic text-gray-400">empty</span>}
                        </p>
                      </div>

                      <ArrowRight className="w-4 h-4 text-gray-400 flex-shrink-0" />

                      {/* New Value */}
                      <div className="flex-1 p-2 rounded bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800">
                        <p className="text-xs text-green-600 dark:text-green-400 mb-1">New</p>
                        <p className="text-sm text-gray-900 dark:text-gray-100 break-words">
                          {change.new_value !== null && change.new_value !== undefined
                            ? String(change.new_value)
                            : <span className="italic text-gray-400">empty</span>}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-4 py-3 border-t border-border_color dark:border-border_color_dark">
            <button
              onClick={onClose}
              className={classNames(
                'w-full px-4 py-2 rounded-lg transition-colors',
                'bg-gray-100 dark:bg-dark-200 text-gray-700 dark:text-gray-300',
                'hover:bg-gray-200 dark:hover:bg-dark-100'
              )}
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </>,
    document.body
  );
};

export default ModifiedDataModal;
