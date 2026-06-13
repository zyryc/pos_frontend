import api from './api';

export const productsService = {
    async getProducts(params = {}) {
        return await api.get('/products', { params });
    },

    async getProduct(id) {
        return await api.get(`/products/${id}`);
    },

    async getProductByBarcode(barcode) {
        return await api.get(`/products/barcode/${barcode}`);
    },

    async createProduct(data) {
        return await api.post('/products', data);
    },

    async updateProduct(id, data) {
        return await api.put(`/products/${id}`, data);
    },

    async deleteProduct(id) {
        return await api.delete(`/products/${id}`);
    },

    async bulkImport(products) {
        return await api.post('/products/bulk-import', { products });
    }
};