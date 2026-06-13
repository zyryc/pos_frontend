import { ref, onMounted, onUnmounted } from 'vue';

export function useBarcode(onScan) {
    const barcode = ref('');
    const isScanning = ref(false);
    let scanTimeout = null;

    const handleKeyPress = (event) => {
        // Ignore if user is typing in an input field
        if (event.target.tagName === 'INPUT' || event.target.tagName === 'TEXTAREA') {
            return;
        }

        // Enter key triggers scan completion
        if (event.key === 'Enter') {
            if (barcode.value.length > 0) {
                isScanning.value = false;
                onScan(barcode.value);
                barcode.value = '';
                clearTimeout(scanTimeout);
            }
            return;
        }

        // Build barcode string
        if (event.key.length === 1) {
            isScanning.value = true;
            barcode.value += event.key;

            // Auto-complete after 100ms of no input
            clearTimeout(scanTimeout);
            scanTimeout = setTimeout(() => {
                if (barcode.value.length > 0) {
                    isScanning.value = false;
                    onScan(barcode.value);
                    barcode.value = '';
                }
            }, 100);
        }
    };

    onMounted(() => {
        window.addEventListener('keypress', handleKeyPress);
    });

    onUnmounted(() => {
        window.removeEventListener('keypress', handleKeyPress);
        clearTimeout(scanTimeout);
    });

    return {
        barcode,
        isScanning
    };
}
