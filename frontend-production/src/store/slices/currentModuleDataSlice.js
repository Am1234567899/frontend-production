import { createSlice } from '@reduxjs/toolkit';

// Helper to convert string booleans to actual booleans
const parseFieldValue = (value) => {
  if (value === 'true') return true;
  if (value === 'false') return false;
  return value;
};

// Transform field object - convert string booleans to real booleans
const transformField = (field) => {
  const transformed = {};
  for (const [key, value] of Object.entries(field)) {
    transformed[key] = parseFieldValue(value);
  }
  return transformed;
};

const initialState = {
  currentModule: null,
  currentModuleDataForForm: {},
  error: null,
};

const currentModuleDataSlice = createSlice({
  name: 'currentModuleData',
  initialState,
  reducers: {
    setCurrentModule: (state, action) => {
      state.currentModule = action.payload;
      state.error = null;

      // Transform field_config to currentModuleDataForForm
      const fieldConfig = action.payload?.field_config;
      if (fieldConfig) {
        state.currentModuleDataForForm = {
          onetoone: Object.entries(fieldConfig['One to One'] || {}).map(([key, value]) => ({
            ...transformField(value),
            fieldName: key,
            identifier: 'onetoone'
          })),
          onetomany: Object.entries(fieldConfig['One to Many'] || {}).map(([key, value]) => ({
            ...transformField(value),
            fieldName: key,
            identifier: 'onetomany'
          })),
          manytomany: Object.entries(fieldConfig['Many to Many'] || {}).map(([key, value]) => ({
            ...transformField(value),
            fieldName: key,
            identifier: 'manytomany'
          }))
        };
      } else {
        state.currentModuleDataForForm = {};
      }
    },
    clearCurrentModule: (state) => {
      state.currentModule = null;
      state.currentModuleDataForForm = {};
    },
    setModuleError: (state, action) => {
      state.error = action.payload;
    },
    clearModuleError: (state) => {
      state.error = null;
    },
  },
});

export const { setCurrentModule, clearCurrentModule, setModuleError, clearModuleError } = currentModuleDataSlice.actions;

export const selectCurrentModule = (state) => state.currentModuleData.currentModule;
export const selectCurrentModuleDataForForm = (state) => state.currentModuleData.currentModuleDataForForm;
export const selectModuleError = (state) => state.currentModuleData.error;

export default currentModuleDataSlice.reducer;
