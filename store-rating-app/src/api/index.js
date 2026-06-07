import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

// Attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auth
export const login = (data) => API.post('/auth/login', data);
export const signup = (data) => API.post('/auth/signup', data);
export const updatePassword = (data) => API.put('/auth/password', data);

// Admin - Users
export const getUsers = (params) => API.get('/admin/users', { params });
export const createUser = (data) => API.post('/admin/users', data);
export const getUserById = (id) => API.get(`/admin/users/${id}`);

// Admin - Stores
export const getAdminStores = (params) => API.get('/admin/stores', { params });
export const createStore = (data) => API.post('/admin/stores', data);

// Admin - Stats
export const getDashboardStats = () => API.get('/admin/stats');

// User - Stores
export const getStores = (params) => API.get('/stores', { params });

// Ratings
export const submitRating = (storeId, data) => API.post(`/stores/${storeId}/ratings`, data);
export const updateRating = (storeId, data) => API.put(`/stores/${storeId}/ratings`, data);

// Store Owner
export const getOwnerDashboard = () => API.get('/owner/dashboard');

export default API;
