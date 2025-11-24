import axios from 'axios';
import { auth } from './firebase';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request interceptor to add auth token
api.interceptors.request.use(
  async (config) => {
    const user = auth.currentUser;
    if (user) {
      const token = await user.getIdToken();
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message = error.response?.data?.error || 'An error occurred';
    console.error('API Error:', message);
    return Promise.reject(new Error(message));
  }
);

// AI Services
export const aiService = {
  analyzeSymptoms: (symptoms) => 
    api.post('/ai/analyze-symptoms', { symptoms }),
  
  generateSummary: (notes) => 
    api.post('/ai/generate-summary', { notes }),
  
  chat: (message, conversationHistory = []) => 
    api.post('/ai/chat', { message, conversationHistory }),
  
  analyzeHealthRisk: (patientData) => 
    api.post('/ai/health-risk', patientData),
  
  getQuota: () => 
    api.get('/ai/quota')
};

// Auth Services
export const authService = {
  register: (data) => 
    api.post('/auth/register', data),
  
  getProfile: () => 
    api.get('/auth/profile'),
  
  updateProfile: (data) => 
    api.put('/auth/profile', data),
  
  deleteAccount: () => 
    api.delete('/auth/account')
};

// Doctor Services
export const doctorService = {
  getAll: (params) => 
    api.get('/doctors', { params }),
  
  getById: (id) => 
    api.get(`/doctors/${id}`),
  
  create: (data) => 
    api.post('/doctors', data),
  
  update: (id, data) => 
    api.put(`/doctors/${id}`, data),
  
  delete: (id) => 
    api.delete(`/doctors/${id}`)
};

// Appointment Services
export const appointmentService = {
  getAll: (params) => 
    api.get('/appointments', { params }),
  
  getByDoctor: (doctorId) => 
    api.get(`/appointments/doctor/${doctorId}`),
  
  create: (data) => 
    api.post('/appointments', data),
  
  updateStatus: (id, status) => 
    api.patch(`/appointments/${id}/status`, { status }),
  
  cancel: (id) => 
    api.delete(`/appointments/${id}`)
};

// Medicine Services
export const medicineService = {
  getAll: (params) => 
    api.get('/medicines', { params }),
  
  getById: (id) => 
    api.get(`/medicines/${id}`),
  
  createOrder: (data) => 
    api.post('/medicines/order', data),
  
  getMyOrders: () => 
    api.get('/medicines/orders/my-orders'),
  
  add: (data) => 
    api.post('/medicines', data)
};

// Patient Services
export const patientService = {
  getAll: (params) => 
    api.get('/patients', { params }),
  
  getById: (id) => 
    api.get(`/patients/${id}`)
};

export default api;