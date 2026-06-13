export const formatters = {
    // Format currency
    currency(value, currency = 'KES') {
        return new Intl.NumberFormat('en-KE', {
            style: 'currency',
            currency: currency
        }).format(value);
    },

    // Format number
    number(value, decimals = 0) {
        return new Intl.NumberFormat('en-KE', {
            minimumFractionDigits: decimals,
            maximumFractionDigits: decimals
        }).format(value);
    },

    // Format date
    date(value, format = 'short') {
        const options = {
            short: { year: 'numeric', month: 'short', day: 'numeric' },
            long: { year: 'numeric', month: 'long', day: 'numeric' },
            time: { hour: '2-digit', minute: '2-digit' },
            datetime: {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            }
        };

        return new Intl.DateTimeFormat('en-KE', options[format] || options.short)
            .format(new Date(value));
    },

    // Format phone number
    phone(value) {
        if (!value) return '';
        const cleaned = value.toString().replace(/\D/g, '');

        if (cleaned.startsWith('254')) {
            return `+254 ${cleaned.slice(3, 6)} ${cleaned.slice(6, 9)} ${cleaned.slice(9)}`;
        }

        if (cleaned.startsWith('0')) {
            return `0${cleaned.slice(1, 4)} ${cleaned.slice(4, 7)} ${cleaned.slice(7)}`;
        }

        return value;
    },

    // Truncate text
    truncate(value, length = 50) {
        if (!value) return '';
        return value.length > length ? value.substring(0, length) + '...' : value;
    },

    // Format percentage
    percentage(value, decimals = 2) {
        return `${(value * 100).toFixed(decimals)}%`;
    },

    // Capitalize first letter
    capitalize(value) {
        if (!value) return '';
        return value.charAt(0).toUpperCase() + value.slice(1);
    },

    // Format file size
    fileSize(bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    }
};
