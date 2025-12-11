import axios from 'axios';

// Use environment variable for API URL, fallback to Render production URL
const API_BASE_URL = import.meta.env.VITE_API_URL || 'https://fable-kqqs.onrender.com';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  signup: (data) => api.post('/auth/signup', data),
  login: (data) => api.post('/auth/login', data),
};

export const fablesAPI = {
  submit: (text) => api.post('/achievements/submit', { achievementText: text }),
  quickAdd: (data) => api.post('/achievements/quick-add', data),
  getMy: () => api.get('/achievements/my'),
  delete: (id) => api.delete(`/achievements/${id}`),
};

export const profileAPI = {
  getMe: () => api.get('/profile/me'),
  update: (data) => api.put('/profile/update', data),
  getBadges: () => api.get('/profile/badges'),
};

export const discoverAPI = {
  getCategories: () => api.get('/discover/categories'),
  getCategory: (cat) => api.get(`/discover/category/${cat}`),
  getSuggestions: (userId) => api.get(`/discover/suggestions/${userId}`),
  getRecommendations: () => api.get('/discover/recommendations'),
};

export default api;