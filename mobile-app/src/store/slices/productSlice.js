import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  products: [],
  product: null,
  isLoading: false,
  error: null,
  pagination: { total: 0, page: 1, pages: 0 },
};

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    // Fetch all products
    fetchStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchSuccess: (state, action) => {
      state.isLoading = false;
      state.products = action.payload.data || action.payload;
      state.pagination = action.payload.pagination || { total: (action.payload.data || action.payload).length, page: 1, pages: 1 };
      state.error = null;
    },
    fetchFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Fetch single product
    fetchProductStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchProductSuccess: (state, action) => {
      state.isLoading = false;
      state.product = action.payload;
      state.error = null;
    },
    fetchProductFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Create product (admin)
    createProductStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    createProductSuccess: (state, action) => {
      state.isLoading = false;
      state.products.unshift(action.payload);
      state.error = null;
    },
    createProductFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Update product (admin)
    updateProductStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    updateProductSuccess: (state, action) => {
      state.isLoading = false;
      const index = state.products.findIndex(p => p._id === action.payload._id);
      if (index >= 0) {
        state.products[index] = action.payload;
      }
      if (state.product?._id === action.payload._id) {
        state.product = action.payload;
      }
      state.error = null;
    },
    updateProductFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Delete product (admin)
    deleteProductStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    deleteProductSuccess: (state, action) => {
      state.isLoading = false;
      state.products = state.products.filter(p => p._id !== action.payload);
      state.error = null;
    },
    deleteProductFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Search products
    searchStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    searchSuccess: (state, action) => {
      state.isLoading = false;
      state.products = action.payload;
      state.error = null;
    },
    searchFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Filter products
    filterStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    filterSuccess: (state, action) => {
      state.isLoading = false;
      state.products = action.payload;
      state.error = null;
    },
    filterFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Clear product
    clearProduct: (state) => {
      state.product = null;
    },
  },
});

export const {
  fetchStart,
  fetchSuccess,
  fetchFailure,
  fetchProductStart,
  fetchProductSuccess,
  fetchProductFailure,
  createProductStart,
  createProductSuccess,
  createProductFailure,
  updateProductStart,
  updateProductSuccess,
  updateProductFailure,
  deleteProductStart,
  deleteProductSuccess,
  deleteProductFailure,
  searchStart,
  searchSuccess,
  searchFailure,
  filterStart,
  filterSuccess,
  filterFailure,
  clearProduct,
} = productSlice.actions;

export default productSlice.reducer;
