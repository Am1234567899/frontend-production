import { Formik, Form } from 'formik';
import { useSelector } from 'react-redux';
import { Network } from 'lucide-react';
import Input from '../../../components/forms/Input';
import Textarea from '../../../components/forms/Textarea';
import { DropdownSelect } from '../../../features/dropdown';
import { validateServiceForm } from '../utils/serviceValidationHelpers';
import InputType1 from '../../../components/common/Input/InputType1';

const ServiceForm = ({
  initialValues = {},
  onSubmit,
  onCancel,
  loading = false,
  mode = 'create',
  availableServices = [],
}) => {
  const user = useSelector((state) => state.auth.user);

  const formInitialValues = {
    service_name: initialValues?.service_name || '',
    service_slug: initialValues?.service_slug || '',
    service_description: initialValues?.service_description || '',
    position_index: initialValues?.position_index !== undefined ? initialValues.position_index : 1,
    parent_service: initialValues?.parent_service || null,
  };

  const handleSubmit = (values, { setSubmitting }) => {
    // Prepare data for submission
    const submissionData = {
      ...values,
      position_index: Number(values.position_index),
      parent_service: values.parent_service ? Number(values.parent_service) : null,
    };

    // Add user tracking fields
    if (mode === 'create') {
      submissionData.created_by = user?.id || user?.username;
    } else {
      submissionData.updated_by = user?.id || user?.username;
    }

    onSubmit(submissionData, { setSubmitting });
  };

  // Filter out current service from parent options (prevent circular reference)
  const parentServiceOptions = availableServices
    .filter((service) => mode === 'edit' ? service.id !== initialValues?.id : true)
    .map((service) => ({
      value: service.id,
      label: service.service_name,
    }));

  return (
    <Formik
      initialValues={formInitialValues}
      validate={validateServiceForm}
      onSubmit={handleSubmit}
      validateOnBlur={true}
      validateOnChange={false}
      enableReinitialize={true}
    >
      {({ values, errors, touched, handleChange, handleBlur, isSubmitting }) => (
        <Form className="space-y-4 inline-flex flex-col w-full">
          {/* Service Name */}
          <InputType1
            label="Service Name"
            name="service_name"
            value={values.service_name}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.service_name && errors.service_name}
            placeholder="Enter service name"
            required
          />

          {/* Service Slug */}
          <InputType1
            label="Service Slug"
            name="service_slug"
            value={values.service_slug}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.service_slug && errors.service_slug}
            placeholder="e.g., my-service-slug"
            helperText="Only lowercase letters, numbers, hyphens, and underscores"
            required
          />

          {/* Service Description */}
          <Textarea
            label="Service Description"
            name="service_description"
            value={values.service_description}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.service_description && errors.service_description}
            placeholder="Enter service description (optional)"
            rows={3}
          />

          {/* Position Index */}
          <InputType1
            label="Position Index"
            name="position_index"
            type="number"
            value={values.position_index}
            onChange={handleChange}
            onBlur={handleBlur}
            error={touched.position_index && errors.position_index}
            placeholder="Enter position index"
            min="0"
            required
          />

          {/* Parent Service */}
          <DropdownSelect
            label="Parent Service"
            icon={Network}
            name="parent_service"
            value={values.parent_service || ''}
            onChange={(value) => setFieldValue('parent_service', value)}
            onBlur={handleBlur}
            error={touched.parent_service && errors.parent_service}
            options={[
              { value: '', label: 'None (Root Service)' },
              ...parentServiceOptions,
            ]}
            placeholder="Search services"
            searchable={true}
          />

          {/* Form Actions */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-200 dark:border-dark-200">
            <button
              type="button"
              onClick={onCancel}
              disabled={isSubmitting || loading}
              className="px-4 py-2 border border-gray-300 dark:border-dark-200 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-dark-200 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSubmitting || loading}
              className="px-4 py-2 bg-primary-500 hover:bg-primary-600 text-white rounded-lg transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting || loading
                ? 'Saving...'
                : mode === 'create'
                  ? 'Create Service'
                  : 'Update Service'}
            </button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default ServiceForm;
