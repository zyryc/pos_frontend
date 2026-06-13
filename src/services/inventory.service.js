import api from './api';

export const inventoryService = {
    async getInventory(params = {}) {
        return await api.get('/inventory', { params });
    },

    async adjustInventory(data) {
        return await api.post('/inventory/adjust', data);
    },

    async transferInventory(data) {
        return await api.post('/inventory/transfer', data);
    },

    async getStockMovements(params = {}) {
        return await api.get('/inventory/movements', { params });
    }
};