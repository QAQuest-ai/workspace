import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  timeout: 10000,
});

// Interceptor to add JWT token to requests
api.interceptors.request.use(
  (config) => {
    if (typeof window !== 'undefined') {
      const token = localStorage.getItem('auth_token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor to handle 401 responses
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('auth_token');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default api;

// Auth Endpoints
export const authAPI = {
  register: (data) => api.post('/api/auth/register', data),
  login: (data) => api.post('/api/auth/login', data),
  logout: () => api.post('/api/auth/logout'),
  refreshToken: () => api.post('/api/auth/refresh'),
  me: () => api.get('/api/auth/me'),
};

// Trainer Endpoints
export const trainerAPI = {
  register: (data) => api.post('/api/trainers/register', data),
  getAll: (params) => api.get('/api/trainers', { params }),
  getById: (id) => api.get(`/api/trainers/${id}`),
  update: (id, data) => api.put(`/api/trainers/${id}`, data),
  verify: (id, data) => api.post(`/api/trainers/${id}/verify`, data),
  getProfile: () => api.get('/api/trainers/profile/me'),
  updateProfile: (data) => api.put('/api/trainers/profile/me', data),
};

// Customer Endpoints
export const customerAPI = {
  getProfile: () => api.get('/api/customers/profile/me'),
  updateProfile: (data) => api.put('/api/customers/profile/me', data),
  getTrainers: () => api.get('/api/customers/trainers'),
  addTrainer: (trainerId) => api.post('/api/customers/trainers', { trainerId }),
  removeTrainer: (trainerId) => api.delete(`/api/customers/trainers/${trainerId}`),
};

// Booking Endpoints
export const bookingAPI = {
  create: (data) => api.post('/api/bookings', data),
  getAll: (params) => api.get('/api/bookings', { params }),
  getById: (id) => api.get(`/api/bookings/${id}`),
  update: (id, data) => api.put(`/api/bookings/${id}`, data),
  cancel: (id, reason) => api.post(`/api/bookings/${id}/cancel`, { reason }),
  verifyAttendance: (id, data) => api.post(`/api/bookings/${id}/verify-attendance`, data),
  closeSession: (id, data) => api.post(`/api/bookings/${id}/close-session`, data),
};

// Chat Endpoints
export const chatAPI = {
  getHistory: (trainerId, customerId) =>
    api.get(`/api/chat/${trainerId}/${customerId}`),
  sendMessage: (trainerId, customerId, data) =>
    api.post(`/api/chat/${trainerId}/${customerId}/message`, data),
  uploadMedia: (trainerId, customerId, formData) =>
    api.post(`/api/chat/${trainerId}/${customerId}/upload`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

// Payment Endpoints
export const paymentAPI = {
  createOrder: (data) => api.post('/api/payments/order', data),
  verifyPayment: (data) => api.post('/api/payments/verify', data),
  getWallet: () => api.get('/api/payments/wallet'),
  requestPayout: (data) => api.post('/api/payments/payout', data),
  getTransactions: (params) => api.get('/api/payments/transactions', { params }),
};

// Rating Endpoints
export const ratingAPI = {
  rateTrainer: (bookingId, data) =>
    api.post(`/api/ratings/trainer/${bookingId}`, data),
  rateCustomer: (bookingId, data) =>
    api.post(`/api/ratings/customer/${bookingId}`, data),
  getTrainerRatings: (trainerId) => api.get(`/api/ratings/trainer/${trainerId}`),
  getCustomerSafetyScore: (customerId) =>
    api.get(`/api/ratings/customer/${customerId}`),
};

// Admin Endpoints
export const adminAPI = {
  getVerificationQueue: (params) =>
    api.get('/api/admin/verification-queue', { params }),
  verifyTrainer: (trainerId, data) =>
    api.post(`/api/admin/trainers/${trainerId}/verify`, data),
  rejectTrainer: (trainerId, data) =>
    api.post(`/api/admin/trainers/${trainerId}/reject`, data),
  suspendTrainer: (trainerId, data) =>
    api.post(`/api/admin/trainers/${trainerId}/suspend`, data),
  banTrainer: (trainerId, data) =>
    api.post(`/api/admin/trainers/${trainerId}/ban`, data),
  getAnalytics: () => api.get('/api/admin/analytics'),
  getDisputes: (params) => api.get('/api/admin/disputes', { params }),
  resolveDispute: (disputeId, data) =>
    api.post(`/api/admin/disputes/${disputeId}/resolve`, data),
};
