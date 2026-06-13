import api from './api';

export const cashRegisterService = {
    async getCashRegisters() {
        return await api.get('/cash-registers');
    },

    async openSession(data) {
        return await api.post('/cash-registers/open', data);
    },

    async closeSession(data) {
        return await api.post('/cash-registers/close', data);
    },

    async getCurrentSession() {
        return await api.get('/cash-registers/current');
    },

    async getSessionHistory(params = {}) {
        return await api.get('/cash-registers/sessions', { params });
    },

    async getSessionDetails(id) {
        return await api.get(`/cash-registers/sessions/${id}`);
    }
};