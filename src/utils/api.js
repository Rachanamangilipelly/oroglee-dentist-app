import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

// Attach token to every request if exists
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('oroglee_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Dentists
export const fetchDentists = (params) => API.get('/dentists', { params });
export const fetchDentist = (id) => API.get(`/dentists/${id}`);
export const createDentist = (data) => API.post('/dentists', data);
export const updateDentist = (id, data) => API.put(`/dentists/${id}`, data);
export const deleteDentist = (id) => API.delete(`/dentists/${id}`);

// Appointments
export const bookAppointment = (data) => API.post('/appointments', data);
export const fetchAppointments = (params) => API.get('/appointments', { params });
export const fetchAppointment = (id) => API.get(`/appointments/${id}`);
export const trackAppointment = (code) => API.get(`/appointments/track/${code}`);
export const updateAppointment = (id, data) => API.put(`/appointments/${id}`, data);
export const deleteAppointment = (id) => API.delete(`/appointments/${id}`);
export const fetchStats = () => API.get('/appointments/admin/stats');

// Auth
export const loginAdmin = (data) => API.post('/auth/login', data);
export const registerAdmin = (data) => API.post('/auth/register', data);
export const fetchMe = () => API.get('/auth/me');

export default API;
