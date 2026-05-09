import axios from 'axios';

// Create an axios instance with base URL pointing to /api
// All requests made with this instance will automatically include:
//   - The correct base URL
//   - The x-user-id header (read from localStorage) for auth
const api = axios.create({
  baseURL: '/api',
});

// Request interceptor — runs before every request
// Attaches the userId stored in localStorage as x-user-id header
// The server's authMiddleware reads this to identify the user
api.interceptors.request.use((config) => {
  const userId = localStorage.getItem('userId');
  if (userId) {
    config.headers['x-user-id'] = userId;
  }
  return config;
});

export default api;
