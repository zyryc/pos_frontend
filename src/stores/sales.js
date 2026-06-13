import { defineStore } from 'pinia';
import { ref } from 'vue';
import { salesService } from '@/services/sales.service';

export const useSalesStore = defineStore('sales', () => {
    // State
    const sales = ref([]);
    const currentSale = ref(null);
    const isLoading = ref(false);
    const pagination = ref({
        page: 1,
        limit: 20,
        total: 0,
        totalPages: 0
    });

    // Actions
    async function fetchSales(params = {}) {
        isLoading.value = true;
        try {
            const response = await salesService.getSales({
                page: pagination.value.page,
                limit: pagination.value.limit,
                ...params
            });

            sales.value = response.data;
            pagination.value = response.pagination;

            return response;
        } finally {
            isLoading.value = false;
        }
    }

    async function fetchSale(id) {
        isLoading.value = true;
        try {
            const response = await salesService.getSale(id);
            currentSale.value = response.data;
            return response;
        } finally {
            isLoading.value = false;
        }
    }

    async function createSale(data) {
        isLoading.value = true;
        try {
            const response = await salesService.createSale(data);
            currentSale.value = response.data;
            return response;
        } finally {
            isLoading.value = false;
        }
    }

    async function refundSale(id, data) {
        isLoading.value = true;
        try {
            const response = await salesService.refundSale(id, data);
            // Update sale in list if exists
            const index = sales.value.findIndex(s => s.id === id);
            if (index > -1) {
                sales.value[index].status = data.refund_type === 'full' ? 'refunded' : 'partial_refund';
            }
            return response;
        } finally {
            isLoading.value = false;
        }
    }

    function setPage(page) {
        pagination.value.page = page;
    }

    return {
        sales,
        currentSale,
        isLoading,
        pagination,
        fetchSales,
        fetchSale,
        createSale,
        refundSale,
        setPage
    };
});