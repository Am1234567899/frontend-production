import { useMemo } from 'react';
import { Formik, Form } from 'formik';
import { useModuleAPI } from '../../hooks/useModuleAPI';
import { TabbedFormFields, createEmptyRow } from '../../features/dynamic-form';
import { generateTeacherSchema } from './validationschema/teacherCreateSchema';

function TeacherForm() {
  const { currentModule, currentModuleDataForForm, isLoading } = useModuleAPI();

  console.log("currentModule==========>", currentModule);
  console.log("currentModuleDataForForm==========>", currentModuleDataForForm);

  // Convert O2O fields to use 'name' property that RenderInputField expects
  const moduleFields = useMemo(() => {
    const oneToOneFields = currentModuleDataForForm?.onetoone || [];
    return oneToOneFields.map(field => ({
      ...field,
      name: field.fieldName || field.name,
    }));
  }, [currentModuleDataForForm?.onetoone]);

  // Convert O2M fields
  const o2mFields = useMemo(() => {
    const fields = currentModuleDataForForm?.onetomany || [];
    return fields.map(field => ({
      ...field,
      name: field.fieldName || field.name,
    }));
  }, [currentModuleDataForForm?.onetomany]);

  // Build initial values from field config (including O2M array with one empty row)
  const initialValues = useMemo(() => {
    return {
      ...createEmptyRow(moduleFields),
      onetomany_data: o2mFields.length > 0 ? [createEmptyRow(o2mFields)] : [],
    };
  }, [moduleFields, o2mFields]);

  // Generate validate function using Teacher-specific schema
  const validateForm = useMemo(() => {
    return generateTeacherSchema(currentModuleDataForForm);
  }, [currentModuleDataForForm]);

  // Handle form submission
  const handleSubmit = (values) => {
    console.log('Form submitted:', values);
  };

  // Show loading state
  if (isLoading) {
    return <div className="p-4">Loading...</div>;
  }

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-gray-100">
        Teacher Form
      </h1>

      <Formik
        initialValues={initialValues}
        validate={validateForm}
        onSubmit={handleSubmit}
        enableReinitialize
        validateOnChange={true}
        validateOnBlur={true}
      >
        {() => (
          <Form>
            <TabbedFormFields
              oneToOneFields={moduleFields}
              oneToManyFields={o2mFields}
              oneToManyFieldName="onetomany_data"
              currentModuleData={currentModule}
              isEditing={false}
              gridClass="grid-cols-1 md:grid-cols-2 lg:grid-cols-3"
              fieldLayoutConfig={{
                sidebarField: 'photo',
                sidebarWidth: '300px',
                sidebarTabs: ['Personal Information'],

              }}
              showNavButtons={true}
              onCancel={() => console.log('Cancel clicked')}
              submitLabel="Create Teacher"
            />
          </Form>
        )}
      </Formik>
    </div>
  );
}

export default TeacherForm;