import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  categories: [],
  category: null,
  isLoading: false,
  error: null,
};

const categorySlice = createSlice({
  name: 'categories',
  initialState,
  reducers: {
    // Fetch all categories
    fetchCategoriesStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchCategoriesSuccess: (state, action) => {
      state.isLoading = false;
      state.categories = action.payload;
      state.error = null;
    },
    fetchCategoriesFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Fetch single category
    fetchCategoryStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchCategorySuccess: (state, action) => {
      state.isLoading = false;
      state.category = action.payload;
      state.error = null;
    },
    fetchCategoryFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Create category (admin)
    createCategoryStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    createCategorySuccess: (state, action) => {
      state.isLoading = false;
      state.categories.push(action.payload);
      state.error = null;
    },
    createCategoryFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Update category (admin)
    updateCategoryStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    updateCategorySuccess: (state, action) => {
      state.isLoading = false;
      const index = state.categories.findIndex(c => c._id === action.payload._id);
      if (index >= 0) {
        state.categories[index] = action.payload;
      }
      state.category = action.payload;
      state.error = null;
    },
    updateCategoryFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Delete category (admin)
    deleteCategoryStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    deleteCategorySuccess: (state, action) => {
      state.isLoading = false;
      state.categories = state.categories.filter(c => c._id !== action.payload);
      state.error = null;
    },
    deleteCategoryFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },
  },
});

export const {
  fetchCategoriesStart,
  fetchCategoriesSuccess,
  fetchCategoriesFailure,
  fetchCategoryStart,
  fetchCategorySuccess,
  fetchCategoryFailure,
  createCategoryStart,
  createCategorySuccess,
  createCategoryFailure,
  updateCategoryStart,
  updateCategorySuccess,
  updateCategoryFailure,
  deleteCategoryStart,
  deleteCategorySuccess,
  deleteCategoryFailure,
} = categorySlice.actions;

export default categorySlice.reducer;
