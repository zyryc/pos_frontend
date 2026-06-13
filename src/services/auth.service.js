import api from './api';

export const authService = {
    async login(credentials) {
        return await api.post('/auth/login', credentials);
    },

    async register(userData) {
        return await api.post('/auth/register', userData);
    },

    async logout() {
        return await api.post('/auth/logout');
    },

    async refreshToken(refreshToken) {
        return await api.post('/auth/refresh', { refresh_token: refreshToken });
    },

    async getMe() {
        return await api.get('/auth/me');
    },

    async changePassword(data) {
        return await api.post('/auth/change-password', data);
    }
};