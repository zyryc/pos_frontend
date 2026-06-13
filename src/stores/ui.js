import { defineStore } from 'pinia';
import { ref } from 'vue';

export const useUIStore = defineStore('ui', () => {
    // State
    const sidebarOpen = ref(true);
    const toasts = ref([]);
    const modals = ref({});

    // Actions
    function toggleSidebar() {
        sidebarOpen.value = !sidebarOpen.value;
    }

    function showToast(type, message, duration = 3000) {
        const id = Date.now();
        toasts.value.push({ id, type, message });

        setTimeout(() => {
            removeToast(id);
        }, duration);
    }

    function removeToast(id) {
        const index = toasts.value.findIndex(t => t.id === id);
        if (index > -1) {
            toasts.value.splice(index, 1);
        }
    }

    function openModal(name, data = {}) {
        modals.value[name] = { open: true, data };
    }

    function closeModal(name) {
        if (modals.value[name]) {
            modals.value[name].open = false;
        }
    }

    function isModalOpen(name) {
        return modals.value[name]?.open || false;
    }

    function getModalData(name) {
        return modals.value[name]?.data || {};
    }

    return {
        sidebarOpen,
        toasts,
        toggleSidebar,
        showToast,
        removeToast,
        openModal,
        closeModal,
        isModalOpen,
        getModalData
    };
});