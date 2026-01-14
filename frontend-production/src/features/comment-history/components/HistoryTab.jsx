import { useState } from 'react';
import { useSelector } from 'react-redux';
import { format } from 'date-fns';
import { Clock, User, ChevronRight } from 'lucide-react';
import classNames from 'classnames';
import { useGetHistoryQuery } from '../api/commentHistoryApi';
import { selectCurrentModule } from '../../../store/slices/currentModuleDataSlice';
import ModifiedDataModal from './ModifiedDataModal';

const HistoryTab = ({ id, created_by_detail }) => {
  const [selectedHistory, setSelectedHistory] = useState(null);
  const currentModule = useSelector(selectCurrentModule);

  const serviceName = currentModule?.service_name || '';
  const moduleSlug = currentModule?.slug || '';

  const { data: history, isLoading, error } = useGetHistoryQuery(
    { id, serviceName, moduleSlug },
    { skip: !id || !serviceName || !moduleSlug }
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full text-red-500">
        Failed to load history
      </div>
    );
  }

  const historyItems = Array.isArray(history) ? history : [];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="sticky top-0 bg-gray-50 dark:bg-dark-200 px-4 py-2 border-b border-border_color dark:border-border_color_dark">
        <div className="flex text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          <span className="flex-1">Date</span>
          <span className="flex-1">Details</span>
        </div>
      </div>

      {/* History List */}
      <div className="flex-1 overflow-y-auto">
        {historyItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 dark:text-gray-500 py-8">
            <Clock className="w-12 h-12 mb-2 opacity-50" />
            <p>No history available</p>
          </div>
        ) : (
          historyItems.map((item, index) => (
            <div
              key={item.id || index}
              onClick={() => setSelectedHistory(item)}
              className={classNames(
                'flex items-center px-4 py-3 cursor-pointer',
                'border-b border-border_color dark:border-border_color_dark',
                'hover:bg-gray-50 dark:hover:bg-dark-200 transition-colors'
              )}
            >
              <div className="flex-1">
                <p className="text-sm text-gray-900 dark:text-gray-100">
                  {format(new Date(item.modified_at || item.history_date), 'dd/MM/yyyy')}
                </p>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {format(new Date(item.modified_at || item.history_date), 'hh:mm a')}
                </p>
              </div>
              <div className="flex-1 flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-900 dark:text-gray-100">
                    Modified by {item.modified_by || item.history_user || 'Unknown'}
                  </p>
                  <p className="text-xs text-primary-500">
                    {item.changes_count || 0} field(s) changed
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-gray-400" />
              </div>
            </div>
          ))
        )}
      </div>

      {/* Created Info Footer */}
      {created_by_detail && (
        <div className="px-4 py-3 bg-gray-50 dark:bg-dark-200 border-t border-border_color dark:border-border_color_dark">
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <User className="w-4 h-4" />
            <span>
              Created by{' '}
              <span className="font-medium text-gray-900 dark:text-gray-100">
                {created_by_detail.first_name || created_by_detail.username || 'Unknown'}
              </span>
              {created_by_detail.created_at && (
                <span className="ml-1">
                  on {format(new Date(created_by_detail.created_at), 'dd/MM/yyyy hh:mm a')}
                </span>
              )}
            </span>
          </div>
        </div>
      )}

      {/* Modified Data Modal */}
      {selectedHistory && (
        <ModifiedDataModal
          data={selectedHistory}
          onClose={() => setSelectedHistory(null)}
        />
      )}
    </div>
  );
};

export default HistoryTab;
