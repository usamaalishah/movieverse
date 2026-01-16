import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('auth_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Only redirect on 401 if NOT login/signup request
    if (error.response?.status === 401) {
      const requestUrl = error.config?.url || '';
      
      // Don't redirect on login/signup - let them handle their own errors
      if (!requestUrl.includes('/login') && !requestUrl.includes('/signup')) {
        // Token expired or invalid - clear and redirect using React Router
        localStorage.removeItem('auth_token');
        localStorage.removeItem('movieverse_user');
        
        // Use window.location only if we're not in a React Router context
        // This prevents full page reload and maintains React state
        if (window.location.pathname !== '/login') {
          window.location.href = '/login';
        }
      }
    }
    return Promise.reject(error);
  }
);

// Auth API calls
export const authAPI = {
  signup: (name, email, password, password_confirmation) =>
    api.post('/signup', {
      name,
      email,
      password,
      password_confirmation,
    }),

  login: (email, password) =>
    api.post('/login', {
      email,
      password,
    }),

  logout: () => api.post('/logout'),

  me: () => api.get('/me'),
};

// Movie API calls
export const movieAPI = {
  getAll: () => api.get('/movies'),

  create: (title, poster) =>
    api.post('/movies', {
      title,
      poster,
    }),

  update: (id, title, poster) =>
    api.put(`/movies/${id}`, {
      title,
      poster,
    }),

  delete: (id) => api.delete(`/movies/${id}`),

  getById: (id) => api.get(`/movies/${id}`),
};

// Cart API calls
export const cartAPI = {
  getAll: () => api.get('/cart'),
  add: (movieId) => api.post(`/cart/${movieId}`),
  remove: (movieId) => api.delete(`/cart/${movieId}`),
  clear: () => api.delete('/cart'),
};

// Order API calls
export const orderAPI = {
  getAll: () => api.get('/orders'),
  getById: (id) => api.get(`/orders/${id}`),
};

// Stripe API calls
export const stripeAPI = {
  createPaymentIntent: () => api.post('/stripe/create-payment-intent'),
  confirmPayment: (paymentIntentId) =>
    api.post('/stripe/confirm-payment', {
      payment_intent_id: paymentIntentId,
    }),
};

export default api;
