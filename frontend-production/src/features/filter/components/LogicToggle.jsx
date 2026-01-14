import { RefreshCw } from 'lucide-react';
import classNames from 'classnames';

const LogicToggle = ({
  value = 'AND',
  onChange,
  disabled = false,
  className = '',
}) => {
  const handleToggle = () => {
    if (disabled) return;
    onChange(value === 'AND' ? 'OR' : 'AND');
  };

  return (
    <div className={classNames('flex items-center', className)}>
      {/* Single continuous vertical line connecting row circles */}
      <div className="flex items-center w-8 justify-center p-0 m-0">
        <div className="w-px h-6 bg-gray-300 dark:bg-gray-600" />
      </div>

      {/* Logic toggle button */}
      <button
        type="button"
        onClick={handleToggle}
        disabled={disabled}
        className={classNames(
          'inline-flex items-center gap-1 px-2 py-0.5 text-xs font-semibold rounded transition-all duration-200',
          {
            'text-primary-600 dark:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 cursor-pointer':
              !disabled,
            'text-gray-400 cursor-not-allowed': disabled,
          }
        )}
      >
        <span className="uppercase">{value}</span>
        <RefreshCw className="w-3 h-3" />
      </button>
    </div>
  );
};

export default LogicToggle;
