import api from './api';

export const reportsService = {
    async getSalesSummary(params = {}) {
        return await api.get('/reports/sales-summary', { params });
    },

    async getProductPerformance(params = {}) {
        return await api.get('/reports/product-performance', { params });
    },

    async getInventoryValue(params = {}) {
        return await api.get('/reports/inventory-value', { params });
    },

    async getDailySales(params = {}) {
        return await api.get('/reports/daily-sales', { params });
    },

    async getCustomerInsights(params = {}) {
        return await api.get('/reports/customer-insights', { params });
    }
};