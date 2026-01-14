import { DENSITY_STYLES } from '../../utils/defaults';

/**
 * Loading skeleton for DataTable
 */
const TableSkeleton = ({
  columns = 5,
  rows = 5,
  density = 'normal',
  showToolbar = false,
  showPagination = false,
}) => {
  const densityStyle = DENSITY_STYLES[density] || DENSITY_STYLES.normal;

  return (
    <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-dark-200 bg-white dark:bg-dark-100">
      {/* Toolbar skeleton */}
      {showToolbar && (
        <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-dark-200">
          <div className="h-9 w-64 bg-gray-200 dark:bg-dark-300 rounded skeleton-shimmer" />
          <div className="flex gap-2">
            <div className="h-9 w-24 bg-gray-200 dark:bg-dark-300 rounded skeleton-shimmer" />
            <div className="h-9 w-24 bg-gray-200 dark:bg-dark-300 rounded skeleton-shimmer" />
          </div>
        </div>
      )}

      {/* Table skeleton */}
      <div className="overflow-auto">
        <table className="w-full">
          {/* Header skeleton */}
          <thead className="bg-gray-50 dark:bg-dark-200">
            <tr className="border-b border-gray-200 dark:border-dark-200">
              {[...Array(columns)].map((_, i) => (
                <th key={i} className={`${densityStyle.headerPadding} text-left`}>
                  <div
                    className="h-4 bg-gray-200 dark:bg-dark-300 rounded skeleton-shimmer"
                    style={{ width: `${60 + Math.random() * 40}%` }}
                  />
                </th>
              ))}
            </tr>
          </thead>

          {/* Body skeleton */}
          <tbody className="divide-y divide-gray-200 dark:divide-dark-200">
            {[...Array(rows)].map((_, rowIndex) => (
              <tr key={rowIndex}>
                {[...Array(columns)].map((_, colIndex) => (
                  <td key={colIndex} className={densityStyle.cellPadding}>
                    <div
                      className="h-4 bg-gray-200 dark:bg-dark-300 rounded skeleton-shimmer"
                      style={{
                        width: `${40 + Math.random() * 50}%`,
                        animationDelay: `${(rowIndex * columns + colIndex) * 0.05}s`,
                      }}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination skeleton */}
      {showPagination && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-200 dark:border-dark-200">
          <div className="h-4 w-32 bg-gray-200 dark:bg-dark-300 rounded skeleton-shimmer" />
          <div className="flex gap-2">
            <div className="h-8 w-8 bg-gray-200 dark:bg-dark-300 rounded skeleton-shimmer" />
            <div className="h-8 w-8 bg-gray-200 dark:bg-dark-300 rounded skeleton-shimmer" />
            <div className="h-8 w-8 bg-gray-200 dark:bg-dark-300 rounded skeleton-shimmer" />
            <div className="h-8 w-8 bg-gray-200 dark:bg-dark-300 rounded skeleton-shimmer" />
          </div>
        </div>
      )}
    </div>
  );
};

export default TableSkeleton;
