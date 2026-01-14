import { format } from 'date-fns';
import { GitCommit, User, Calendar } from 'lucide-react';
import classNames from 'classnames';

const VersionCard = ({ version, versionNumber, isSelected, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={classNames(
        'p-4 rounded-lg border cursor-pointer transition-all duration-200',
        {
          'border-primary-500 bg-primary-50 dark:bg-primary-900/20': isSelected,
          'border-border_color dark:border-border_color_dark bg-white dark:bg-dark-100 hover:border-primary-300 dark:hover:border-primary-700': !isSelected,
        }
      )}
    >
      {/* Version Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <GitCommit className={classNames(
            'w-5 h-5',
            isSelected ? 'text-primary-500' : 'text-gray-400 dark:text-gray-500'
          )} />
          <span className={classNames(
            'font-semibold',
            isSelected ? 'text-primary-600 dark:text-primary-400' : 'text-gray-900 dark:text-gray-100'
          )}>
            Version {versionNumber}
          </span>
        </div>
        {version.history_type && (
          <span className={classNames(
            'px-2 py-0.5 text-xs rounded-full',
            version.history_type === '+'
              ? 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400'
              : version.history_type === '~'
              ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'
              : 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400'
          )}>
            {version.history_type === '+' ? 'Created' : version.history_type === '~' ? 'Modified' : 'Deleted'}
          </span>
        )}
      </div>

      {/* Version Details */}
      <div className="space-y-2 text-sm">
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
          <User className="w-4 h-4" />
          <span>
            {version.modified_by || version.history_user || 'Unknown User'}
          </span>
        </div>
        <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
          <Calendar className="w-4 h-4" />
          <span>
            {format(new Date(version.modified_at || version.history_date), 'dd/MM/yyyy hh:mm a')}
          </span>
        </div>
      </div>

      {/* Changes Summary */}
      {version.changes_count > 0 && (
        <div className="mt-3 pt-3 border-t border-border_color dark:border-border_color_dark">
          <span className="text-xs text-primary-500">
            {version.changes_count} field(s) changed
          </span>
        </div>
      )}
    </div>
  );
};

export default VersionCard;
