import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGetServicesQuery } from '../api/developmentApi';
import Table from '../../../components/common/Table';
import Input from '../../../components/forms/Input';
import ButtonWithIcon from '../../../components/common/Button/ButtonWithIcon';
import { PlusIcon } from 'lucide-react';

const ServiceList = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [searchTerm, setSearchTerm] = useState('');

  // Fetch services with pagination and search
  const {
    data: servicesData,
    isLoading,
    error,
  } = useGetServicesQuery({
    page: currentPage,
    page_size: pageSize,
    search: searchTerm,
  });

  // Fetch all services for parent name lookup (without pagination)
  const { data: allServicesData } = useGetServicesQuery({});

  const handlePaginationChange = (newPage, newPageSize) => {
    setCurrentPage(newPage);
    setPageSize(newPageSize);
  };

  const handleSearch = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1); // Reset to first page on search
  };

  const handleCreate = () => {
    navigate('/service/create');
  };

  const handleEdit = (service) => {
    navigate(`/service/${service.id}`);
  };

  // Get parent service name by ID
  const getParentServiceName = (parentId) => {
    if (!parentId || !allServicesData?.results) return '-';
    const parent = allServicesData.results.find((s) => s.id === parentId);
    return parent ? parent.service_name : '-';
  };

  // Define table columns
  const columns = [
    {
      key: 'service_name',
      label: 'Service Name',
      width: '200px',
      render: (value) => (
        <span className="font-medium text-gray-900 dark:text-gray-100">{value}</span>
      ),
    },
    {
      key: 'service_slug',
      label: 'Slug',
      width: '150px',
      render: (value) => (
        <span className="font-mono text-sm text-gray-700 dark:text-gray-300">{value}</span>
      ),
    },
    {
      key: 'service_description',
      label: 'Description',
      width: '250px',
      wrap: true,
      render: (value) => (
        <span className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
          {value || '-'}
        </span>
      ),
    },
    {
      key: 'position_index',
      label: 'Position',
      width: '100px',
      render: (value) => (
        <span className="text-sm text-gray-700 dark:text-gray-300">{value}</span>
      ),
    },
    {
      key: 'parent_service',
      label: 'Parent Service',
      width: '150px',
      render: (value) => (
        <span className="text-sm text-gray-600 dark:text-gray-400">
          {getParentServiceName(value)}
        </span>
      ),
    },
  ];

  // Define actions for each row
  const rowActions = (service) => (
    <button
      onClick={() => handleEdit(service)}
      className="px-3 py-1 text-sm bg-primary-500 hover:bg-primary-600 text-white rounded transition"
      title="Edit service"
    >
      Edit
    </button>
  );

  return (
    <div className="min-h-screen bg-bg_light_main_2 dark:bg-bg_dark_main_2 px-1 sm:px-1 lg:px-3 overflow-y-auto">
      <div className="max-w-7xl mx-auto h-full">
        {/* Header with Create Button */}
        <div className="border-b flex items-center w-full justify-between py-4">
          <h1 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Services</h1>
          <ButtonWithIcon
            Icon={PlusIcon}
            text="Create New Service"
            onClick={handleCreate}
          />
        </div>

        <div className="mt-6 space-y-6">
          {error && (
            <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
              <p className="text-red-800 dark:text-red-200">
                Failed to load services. Please try again later.
              </p>
            </div>
          )}

          {/* Table */}
          <div className="bg-white dark:bg-dark-100 rounded-lg shadow">
            <Table
              columns={columns}
              data={servicesData?.results || []}
              loading={isLoading}
              emptyMessage="No services found"
              actions={rowActions}
              pagination={true}
              totalCount={servicesData?.count || 0}
              onPaginationChange={handlePaginationChange}
              pageSizeOptions={[10, 25, 50, 100]}
              showSerialNumber={true}
              maxHeight="calc(100vh - 400px)"
            />
          </div>

          {/* Stats Footer */}
          {servicesData?.results && (
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Showing {servicesData.results.length} of {servicesData.count} services
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ServiceList;
