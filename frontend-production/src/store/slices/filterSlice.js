import { createSlice } from '@reduxjs/toolkit';

/**
 * Filter Slice - Persists filter criteria state across modal open/close
 * The filter state is only cleared when user explicitly clicks "Clear Filter"
 */

const initialState = {
  criteria: null, // null means uninitialized, let component create empty row
  patternString: '',
  activeFilters: null, // API payload for list filtering
};

const filterSlice = createSlice({
  name: 'filter',
  initialState,
  reducers: {
    setFilterState: (state, action) => {
      state.criteria = action.payload.criteria;
      state.patternString = action.payload.patternString || '';
    },
    setActiveFilters: (state, action) => {
      state.activeFilters = action.payload;
    },
    clearFilterState: (state) => {
      state.criteria = null;
      state.patternString = '';
      state.activeFilters = null;
    },
  },
});

export const { setFilterState, setActiveFilters, clearFilterState } = filterSlice.actions;

// Selectors
export const selectFilterState = (state) => state.filter;
export const selectFilterCriteria = (state) => state.filter.criteria;
export const selectFilterPatternString = (state) => state.filter.patternString;
export const selectActiveFilters = (state) => state.filter.activeFilters;

export default filterSlice.reducer;
