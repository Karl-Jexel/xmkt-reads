import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  orders: [],
  order: null,
  isLoading: false,
  error: null,
  pagination: { total: 0, page: 1, pages: 0 },
};

const orderSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    // Fetch all orders (admin)
    fetchOrdersStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchOrdersSuccess: (state, action) => {
      state.isLoading = false;
      state.orders = action.payload.data;
      state.pagination = action.payload.pagination || { total: action.payload.data.length, page: 1, pages: 1 };
      state.error = null;
    },
    fetchOrdersFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Fetch user's orders
    fetchMyOrdersStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchMyOrdersSuccess: (state, action) => {
      state.isLoading = false;
      state.orders = action.payload;
      state.error = null;
    },
    fetchMyOrdersFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Fetch single order
    fetchOrderStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchOrderSuccess: (state, action) => {
      state.isLoading = false;
      state.order = action.payload;
      state.error = null;
    },
    fetchOrderFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Create order
    createOrderStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    createOrderSuccess: (state, action) => {
      state.isLoading = false;
      state.order = action.payload;
      state.orders.unshift(action.payload);
      state.error = null;
    },
    createOrderFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Update order (admin)
    updateOrderStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    updateOrderSuccess: (state, action) => {
      state.isLoading = false;
      const index = state.orders.findIndex(o => o._id === action.payload._id);
      if (index >= 0) {
        state.orders[index] = action.payload;
      }
      if (state.order?._id === action.payload._id) {
        state.order = action.payload;
      }
      state.error = null;
    },
    updateOrderFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Cancel order
    cancelOrderStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    cancelOrderSuccess: (state, action) => {
      state.isLoading = false;
      const index = state.orders.findIndex(o => o._id === action.payload._id);
      if (index >= 0) {
        state.orders[index] = action.payload;
      }
      if (state.order?._id === action.payload._id) {
        state.order = action.payload;
      }
      state.error = null;
    },
    cancelOrderFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Delete order (admin)
    deleteOrderStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    deleteOrderSuccess: (state, action) => {
      state.isLoading = false;
      state.orders = state.orders.filter(o => o._id !== action.payload);
      state.error = null;
    },
    deleteOrderFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Clear order
    clearOrder: (state) => {
      state.order = null;
    },
  },
});

export const {
  fetchOrdersStart,
  fetchOrdersSuccess,
  fetchOrdersFailure,
  fetchMyOrdersStart,
  fetchMyOrdersSuccess,
  fetchMyOrdersFailure,
  fetchOrderStart,
  fetchOrderSuccess,
  fetchOrderFailure,
  createOrderStart,
  createOrderSuccess,
  createOrderFailure,
  updateOrderStart,
  updateOrderSuccess,
  updateOrderFailure,
  cancelOrderStart,
  cancelOrderSuccess,
  cancelOrderFailure,
  deleteOrderStart,
  deleteOrderSuccess,
  deleteOrderFailure,
  clearOrder,
} = orderSlice.actions;

export default orderSlice.reducer;
