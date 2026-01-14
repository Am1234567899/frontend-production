import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGetModulesQuery } from '../api/developmentApi';
import Table from '../../../components/common/Table';
import Input from '../../../components/forms/Input';
import ButtonWithIcon from '../../../components/common/Button/ButtonWithIcon';
import { PlusIcon } from 'lucide-react';

const ModuleList = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch modules with pagination and search
  const {
    data: modulesData,
    isLoading,
    error,
  } = useGetModulesQuery({
    page: currentPage,
    page_size: pageSize,
    search: searchTerm,
  });

  const handlePaginationChange = (newPage, newPageSize) => {
    setCurrentPage(newPage);
    setPageSize(newPageSize);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page on search
  };

  const handleCreate = () => {
    navigate('/module/create');
  };

  const handleEdit = (module) => {
    navigate(`/module/${module.id}`);
  };
  // Define table columns
  const columns = [
    {
      key: 'module_name',
      label: 'Module Name',
      width: '200px',
      render: (value) => (
        <span className="font-medium text-gray-900 dark:text-gray-100">{value}</span>
      ),
    },
    {
      key: 'module_code',
      label: 'Module Code',
      width: '150px',
      render: (value) => (
        <span className="font-mono text-sm text-gray-700 dark:text-gray-300">{value}</span>
      ),
    },
    {
      key: 'service',
      label: 'Service',
      width: '150px',
    },
    {
      key: 'module_type',
      label: 'Type',
      width: '120px',
      render: (value) => (
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${value === 'master'
            ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200'
            : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
            }`}
        >
          {value}
        </span>
      ),
    },
    {
      key: 'module_mode',
      label: 'Mode',
      width: '120px',
      render: (value) => (
        <span
          className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${value === 'internal'
            ? 'bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200'
            : 'bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-200'
            }`}
        >
          {value}
        </span>
      ),
    },
    {
      key: 'display_flag',
      label: 'Display',
      width: '100px',
      render: (value) => (
        <span
          className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${value
            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
            : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
            }`}
        >
          {value ? 'Yes' : 'No'}
        </span>
      ),
    },
    {
      key: 'disp_in_menu',
      label: 'In Menu',
      width: '100px',
      render: (value) => (
        <span
          className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${value
            ? 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
            : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300'
            }`}
        >
          {value ? 'Yes' : 'No'}
        </span>
      ),
    },
    {
      key: 'module_desc',
      label: 'Description',
      width: '250px',
      wrap: true,
      render: (value) => (
        <span className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
          {value || '-'}
        </span>
      ),
    },
  ];

  // Define actions for each row
  const rowActions = (module) => (
    <button
      onClick={() => handleEdit(module)}
      className="px-3 py-1 text-sm bg-primary-500 hover:bg-primary-600 text-white rounded transition"
      title="Edit module"
    >
      Edit
    </button>
    // <PrimaryButton variant="primary">Primary</PrimaryButton>
  );

  return (
    <div className="min-h-screen bg-bg_light_main_2 dark:bg-bg_dark_main_2 px-1 sm:px-1 lg:px-3 overflow-y-auto">
      <div className="max-w-7xl mx-auto h-full">
        {/* Header with Create Button */}
        <div className="border-b flex items-center w-full justify-between py-4">
          <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Modules</h1>
          <ButtonWithIcon
            Icon={PlusIcon}
            text="Create New Module"
            onClick={handleCreate}
          />
        </div>

        <div className="mt-6 space-y-6">
          {/* Error State */}
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <p className="text-red-800 dark:text-red-200">
                Failed to load modules. Please try again later.
              </p>
            </div>
          )}

          {/* Table */}
          <div className="bg-white dark:bg-dark-100 rounded-lg shadow">
            <Table
              columns={columns}
              data={modulesData?.results || []}
              loading={isLoading}
              emptyMessage="No modules found"
              actions={rowActions}
              pagination={true}
              totalCount={modulesData?.count || 0}
              onPaginationChange={handlePaginationChange}
              pageSizeOptions={[10, 25, 50, 100]}
              showSerialNumber={true}
              maxHeight="calc(100vh - 400px)"
            />
          </div>

          {/* Stats Footer */}
          {modulesData?.results && (
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Showing {modulesData.results.length} of {modulesData.count} modules
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ModuleList;
