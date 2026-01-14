import {
  useLazyPostTeachersCustomListNewQuery,
  useDeleteTeacherMutation,
  useBulkDeleteTeachersMutation,
} from '../services/user/teachersApi';
import {
  useLazyPostClassroomsCustomListQuery,
  useDeleteClassroomMutation,
  useBulkActivateClassroomsMutation,
  useBulkApproveClassroomsMutation,
  useBulkDeleteClassroomsMutation,
  useBulkDeactivateClassroomsMutation,
  useBulkLockClassroomsMutation,
  useBulkUnapproveClassroomsMutation,
  useBulkUnlockClassroomsMutation,
} from '../services/user/classroomsApi';
import {
  useLazyPostServicesCustomListQuery,
  useLazyPostModulesCustomListQuery,
} from '../pages/Development/api/developmentApi';

/**
 * Hook to get module-specific API queries and mutations for list views
 * Calls all hooks at top level (React rules) and returns the appropriate one based on moduleSlug
 *
 * @param {string} moduleSlug - The module identifier (e.g., 'teacher', 'student')
 * @returns {Object} Object containing fetch function, result, and mutations
 */
export const useListViewQueryMutation = (moduleSlug) => {
  // Call all lazy query hooks at top level (unconditionally - React rules of hooks)
  const [fetchTeachers, teachersResult] = useLazyPostTeachersCustomListNewQuery();
  const [deleteTeacher] = useDeleteTeacherMutation();
  const [bulkDeleteTeachers] = useBulkDeleteTeachersMutation();

  const [fetchClassrooms, classroomsResult] = useLazyPostClassroomsCustomListQuery();
  const [deleteClassroom] = useDeleteClassroomMutation();
  const [bulkActivateClassrooms] = useBulkActivateClassroomsMutation();
  const [bulkApproveClassrooms] = useBulkApproveClassroomsMutation();
  const [bulkDeleteClassrooms] = useBulkDeleteClassroomsMutation();
  const [bulkDeactivateClassrooms] = useBulkDeactivateClassroomsMutation();
  const [bulkLockClassrooms] = useBulkLockClassroomsMutation();
  const [bulkUnapproveClassrooms] = useBulkUnapproveClassroomsMutation();
  const [bulkUnlockClassrooms] = useBulkUnlockClassroomsMutation();

  // Service and Module (Development)
  const [fetchServices, servicesResult] = useLazyPostServicesCustomListQuery();
  const [fetchModules, modulesResult] = useLazyPostModulesCustomListQuery();

  // Map module slug to its corresponding API functions and results
  const moduleApiMap = {
    teacher: {
      fetchList: fetchTeachers,
      listResult: teachersResult,
      deleteRecord: deleteTeacher,
      bulkDelete: bulkDeleteTeachers,
    },
    classroom: {
      fetchList: fetchClassrooms,
      listResult: classroomsResult,
      deleteRecord: deleteClassroom,
      bulkDelete: bulkDeleteClassrooms,
      bulkActivate: bulkActivateClassrooms,
      bulkApprove: bulkApproveClassrooms,
      bulkUnapprove: bulkUnapproveClassrooms,
      bulkDeactivate: bulkDeactivateClassrooms,
      bulkLock: bulkLockClassrooms,
      bulkUnlock: bulkUnlockClassrooms,
    },
    service: {
      fetchList: fetchServices,
      listResult: servicesResult,
      deleteRecord: null,
      bulkDelete: null,
    },
    module: {
      fetchList: fetchModules,
      listResult: modulesResult,
      deleteRecord: null,
      bulkDelete: null,
    },
    // Add more modules here as they are configured:
    // student: {
    //   fetchList: fetchStudents,
    //   listResult: studentsResult,
    //   deleteRecord: deleteStudent,
    //   bulkDelete: bulkDeleteStudents,
    // },
  };

  // Return the API for the requested module, or defaults if not configured
  return (
    moduleApiMap[moduleSlug] || {
      fetchList: null,
      listResult: { data: null, isLoading: false, isFetching: false, error: null },
      deleteRecord: null,
      bulkDelete: null,
      bulkActivate: null,
      bulkApprove: null,
      bulkUnapprove: null,
      bulkDeactivate: null,
      bulkLock: null,
      bulkUnlock: null,
    }
  );
};

/**
 * Helper to check if a module has API configuration
 * @param {string} moduleSlug - The module identifier
 * @returns {boolean} True if the module has API configuration
 */
export const getModuleApiConfig = (moduleSlug) => {
  const configuredModules = ['teacher', 'classroom', 'service', 'module'];
  return configuredModules.includes(moduleSlug);
};

export default useListViewQueryMutation;
