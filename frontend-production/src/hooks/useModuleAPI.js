import { useEffect, useMemo, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useGetModuleDataMutation } from '../services/user';
import {
  setCurrentModule,
  setModuleError,
  selectCurrentModule,
  selectCurrentModuleDataForForm,
  selectModuleError,
} from '../store/slices/currentModuleDataSlice';

export const useModuleAPI = () => {
  const dispatch = useDispatch();
  const location = useLocation();
  const currentModule = useSelector(selectCurrentModule);
  const currentModuleDataForForm = useSelector(selectCurrentModuleDataForForm);
  const error = useSelector(selectModuleError);
  const [getModuleData, { isLoading }] = useGetModuleDataMutation();

  const moduleSlug = useMemo(() => {
    const pathSegments = location.pathname.split('/').filter(Boolean);
    return pathSegments[0];
  }, [location.pathname]);

  const fetchModuleData = useCallback(async () => {
    if (!moduleSlug) return;
    try {
      const response = await getModuleData({
        module_slug: moduleSlug,
        source_page: 'list',
      }).unwrap();
      dispatch(setCurrentModule(response.module_data));
    } catch (err) {
      console.error('Error fetching module data:', err);
      dispatch(setModuleError(err?.data?.message || err?.message || 'Failed to fetch module data'));
      dispatch(setCurrentModule(null));
    }
  }, [moduleSlug, getModuleData, dispatch]);

  useEffect(() => {
    if (!moduleSlug) return;
    if (!currentModule || currentModule?.module_slug !== moduleSlug) {
      fetchModuleData();
    }
  }, [moduleSlug, currentModule, fetchModuleData]);

  return {
    currentModule,
    currentModuleDataForForm,
    isLoading: currentModule?.module_slug === moduleSlug ? false : isLoading,
    error,
    refetchModuleData: fetchModuleData,
  };
};
