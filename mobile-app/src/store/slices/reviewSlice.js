import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  reviews: [],
  review: null,
  myReviews: [],
  productReviews: [],
  isLoading: false,
  error: null,
  averageRating: null,
};

const reviewSlice = createSlice({
  name: 'reviews',
  initialState,
  reducers: {
    // Fetch all reviews
    fetchReviewsStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchReviewsSuccess: (state, action) => {
      state.isLoading = false;
      state.reviews = action.payload;
      state.error = null;
    },
    fetchReviewsFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Fetch my reviews
    fetchMyReviewsStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchMyReviewsSuccess: (state, action) => {
      state.isLoading = false;
      state.myReviews = action.payload;
      state.error = null;
    },
    fetchMyReviewsFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Fetch reviews for a product
    fetchProductReviewsStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchProductReviewsSuccess: (state, action) => {
      state.isLoading = false;
      state.productReviews = action.payload.reviews;
      state.averageRating = action.payload.averageRating;
      state.error = null;
    },
    fetchProductReviewsFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Fetch single review
    fetchReviewStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    fetchReviewSuccess: (state, action) => {
      state.isLoading = false;
      state.review = action.payload;
      state.error = null;
    },
    fetchReviewFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Create review
    createReviewStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    createReviewSuccess: (state, action) => {
      state.isLoading = false;
      state.myReviews.unshift(action.payload);
      state.reviews.unshift(action.payload);
      state.error = null;
    },
    createReviewFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Update review
    updateReviewStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    updateReviewSuccess: (state, action) => {
      state.isLoading = false;
      const index = state.myReviews.findIndex(r => r._id === action.payload._id);
      if (index >= 0) {
        state.myReviews[index] = action.payload;
      }
      const prodIndex = state.productReviews.findIndex(r => r._id === action.payload._id);
      if (prodIndex >= 0) {
        state.productReviews[prodIndex] = action.payload;
      }
      state.review = action.payload;
      state.error = null;
    },
    updateReviewFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Delete review
    deleteReviewStart: (state) => {
      state.isLoading = true;
      state.error = null;
    },
    deleteReviewSuccess: (state, action) => {
      state.isLoading = false;
      state.myReviews = state.myReviews.filter(r => r._id !== action.payload);
      state.reviews = state.reviews.filter(r => r._id !== action.payload);
      state.productReviews = state.productReviews.filter(r => r._id !== action.payload);
      state.error = null;
    },
    deleteReviewFailure: (state, action) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    // Clear review
    clearReview: (state) => {
      state.review = null;
    },
  },
});

export const {
  fetchReviewsStart,
  fetchReviewsSuccess,
  fetchReviewsFailure,
  fetchMyReviewsStart,
  fetchMyReviewsSuccess,
  fetchMyReviewsFailure,
  fetchProductReviewsStart,
  fetchProductReviewsSuccess,
  fetchProductReviewsFailure,
  fetchReviewStart,
  fetchReviewSuccess,
  fetchReviewFailure,
  createReviewStart,
  createReviewSuccess,
  createReviewFailure,
  updateReviewStart,
  updateReviewSuccess,
  updateReviewFailure,
  deleteReviewStart,
  deleteReviewSuccess,
  deleteReviewFailure,
  clearReview,
} = reviewSlice.actions;

export default reviewSlice.reducer;
