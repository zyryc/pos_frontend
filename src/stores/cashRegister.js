import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { cashRegisterService } from '@/services/cashRegister.service';

export const useCashRegisterStore = defineStore('cashRegister', () => {
    // State
    const currentSession = ref(null);
    const cashRegisters = ref([]);
    const isLoading = ref(false);

    // Getters
    const hasOpenSession = computed(() => !!currentSession.value);
    const sessionId = computed(() => currentSession.value?.id);

    // Actions
    async function fetchCashRegisters() {
        isLoading.value = true;
        try {
            const response = await cashRegisterService.getCashRegisters();
            cashRegisters.value = response.data;
            return response;
        } finally {
            isLoading.value = false;
        }
    }

    async function fetchCurrentSession() {
        try {
            const response = await cashRegisterService.getCurrentSession();
            currentSession.value = response.data;
            return response;
        } catch (error) {
            currentSession.value = null;
            throw error;
        }
    }

    async function openSession(data) {
        isLoading.value = true;
        try {
            const response = await cashRegisterService.openSession(data);
            currentSession.value = response.data;
            return response;
        } finally {
            isLoading.value = false;
        }
    }

    async function closeSession(data) {
        isLoading.value = true;
        try {
            const response = await cashRegisterService.closeSession(data);
            currentSession.value = null;
            return response;
        } finally {
            isLoading.value = false;
        }
    }

    function updateSessionSales(amount) {
        if (currentSession.value) {
            currentSession.value.total_sales = parseFloat(currentSession.value.total_sales) + amount;
        }
    }

    return {
        currentSession,
        cashRegisters,
        isLoading,
        hasOpenSession,
        sessionId,
        fetchCashRegisters,
        fetchCurrentSession,
        openSession,
        closeSession,
        updateSessionSales
    };
});
