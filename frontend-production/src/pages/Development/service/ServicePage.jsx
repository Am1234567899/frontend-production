import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import {
  useGetServiceQuery,
  useGetServicesQuery,
  useCreateServiceMutation,
  useUpdateServiceMutation,
} from '../api/developmentApi';
import ServiceForm from './ServiceForm';

const ServicePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  // Fetch service data for edit mode
  const {
    data: serviceData,
    isLoading: isFetchingService,
    error: fetchError,
  } = useGetServiceQuery(id, { skip: !isEditMode });

  // Fetch all services for parent dropdown
  const { data: allServicesData } = useGetServicesQuery({});

  // Mutations
  const [createService, { isLoading: isCreating }] = useCreateServiceMutation();
  const [updateService, { isLoading: isUpdating }] = useUpdateServiceMutation();

  const handleSubmit = async (serviceData, { setSubmitting }) => {
    try {
      if (isEditMode) {
        // Update existing service
        await updateService({ id, ...serviceData }).unwrap();
        toast.success('Service updated successfully!');
      } else {
        // Create new service
        await createService(serviceData).unwrap();
        toast.success('Service created successfully!');
      }
      navigate('/service');
    } catch (error) {
      console.error('Service submission error:', error);
      if (error.errors) {
        // Handle field-specific errors
        Object.entries(error.errors).forEach(([field, messages]) => {
          const message = Array.isArray(messages) ? messages[0] : messages;
          toast.error(`${field}: ${message}`);
        });
      } else {
        toast.error(isEditMode ? 'Failed to update service' : 'Failed to create service');
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleCancel = () => {
    navigate('/service');
  };

  // Loading state for edit mode
  if (isEditMode && isFetchingService) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-dark-200 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-white dark:bg-dark-100 rounded-lg shadow p-8">
            <div className="flex items-center justify-center">
              <div className="text-gray-600 dark:text-gray-400">Loading service data...</div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Error state for edit mode
  if (isEditMode && fetchError) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-dark-200 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-6">
            <p className="text-red-800 dark:text-red-200">
              Failed to load service data. Please try again later.
            </p>
            <button
              onClick={handleCancel}
              className="mt-4 px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
            >
              Back to Service List
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-128px)]  px-2 sm:px-2 lg:px-2">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-6 bg-bg_white">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            {isEditMode ? 'Edit Service' : 'Create Service'}
          </h1>
          <p className="mt-2 text-gray-600 dark:text-gray-400">
            {isEditMode
              ? 'Update service information and configuration'
              : 'Add a new service to your application'}
          </p>
        </div>

        {/* Form Card */}
        <div className="bg-white dark:bg-dark-100 rounded-lg shadow p-6">
          <ServiceForm
            initialValues={isEditMode ? serviceData : {}}
            onSubmit={handleSubmit}
            onCancel={handleCancel}
            loading={isCreating || isUpdating}
            mode={isEditMode ? 'edit' : 'create'}
            availableServices={allServicesData?.results || []}
          />
        </div>
      </div>
    </div>
  );
};

export default ServicePage;
