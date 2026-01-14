import { useMemo } from 'react';
import { Formik, Form } from 'formik';
import { useParams, useNavigate } from 'react-router-dom';
import { useModuleAPI } from '../../hooks/useModuleAPI';
import { OneToOneFields, createEmptyRow, transformApiDataForUI } from '../../features/dynamic-form';
import { generateClassroomSchema } from './validationschema/classroomCreateSchema';
import {
  useCreateClassroomMutation,
  useUpdateClassroomMutation,
  useGetClassroomQuery,
} from '../../services/user/classroomsApi';
import toast from 'react-hot-toast';
import MainCard from '../../components/common/Card/MainCard';
import PrimaryButton from '../../components/common/Button/PrimaryButton';
import FormHeader from '../../components/common/FormHeader';
import { useTheme } from '../../features/theme-lib';

function ClassroomForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const { textSize } = useTheme()
  const { currentModule, currentModuleDataForForm, isLoading } = useModuleAPI();

  // API mutations
  const [createClassroom, { isLoading: isCreating }] = useCreateClassroomMutation();
  const [updateClassroom, { isLoading: isUpdating }] = useUpdateClassroomMutation();

  // Fetch classroom data if editing
  const { data: classroomData, isLoading: isFetchingClassroom } = useGetClassroomQuery(id, {
    skip: !isEditing,
  });


  // Convert O2O fields to use 'name' property that RenderInputField expects
  // Filter out system-generated fields
  const moduleFields = useMemo(() => {
    const oneToOneFields = currentModuleDataForForm?.onetoone || [];
    return oneToOneFields
      .filter(field => !field.is_system_generated)
      .map(field => ({
        ...field,
        name: field.fieldName || field.name,
      }));
  }, [currentModuleDataForForm?.onetoone]);

  // Split fields into regular, status (header), and boolean (form) fields
  const { regularFields, statusFields, booleanFields } = useMemo(() => {
    const regular = [];
    const status = [];
    const boolean = [];
    const statusFieldNames = ['is_active', 'is_lock', 'is_approve'];
    moduleFields.forEach(field => {
      const type = field.fieldType || field.field_type;
      const fieldName = field.fieldName || field.name;

      if (type === 'boolean' || type === 'BOOLEAN') {
        if (statusFieldNames.includes(fieldName)) {
          status.push(field);
        } else {
          regular.push(field);
        }
      } else {
        regular.push(field);
      }
    });
    return { regularFields: regular, statusFields: status, booleanFields: boolean };
  }, [moduleFields]);

  // Build initial values from field config (including O2M array with one empty row)
  const initialValues = useMemo(() => {
    if (isEditing && classroomData) {
      return transformApiDataForUI(classroomData, moduleFields);
    }
    // Default empty values for create mode
    return createEmptyRow(moduleFields);
  }, [moduleFields, isEditing, classroomData]);

  // Generate validate function using Classroom-specific schema
  const validateForm = useMemo(() => {
    return generateClassroomSchema(currentModuleDataForForm);
  }, [currentModuleDataForForm]);

  // Handle form submission
  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      if (isEditing) {
        // Update existing classroom
        await updateClassroom({ id, data: values }).unwrap();
        toast.success('Classroom updated successfully!');
      } else {
        // Create new classroom
        await createClassroom(values).unwrap();
        toast.success('Classroom created successfully!');
      }
      // Navigate back to classroom list
      navigate('/classroom');
    } catch (error) {
      console.error('Failed to save classroom:', error);
      toast.error(error?.data?.message || 'Failed to save classroom. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };
  // Show loading state
  if (isLoading || isFetchingClassroom) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500" />
      </div>
    );
  }

  return (
    <div className="p-4 bg-content-gradient min-h-[calc(100vh-65px)]">
      <Formik
        initialValues={initialValues}
        validate={validateForm}
        onSubmit={handleSubmit}
        enableReinitialize
        validateOnChange={true}
        validateOnBlur={true}
      >
        {({ values, setFieldValue }) => {
          return (
            <Form>

              {/* Form Header with Status Dropdown */}
              <FormHeader
                title={isEditing ? 'Edit Classroom' : 'Create Classroom'}
                onClose={() => navigate('/classroom')}
                statusFields={statusFields}
                values={values}
                setFieldValue={setFieldValue}
                id={id}
                isEditing={isEditing}
                created_by_detail={{
                  ...classroomData?.created_by_detail,
                  created_at: classroomData?.created_at,
                }}
              />

              <MainCard className="w-full mx-auto p-6 ">
                {/* Regular fields - single column */}
                <OneToOneFields
                  moduleFields={regularFields}
                  currentModuleData={currentModule}
                  isEditing={isEditing}
                  gridClass="grid-cols-1 sm:grid-cols-2 p-5"
                  childClassName="sm:last:col-span-2"
                />
              </MainCard>
              {/* Buttons */}
              <div className="flex justify-end gap-4 mt-6 pt-4 border-t border-gray-200 dark:border-dark-200">
                <PrimaryButton
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/classroom')}
                >
                  Cancel
                </PrimaryButton>
                <PrimaryButton
                  type="submit"
                  variant="primary"
                  isLoading={isCreating || isUpdating}
                >
                  {isEditing ? 'Update Classroom' : 'Save Classroom'}
                </PrimaryButton>
              </div>
            </Form>
          )
        }}
      </Formik>
    </div>
  );
}

export default ClassroomForm;
