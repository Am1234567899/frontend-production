import { useState } from 'react';
import { useSelector } from 'react-redux';
import { GitBranch } from 'lucide-react';
import classNames from 'classnames';
import { useGetHistoryQuery } from '../api/commentHistoryApi';
import { selectCurrentModule } from '../../../store/slices/currentModuleDataSlice';
import VersionCard from './VersionCard';

const VersionTab = ({ id }) => {
  const [selectedVersion, setSelectedVersion] = useState(null);
  const currentModule = useSelector(selectCurrentModule);

  const serviceName = currentModule?.service_name || '';
  const moduleSlug = currentModule?.slug || '';

  // Using history query as versions are typically part of history
  const { data: versions, isLoading, error } = useGetHistoryQuery(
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
        Failed to load versions
      </div>
    );
  }

  const versionItems = Array.isArray(versions) ? versions : [];

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="sticky top-0 bg-gray-50 dark:bg-dark-200 px-4 py-2 border-b border-border_color dark:border-border_color_dark">
        <p className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">
          Version History
        </p>
      </div>

      {/* Version List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {versionItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 dark:text-gray-500 py-8">
            <GitBranch className="w-12 h-12 mb-2 opacity-50" />
            <p>No versions available</p>
          </div>
        ) : (
          versionItems.map((version, index) => (
            <VersionCard
              key={version.id || index}
              version={version}
              versionNumber={versionItems.length - index}
              isSelected={selectedVersion?.id === version.id}
              onClick={() => setSelectedVersion(version)}
            />
          ))
        )}
      </div>
    </div>
  );
};

export default VersionTab;
