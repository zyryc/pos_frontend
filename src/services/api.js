import axios from 'axios';
import { useAuthStore } from '@/stores/auth';
import { useToast } from '@/composables/useToast';

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api/v1',
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Request interceptor
api.interceptors.request.use(
    (config) => {
        const authStore = useAuthStore();
        const token = authStore.accessToken;

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor
api.interceptors.response.use(
    (response) => {
        return response.data;
    },
    async (error) => {
        const authStore = useAuthStore();
        const { showToast } = useToast();

        if (error.response) {
            const { status, data } = error.response;

            // Token expired - try to refresh
            if (status === 401 && !error.config._retry) {
                error.config._retry = true;

                try {
                    const refreshToken = authStore.refreshToken;
                    if (refreshToken) {
                        const response = await axios.post(
                            `${import.meta.env.VITE_API_BASE_URL}/auth/refresh`,
                            { refresh_token: refreshToken }
                        );

                        const newAccessToken = response.data.data.access_token;
                        authStore.setAccessToken(newAccessToken);

                        // Retry original request
                        error.config.headers.Authorization = `Bearer ${newAccessToken}`;
                        return api(error.config);
                    }
                } catch (refreshError) {
                    // Refresh failed, logout user
                    authStore.logout();
                    window.location.href = '/login';
                    return Promise.reject(refreshError);
                }
            }

            // Handle other errors
            if (status === 403) {
                showToast('error', 'You do not have permission to perform this action');
            } else if (status === 404) {
                showToast('error', 'Resource not found');
            } else if (status === 422) {
                const errors = data.errors || [];
                const errorMessages = errors.map(e => e.message).join(', ');
                showToast('error', errorMessages || 'Validation failed');
            } else if (status >= 500) {
                showToast('error', 'Server error. Please try again later.');
            }
        } else if (error.request) {
            showToast('error', 'Network error. Please check your connection.');
        }

        return Promise.reject(error);
    }
);

export default api;
