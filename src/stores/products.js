import { defineStore } from 'pinia';
import { ref } from 'vue';
import { productsService } from '@/services/products.service';

export const useProductsStore = defineStore('products', () => {
    // State
    const products = ref([]);
    const currentProduct = ref(null);
    const isLoading = ref(false);
    const pagination = ref({
        page: 1,
        limit: 20,
        total: 0,
        totalPages: 0
    });

    // Actions
    async function fetchProducts(params = {}) {
        isLoading.value = true;
        try {
            const response = await productsService.getProducts({
                page: pagination.value.page,
                limit: pagination.value.limit,
                ...params
            });

            products.value = response.data;
            pagination.value = response.pagination;

            return response;
        } finally {
            isLoading.value = false;
        }
    }

    async function fetchProduct(id) {
        isLoading.value = true;
        try {
            const response = await productsService.getProduct(id);
            currentProduct.value = response.data;
            return response;
        } finally {
            isLoading.value = false;
        }
    }

    async function searchByBarcode(barcode) {
        try {
            const response = await productsService.getProductByBarcode(barcode);
            return response.data;
        } catch (error) {
            console.error('Barcode search error:', error);
            throw error;
        }
    }

    async function createProduct(data) {
        isLoading.value = true;
        try {
            const response = await productsService.createProduct(data);
            products.value.unshift(response.data);
            return response;
        } finally {
            isLoading.value = false;
        }
    }

    async function updateProduct(id, data) {
        isLoading.value = true;
        try {
            const response = await productsService.updateProduct(id, data);
            const index = products.value.findIndex(p => p.id === id);
            if (index > -1) {
                products.value[index] = response.data;
            }
            return response;
        } finally {
            isLoading.value = false;
        }
    }

    async function deleteProduct(id) {
        isLoading.value = true;
        try {
            await productsService.deleteProduct(id);
            products.value = products.value.filter(p => p.id !== id);
        } finally {
            isLoading.value = false;
        }
    }

    function setPage(page) {
        pagination.value.page = page;
    }

    return {
        products,
        currentProduct,
        isLoading,
        pagination,
        fetchProducts,
        fetchProduct,
        searchByBarcode,
        createProduct,
        updateProduct,
        deleteProduct,
        setPage
    };
});