import axios from 'axios';

const API_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_URL,
  headers: { 'Content-Type': 'application/json' }
});

// ✅ Attach JWT token to EVERY request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');

  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
    console.log('✅ Token attached to request');
  } else {
    console.warn('⚠️ No token found for request');
  }

  return config;
}, (error) => {
  console.error('❌ Request error:', error);
  return Promise.reject(error);
});

// ✅ Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.error('❌ 401 Unauthorized - Token may be invalid/expired');
    }
    return Promise.reject(error);
  }
);

// ==================== EXPORTS ====================

// Auth
export const loginUser = (credentials) => api.post('/auth/login', credentials);
export const registerUser = (userData) => api.post('/auth/register', userData);

// Bus Routes
export const fetchRoutes = () => api.get('/bus/routes');
export const fetchSchedules = (from, to) => api.get('/bus/schedules', { params: { from, to } });

// Booking
export const fetchBookedSeats = (scheduleId, travelDate) =>
  api.get('/booking/seats', { params: { scheduleId, travelDate } });

export const createBooking = (bookingData) => api.post('/booking', bookingData);

// Admin
export const fetchPassengers = (scheduleId) => api.get(`/admin/passengers/${scheduleId}`);
export const adminBookForPassenger = (bookingRequest) => api.post('/admin/book-for-passenger', bookingRequest);

// Default export
export default api;
