import { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import {
  useGetModuleQuery,
  useCreateModuleMutation,
  useUpdateModuleMutation,
} from '../api/developmentApi';
import DevelopmentFormikWrapper from './DevelopmentFormikWrapper';
import { prepareDataForSubmission } from '../utils/validationHelpers';

const DevelopmentForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  // Fetch module data if in edit mode
  const {
    data: moduleData,
    isLoading: isFetching,
    error: fetchError,
  } = useGetModuleQuery(id, {
    skip: !isEditMode,
  });

  // Mutations
  const [createModule, { isLoading: isCreating }] = useCreateModuleMutation();
  const [updateModule, { isLoading: isUpdating }] = useUpdateModuleMutation();

  // Handle fetch error
  useEffect(() => {
    if (fetchError) {
      toast.error('Failed to fetch module data');
      console.error('Fetch error:', fetchError);
    }
  }, [fetchError]);

  // Convert string booleans from API to actual booleans
  const convertBooleanFields = (data) => {
    if (!data) return data;

    const converted = { ...data };

    // Deep copy and convert field_config booleans
    if (converted.field_config) {
      const newFieldConfig = {};

      ['One to One', 'One to Many', 'Many to Many'].forEach((relationType) => {
        if (converted.field_config[relationType]) {
          newFieldConfig[relationType] = {};

          Object.keys(converted.field_config[relationType]).forEach((fieldName) => {
            // Create deep copy of field object to avoid read-only errors
            const field = { ...converted.field_config[relationType][fieldName] };

            // Convert boolean strings to actual booleans
            ['locked', 'display_def', 'read_only', 'mandatory', 'is_system_generated', 'unique', 'isHyperLink', 'left_pin', 'right_pin'].forEach(
              (boolKey) => {
                if (field[boolKey] === 'true') field[boolKey] = true;
                if (field[boolKey] === 'false') field[boolKey] = false;
              }
            );

            newFieldConfig[relationType][fieldName] = field;
          });
        } else {
          newFieldConfig[relationType] = {};
        }
      });

      converted.field_config = newFieldConfig;
    }

    return converted;
  };

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      // Prepare data for submission
      const submissionData = prepareDataForSubmission({
        basicDetails: values,
        fieldConfig: values.field_config,
      });

      let response;

      if (isEditMode) {
        // Update existing module
        response = await updateModule({ id, ...submissionData }).unwrap();
        toast.success('Module updated successfully!');
      } else {
        // Create new module
        response = await createModule(submissionData).unwrap();
        toast.success('Module created successfully!');
      }

      // Navigate to list view
      navigate('/module');
    } catch (error) {
      console.error('Submission error:', error);

      // Handle validation errors
      if (error.errors) {
        const errorMessages = Object.entries(error.errors)
          .map(([field, messages]) => {
            const messageText = Array.isArray(messages) ? messages.join(', ') : messages;
            return `${field}: ${messageText}`;
          })
          .join('; ');

        toast.error(`Validation error: ${errorMessages}`);
      } else if (error.data?.message) {
        toast.error(error.data.message);
      } else {
        toast.error(isEditMode ? 'Failed to update module' : 'Failed to create module');
      }
    } finally {
      setSubmitting(false);
    }
  };

  // Show loading state while fetching
  if (isEditMode && isFetching) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto"></div>
          <p className="mt-4 text-gray-600 dark:text-gray-400">Loading module...</p>
        </div>
      </div>
    );
  }

  // Prepare initial values
  const initialValues = isEditMode ? convertBooleanFields(moduleData) : null;
  return (
    <div className="min-h-[calc(100vh-70px)] bg-gray-50 dark:bg-dark-200  ">
      <DevelopmentFormikWrapper
        initialValues={initialValues}
        onSubmit={handleSubmit}
        loading={isCreating || isUpdating}
        mode={isEditMode ? 'update' : 'create'}
      />
    </div>
  );
};

export default DevelopmentForm;
