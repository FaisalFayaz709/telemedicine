import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  withCredentials: true, // Enable sending cookies
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
};

// Appointments API
export const appointmentsAPI = {
  create: (appointmentData) => api.post('/appointments', appointmentData),
  getAll: () => api.get('/appointments'),
  update: (id, appointmentData) => api.put(`/appointments/${id}`, appointmentData),
  delete: (id) => api.delete(`/appointments/${id}`),
};

// Doctor API
export const doctorAPI = {
  getProfile: () => api.get('/doctors/profile'),
  updateProfile: (data) => api.post('/doctors/profile', data),
  uploadProfileImage: (formData) => api.post('/doctors/profile/image', formData, {
      headers: {
      'Content-Type': 'multipart/form-data'
      }
  }),
  getAll: (filters) => api.get('/doctors', { params: filters }),
  getAvailability: (doctorId, date) => api.get(`/doctors/${doctorId}/availability`, { params: { date } }),
  updateAvailability: (availabilityData) => api.put('/doctors/availability', availabilityData),
  getAllDoctors: () => api.get('/doctors'),
  getDoctorById: (id) => api.get(`/doctors/${id}`),
  searchDoctors: (query) => api.get(`/doctors/search?name=${query}`)
};

// AI Analysis API
export const aiAPI = {
  analyzeSymptoms: (symptoms) => api.post('/ai/analyze', { symptoms }),
};

export const chatAPI = {
  getPatients: () => {
    const token = localStorage.getItem('token');
    return api.get('/chat/patients', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
    });
  },
  getChat: (patientId) => api.get(`/chat/chat/${patientId}`),
  sendMessage: (patientId, text, from) => api.post(`/chat/chat/${patientId}`, { text, from }),
  getReports: (patientId) => api.get(`/chat/reports/${patientId}`),
  uploadReport: (patientId, formData) => api.post(`/chat/reports/${patientId}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
};

export default api; 