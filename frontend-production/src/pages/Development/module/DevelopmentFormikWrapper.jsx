import { useState } from 'react';
import { Formik, Form } from 'formik';
import { useSelector } from 'react-redux';
import DynamicTabs from '../../../components/common/DynamicTabs';
import RenderBasicDetails from './RenderBasicDetails';
import RenderFieldConfig from './RenderFieldConfig';
import { validateBasicDetails, validateFieldConfig } from '../utils/validationHelpers';
import PrimaryButton from '../../../components/common/Button/PrimaryButton';

const DevelopmentFormikWrapper = ({
  initialValues,
  onSubmit,
  loading = false,
  mode = 'create',
}) => {
  const user = useSelector((state) => state.auth.user);
  const [activeTab, setActiveTab] = useState('Basic Details');

  // Custom validation function
  const validate = (values) => {
    const errors = {};

    // Validate Basic Details
    const basicDetailsErrors = validateBasicDetails(values);
    if (Object.keys(basicDetailsErrors).length > 0) {
      Object.assign(errors, basicDetailsErrors);
    }

    // Validate Field Config
    const fieldConfigErrors = validateFieldConfig(values.fieldConfig);
    if (Object.keys(fieldConfigErrors).length > 0) {
      errors.fieldConfig = fieldConfigErrors;
    }

    return errors;
  };

  // Prepare initial values with field config structure
  const formInitialValues = {
    service: initialValues?.service || '',
    module_name: initialValues?.module_name || '',
    module_code: initialValues?.module_code || '',
    module_desc: initialValues?.module_desc || '',
    module_type: initialValues?.module_type || 'master',
    module_mode: initialValues?.module_mode || 'external',
    module_slug: initialValues?.module_slug || '',
    primary_model_name: initialValues?.primary_model_name || '',
    position_index: initialValues?.position_index || '',
    display_flag: initialValues?.display_flag !== undefined ? initialValues.display_flag : true,
    disp_in_menu: initialValues?.disp_in_menu !== undefined ? initialValues.disp_in_menu : true,
    landingChoice: initialValues?.landingChoice || 'list',
    is_crud_module: initialValues?.is_crud_module !== undefined ? initialValues.is_crud_module : false,
    endpoints: initialValues?.endpoints
      ? Object.values(initialValues.endpoints)
      : [],
    fieldConfig: initialValues?.field_config || {
      'One to One': {
        'test_field_1': {
          id: 'default-o2o-1',
          display_name: 'Test Field',
          field_type: 'text',
          locked: false,
          display_def: true,
          read_only: false,
          mandatory: false,
          is_system_generated: false,
          unique: false,
          isHyperLink: false,
          left_pin: false,
          right_pin: false,
          options: [],
          options_cache: {},
          related_field_name: '',
          form_order_index: 1,
          list_view_order_index: 1,
          look_up_expressions: ['icontains', 'exact', 'in', 'isnull'],
          minWidth: '',
          maxWidth: '',
          maxLength: '',
          category: '',
          pararent_key: '',
          additional_label: '',
          description: '',
          isModified: false,
        },
      },
      'One to Many': {
        'test_field_1': {
          id: 'default-o2m-1',
          display_name: 'Test Field',
          field_type: 'text',
          locked: false,
          display_def: true,
          read_only: false,
          mandatory: false,
          is_system_generated: false,
          unique: false,
          isHyperLink: false,
          left_pin: false,
          right_pin: false,
          options: [],
          options_cache: {},
          related_field_name: '',
          form_order_index: 1,
          list_view_order_index: 1,
          look_up_expressions: ['icontains', 'exact', 'in', 'isnull'],
          minWidth: '',
          maxWidth: '',
          maxLength: '',
          category: '',
          pararent_key: '',
          additional_label: '',
          description: '',
          isModified: false,
        },
      },
      'Many to Many': {
        'test_field_1': {
          id: 'default-m2m-1',
          display_name: 'Test Field',
          field_type: 'text',
          locked: false,
          display_def: true,
          read_only: false,
          mandatory: false,
          is_system_generated: false,
          unique: false,
          isHyperLink: false,
          left_pin: false,
          right_pin: false,
          options: [],
          options_cache: {},
          related_field_name: '',
          form_order_index: 1,
          list_view_order_index: 1,
          look_up_expressions: ['icontains', 'exact', 'in', 'isnull'],
          minWidth: '',
          maxWidth: '',
          maxLength: '',
          category: '',
          pararent_key: '',
          additional_label: '',
          description: '',
          isModified: false,
        },
      },
    },
  };

  const handleSubmit = (values, { setSubmitting }) => {
    // Convert endpoints array to dictionary keyed by method_names
    const endpointsDict = {};
    (values.endpoints || []).forEach((endpoint) => {
      if (endpoint.method_names) {
        endpointsDict[endpoint.method_names] = endpoint;
      }
    });

    // Prepare data for submission
    const submissionData = {
      ...values,
      endpoints: endpointsDict,
      field_config: values.fieldConfig,
    };

    // Add user tracking fields
    if (mode === 'create') {
      submissionData.created_by = user?.id || user?.username;
    } else {
      submissionData.updated_by = user?.id || user?.username;
    }

    // Remove fieldConfig from root (it's already in field_config)
    delete submissionData.fieldConfig;

    onSubmit(submissionData, { setSubmitting });
  };

  return (
    <Formik
      initialValues={formInitialValues}
      validate={validate}
      onSubmit={handleSubmit}
      validateOnBlur={true}
      validateOnChange={false}
      enableReinitialize={true}
    >
      {({ values, errors, touched, handleChange, handleBlur, isSubmitting, setFieldValue }) => {
        // Check if Basic Details has errors
        const hasBasicDetailsErrors = Object.keys(errors).some(
          (key) => key !== 'fieldConfig'
        );

        // Navigate to next tab with validation
        const handleNext = () => {
          if (hasBasicDetailsErrors) {
            // Trigger validation display
            Object.keys(values).forEach((key) => {
              if (key !== 'fieldConfig') {
                handleBlur({ target: { name: key } });
              }
            });
            return;
          }
          setActiveTab('Field Configuration');
        };

        return (
          <Form className="flex flex-col h-full w-full">
            {/* Tab Header */}
            <div className="bg-white dark:bg-dark-100 px-6 pt-6 sticky top-0 z-1 border-b">
              <DynamicTabs
                tabKeys={['Basic Details', 'Field Configuration']}
                activeTab={activeTab}
                onSelect={setActiveTab}
              />
            </div>

            {/* Tab Content */}
            <div className=' h-full w-full' >
              {activeTab === 'Basic Details' && (
                <div className="flex-1 overflow-y-auto px-5 py-3 h-full w-full">
                  <RenderBasicDetails
                    values={values}
                    errors={errors}
                    touched={touched}
                    handleChange={handleChange}
                    handleBlur={handleBlur}
                    setFieldValue={setFieldValue}
                  />
                </div>
              )}

              {activeTab === 'Field Configuration' && (
                <div className="flex-1 overflow-y-auto h-full w-full">
                  <RenderFieldConfig
                    fieldConfig={values.fieldConfig}
                    setFieldConfig={(updater) => {
                      const newFieldConfig =
                        typeof updater === 'function' ? updater(values.fieldConfig) : updater;
                      setFieldValue('fieldConfig', newFieldConfig);
                    }}
                    errors={errors.fieldConfig || {}}
                  />
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="mt-2 sticky bottom-0 bg-white dark:bg-dark-100 p-3 border-t border-gray-200 dark:border-dark-200 flex items-center justify-end gap-4">
              {activeTab === 'Basic Details' && (
                <>
                  <PrimaryButton
                    variant="outline"
                    size="md"
                    onClick={() => window.history.back()}
                  >
                    Cancel
                  </PrimaryButton>
                  <PrimaryButton
                    variant="primary"
                    size="md"
                    onClick={handleNext}
                  >
                    Next
                  </PrimaryButton>
                </>
              )}

              {activeTab === 'Field Configuration' && (
                <>
                  <PrimaryButton
                    variant="outline"
                    size="md"
                    onClick={() => setActiveTab('Basic Details')}
                  >
                    Previous
                  </PrimaryButton>
                  <PrimaryButton
                    variant="outline"
                    size="md"
                    onClick={() => window.history.back()}
                  >
                    Cancel
                  </PrimaryButton>
                  <PrimaryButton
                    type="submit"
                    variant="primary"
                    size="md"
                    disabled={isSubmitting || loading}
                    isLoading={isSubmitting || loading}
                  >
                    {mode === 'create' ? 'Create Module' : 'Update Module'}
                  </PrimaryButton>
                </>
              )}
            </div>

          </Form>
        );
      }}
    </Formik>
  );
};

export default DevelopmentFormikWrapper;
