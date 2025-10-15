import axios from 'axios';

// Configure your Spring Boot backend URL here
// Change this to your actual Spring Boot server URL
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080';

// Create axios instance with default config
export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // For session/cookie support if needed
});

// Add request interceptor for authentication tokens if needed
apiClient.interceptors.request.use(
  (config) => {
    // Add auth token here if using JWT
    // const token = localStorage.getItem('token');
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle common errors here
    if (error.response?.status === 401) {
      // Handle unauthorized - redirect to login, etc.
      console.error('Unauthorized access');
    }
    return Promise.reject(error);
  }
);
