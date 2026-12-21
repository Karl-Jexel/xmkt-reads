import axios from 'axios';

const RAW_API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:5000/api/v1';
const API_URL = RAW_API_URL.endsWith('/v1')
  ? RAW_API_URL
  : `${RAW_API_URL.replace(/\/$/, '')}/v1`;

let authToken = null;

export const setAuthToken = (token) => {
  authToken = token || null;
};

// Create axios instance with auth token if available
const apiClient = axios.create({
  baseURL: API_URL,
  timeout: 10000,
});

// Add auth token to all requests if available
apiClient.interceptors.request.use(async (config) => {
  if (authToken) {
    config.headers.Authorization = `Bearer ${authToken}`;
  }
  return config;
});

// ============ AUTH ENDPOINTS ============
export const authService = {
  // Check if user is authenticated
  checkAuth: () => apiClient.get('/check'),

  // Login with Firebase token
  login: (token) => apiClient.post('/auth', { token }),

  // Google authentication
  loginWithGoogle: (token) => apiClient.post('/auth/google', { token }),

  // Register new user
  register: (token, password) => apiClient.post('/register', { token, password }),

  // Forgot password
  forgotPassword: (email) => apiClient.post('/password/forgot', { email }),

  // Reset password
  resetPassword: (token, newPassword) => apiClient.put(`/password/reset/${token}`, { password: newPassword }),

  // Update password
  updatePassword: (oldPassword, newPassword) => apiClient.put('/password/update', { oldPassword, newPassword }),

  // Set password
  setPassword: (password) => apiClient.put('/password/set', { password }),

  // Get user profile
  getUserProfile: () => apiClient.get('/me'),

  // Update profile
  updateProfile: (profileData, avatarFile) => {
    const formData = new FormData();
    Object.keys(profileData).forEach(key => {
      formData.append(key, profileData[key]);
    });
    if (avatarFile) {
      formData.append('avatar', avatarFile);
    }
    return apiClient.put('/me/update', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // Deactivate account
  deactivateAccount: () => apiClient.put('/me/deactivate'),
};

// ============ PRODUCT ENDPOINTS ============
export const productService = {
  // Get all products
  getAllProducts: (params = {}) => apiClient.get('/product/all', { params }),

  // Get products with pagination
  getProducts: (page = 1, limit = 10) => apiClient.get('/product', { params: { page, limit } }),

  // Get single product by ID
  getProductById: (id) => apiClient.get(`/product/${id}`),

  // Get product details
  getProductDetails: (id) => apiClient.get(`/getproduct/${id}`),

  // Search products by keyword
  searchProducts: (keyword) => apiClient.get(`/search/${keyword}`),

  // Search with multiple filters
  filterProducts: (filters = {}) => apiClient.get('/search', { params: filters }),

  // Filter by category
  getProductsByCategory: (categoryId) => apiClient.get(`/category/${categoryId}`),

  // Filter by price
  filterByPrice: (minPrice, maxPrice) => apiClient.get('/price', { params: { 'price[gte]': minPrice, 'price[lte]': maxPrice } }),

  // Filter by rating
  filterByRating: (rating) => apiClient.get('/rating', { params: { rating } }),

  // Create product (admin)
  createProduct: (productData, images = []) => {
    const formData = new FormData();
    Object.keys(productData).forEach(key => {
      formData.append(key, productData[key]);
    });
    images.forEach((image, index) => {
      formData.append(`images`, image);
    });
    return apiClient.post('/product', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // Update product (admin)
  updateProduct: (id, productData, images = []) => {
    const formData = new FormData();
    Object.keys(productData).forEach(key => {
      formData.append(key, productData[key]);
    });
    images.forEach((image) => {
      formData.append(`images`, image);
    });
    return apiClient.put(`/product/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // Delete product (admin)
  deleteProduct: (id) => apiClient.delete(`/product/${id}`),
};

// ============ CATEGORY ENDPOINTS ============
export const categoryService = {
  // Get all categories
  getAllCategories: () => apiClient.get('/category'),

  // Get single category (admin)
  getCategory: (id) => apiClient.get(`/admin/category/${id}`),

  // Create category (admin)
  createCategory: (categoryData, images = []) => {
    const formData = new FormData();
    formData.append('name', categoryData.name);
    formData.append('description', categoryData.description);
    images.forEach((image) => {
      formData.append('images', image);
    });
    return apiClient.post('/category', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // Update category (admin)
  updateCategory: (id, categoryData, images = []) => {
    const formData = new FormData();
    formData.append('name', categoryData.name);
    formData.append('description', categoryData.description);
    images.forEach((image) => {
      formData.append('images', image);
    });
    return apiClient.put(`/category/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // Delete category (admin)
  deleteCategory: (id) => apiClient.delete(`/category/${id}`),
};

// ============ ORDER ENDPOINTS ============
export const orderService = {
  // Create new order
  createOrder: (orderData) => apiClient.post('/order/new', orderData),

  // Get my orders
  getMyOrders: () => apiClient.get('/orders/me'),

  // Get single order
  getOrder: (id) => apiClient.get(`/order/${id}`),

  // Cancel order
  cancelOrder: (id) => apiClient.put(`/order/cancel/${id}`),

  // Update order (admin)
  updateOrder: (id, status) => apiClient.put(`/admin/order/${id}`, { orderStatus: status }),

  // Get all orders (admin)
  getAllOrders: () => apiClient.get('/admin/orders/'),

  // Delete order (admin)
  deleteOrder: (id) => apiClient.delete(`/admin/order/${id}`),
};

// ============ REVIEW ENDPOINTS ============
export const reviewService = {
  // Get all reviews
  getAllReviews: (page = 1, limit = 10) => apiClient.get('/review', { params: { page, limit } }),

  // Get my reviews
  getMyReviews: () => apiClient.get('/reviews/me'),

  // Get reviews for a product
  getProductReviews: (productId) => apiClient.get(`/review/product`, { params: { id: productId } }),

  // Get single review
  getReview: (id) => apiClient.get(`/review/${id}`),

  // Create review
  createReview: (reviewData, images = []) => {
    const formData = new FormData();
    Object.keys(reviewData).forEach(key => {
      formData.append(key, reviewData[key]);
    });
    images.forEach((image) => {
      formData.append('images', image);
    });
    return apiClient.post('/review', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // Update review
  updateReview: (id, reviewData, images = []) => {
    const formData = new FormData();
    Object.keys(reviewData).forEach(key => {
      formData.append(key, reviewData[key]);
    });
    images.forEach((image) => {
      formData.append('images', image);
    });
    return apiClient.put(`/review/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // Delete review
  deleteReview: (id) => apiClient.delete(`/review/${id}`),

  // Delete review (admin)
  adminDeleteReview: (id) => apiClient.delete('/review', { params: { id } }),
};

// ============ DASHBOARD ENDPOINTS (ADMIN) ============
export const dashboardService = {
  // Get all dashboard data
  getAllDashboardData: () => apiClient.get('/admin/dashboard'),

  // Get dashboard stats
  getStats: () => apiClient.get('/admin/dashboard/stats'),

  // Get monthly sales
  getMonthlySales: (startDate, endDate) => apiClient.get('/admin/dashboard/sales', { params: { startDate, endDate } }),

  // Get yearly sales
  getYearlySales: (startDate, endDate) => apiClient.get('/admin/dashboard/sales/yearly', { params: { startDate, endDate } }),

  // Get daily sales
  getDailySales: (startDate, endDate) => apiClient.get('/admin/dashboard/sales/daily', { params: { startDate, endDate } }),

  // Get top products
  getTopProducts: () => apiClient.get('/admin/dashboard/products/top'),

  // Get category distribution
  getCategoryDistribution: () => apiClient.get('/admin/dashboard/categories/distribution'),

  // Get order status distribution
  getOrderStatusDistribution: () => apiClient.get('/admin/dashboard/orders/status'),

  // Get revenue by category
  getRevenueByCategory: () => apiClient.get('/admin/dashboard/revenue/category'),
};

// ============ USER ENDPOINTS ============
export const userService = {
  // Get all users (admin)
  getAllUsers: (page = 1, limit = 10) => apiClient.get('/user', { params: { page, limit } }),

  // Get single user (admin)
  getUser: (id) => apiClient.get(`/user/${id}`),

  // Create user (admin)
  createUser: (userData, images = []) => {
    const formData = new FormData();
    Object.keys(userData).forEach(key => {
      formData.append(key, userData[key]);
    });
    images.forEach((image) => {
      formData.append('images', image);
    });
    return apiClient.post('/user', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // Update user (admin)
  updateUser: (id, userData, images = []) => {
    const formData = new FormData();
    Object.keys(userData).forEach(key => {
      formData.append(key, userData[key]);
    });
    images.forEach((image) => {
      formData.append('images', image);
    });
    return apiClient.put(`/user/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // Delete user (admin)
  deleteUser: (id) => apiClient.delete(`/user/${id}`),
};

export default {
  authService,
  productService,
  categoryService,
  orderService,
  reviewService,
  dashboardService,
  userService,
};
