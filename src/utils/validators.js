export const validators = {
    required(value) {
        return !!value || 'This field is required';
    },

    email(value) {
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return pattern.test(value) || 'Invalid email address';
    },

    phone(value) {
        const pattern = /^(?:254|\+254|0)?([71]\d{8})$/;
        return pattern.test(value) || 'Invalid phone number';
    },

    minLength(min) {
        return (value) => {
            return (value && value.length >= min) || `Minimum ${min} characters required`;
        };
    },

    maxLength(max) {
        return (value) => {
            return (!value || value.length <= max) || `Maximum ${max} characters allowed`;
        };
    },

    numeric(value) {
        return !isNaN(value) || 'Must be a number';
    },

    positive(value) {
        return (parseFloat(value) > 0) || 'Must be a positive number';
    },

    minValue(min) {
        return (value) => {
            return (parseFloat(value) >= min) || `Minimum value is ${min}`;
        };
    },

    maxValue(max) {
        return (value) => {
            return (parseFloat(value) <= max) || `Maximum value is ${max}`;
        };
    }
};
