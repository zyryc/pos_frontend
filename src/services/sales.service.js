import api from './api';

export const salesService = {
    async createSale(data) {
        return await api.post('/sales', data);
    },

    async getSales(params = {}) {
        return await api.get('/sales', { params });
    },

    async getSale(id) {
        return await api.get(`/sales/${id}`);
    },

    async refundSale(id, data) {
        return await api.post(`/sales/${id}/refund`, data);
    },

    async getSalesStats(params = {}) {
        return await api.get('/sales/stats/summary', { params });
    }
};
