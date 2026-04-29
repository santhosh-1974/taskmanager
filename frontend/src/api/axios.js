import axios from 'axios';

// The backend runs on port 5000, Vite runs on 5173 by default
// We need to either proxy or provide the full URL. We'll provide the full URL.
const api = axios.create({
    baseURL: 'https://taskmanager-01jl.onrender.com/api/v1',
    withCredentials: true, // Needed if cookies are used on the backend
});

// Assuming token might be stored in localStorage as a fallback
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`; // Just in case, backend may use auth headers!
    }
    return config;
});

export default api;
