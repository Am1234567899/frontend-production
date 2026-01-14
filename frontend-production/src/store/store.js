import { configureStore } from '@reduxjs/toolkit';
import { authApi } from '../services/authApi';
import { userApi, teachersApi, classroomsApi } from '../services/user';
import { developmentApi } from '../pages/Development/api/developmentApi';
import { dropdownApi } from '../features/dropdown';
import { dataTableApi } from '../features/data-table';
import { commentHistoryApi } from '../features/comment-history';
import authReducer from './slices/authSlice';
import currentModuleDataReducer from './slices/currentModuleDataSlice';
import filterReducer from './slices/filterSlice';
import { themeReducer } from '../features/theme-lib';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    currentModuleData: currentModuleDataReducer,
    filter: filterReducer,
    theme: themeReducer,
    [authApi.reducerPath]: authApi.reducer,
    [userApi.reducerPath]: userApi.reducer,
    [teachersApi.reducerPath]: teachersApi.reducer,
    [classroomsApi.reducerPath]: classroomsApi.reducer,
    [developmentApi.reducerPath]: developmentApi.reducer,
    [dropdownApi.reducerPath]: dropdownApi.reducer,
    [dataTableApi.reducerPath]: dataTableApi.reducer,
    [commentHistoryApi.reducerPath]: commentHistoryApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        // Ignore these action types if needed
        ignoredActions: ['auth/login/fulfilled', 'auth/logout/fulfilled'],
      },
    }).concat(authApi.middleware, userApi.middleware, teachersApi.middleware, classroomsApi.middleware, developmentApi.middleware, dropdownApi.middleware, dataTableApi.middleware, commentHistoryApi.middleware),
  devTools: import.meta.env.MODE !== 'production',
});

export default store;
