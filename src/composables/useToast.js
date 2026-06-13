import { useUIStore } from '@/stores/ui';

export function useToast() {
    const uiStore = useUIStore();

    function showToast(type, message, duration = 3000) {
        uiStore.showToast(type, message, duration);
    }

    function success(message, duration) {
        showToast('success', message, duration);
    }

    function error(message, duration) {
        showToast('error', message, duration);
    }

    function warning(message, duration) {
        showToast('warning', message, duration);
    }

    function info(message, duration) {
        showToast('info', message, duration);
    }

    return {
        showToast,
        success,
        error,
        warning,
        info
    };
}