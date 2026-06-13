import { defineStore } from 'pinia';
import { ref, computed } from 'vue';
import { helpers } from '@/utils/helpers';

export const useCartStore = defineStore('cart', () => {
    // State
    const items = ref([]);
    const customer = ref(null);
    const discount = ref({ type: 'percentage', value: 0 });
    const notes = ref('');

    // Getters
    const itemCount = computed(() => {
        return items.value.reduce((sum, item) => sum + item.quantity, 0);
    });

    const subtotal = computed(() => {
        return items.value.reduce((sum, item) => {
            const itemDiscount = helpers.calculateDiscount(
                item.unit_price * item.quantity,
                item.discount_percentage || 0,
                'percentage'
            );
            return sum + (item.unit_price * item.quantity - itemDiscount);
        }, 0);
    });

    const discountAmount = computed(() => {
        return helpers.calculateDiscount(subtotal.value, discount.value.value, discount.value.type);
    });

    const taxAmount = computed(() => {
        const afterDiscount = subtotal.value - discountAmount.value;
        return items.value.reduce((sum, item) => {
            if (item.is_taxable) {
                const itemTotal = (item.unit_price * item.quantity) / subtotal.value * afterDiscount;
                return sum + (itemTotal * (item.tax_rate || 0.16));
            }
            return sum;
        }, 0);
    });

    const total = computed(() => {
        return subtotal.value - discountAmount.value + taxAmount.value;
    });

    // Actions
    function addItem(product, quantity = 1) {
        const existingItem = items.value.find(item => item.product_id === product.id);

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            items.value.push({
                product_id: product.id,
                product_name: product.name,
                sku: product.sku,
                barcode: product.barcode,
                quantity: quantity,
                unit_price: product.selling_price,
                cost_price: product.cost_price,
                tax_rate: product.tax_rate,
                is_taxable: product.is_taxable,
                discount_percentage: 0,
                image_url: product.image_url
            });
        }
    }

    function removeItem(productId) {
        const index = items.value.findIndex(item => item.product_id === productId);
        if (index > -1) {
            items.value.splice(index, 1);
        }
    }

    function updateItemQuantity(productId, quantity) {
        const item = items.value.find(item => item.product_id === productId);
        if (item) {
            if (quantity <= 0) {
                removeItem(productId);
            } else {
                item.quantity = quantity;
            }
        }
    }

    function updateItemDiscount(productId, discountPercentage) {
        const item = items.value.find(item => item.product_id === productId);
        if (item) {
            item.discount_percentage = discountPercentage;
        }
    }

    function updateItemPrice(productId, price) {
        const item = items.value.find(item => item.product_id === productId);
        if (item) {
            item.unit_price = price;
        }
    }

    function setCustomer(customerData) {
        customer.value = customerData;
    }

    function setDiscount(type, value) {
        discount.value = { type, value };
    }

    function setNotes(text) {
        notes.value = text;
    }

    function clearCart() {
        items.value = [];
        customer.value = null;
        discount.value = { type: 'percentage', value: 0 };
        notes.value = '';
    }

    function getSaleData(payments, sessionId) {
        return {
            customer_id: customer.value?.id || null,
            cash_register_session_id: sessionId,
            items: items.value.map(item => ({
                product_id: item.product_id,
                quantity: item.quantity,
                unit_price: item.unit_price,
                discount_percentage: item.discount_percentage || 0
            })),
            discount_amount: discount.value.type === 'fixed' ? discount.value.value : 0,
            discount_percentage: discount.value.type === 'percentage' ? discount.value.value : 0,
            payments: payments,
            notes: notes.value
        };
    }

    return {
        items,
        customer,
        discount,
        notes,
        itemCount,
        subtotal,
        discountAmount,
        taxAmount,
        total,
        addItem,
        removeItem,
        updateItemQuantity,
        updateItemDiscount,
        updateItemPrice,
        setCustomer,
        setDiscount,
        setNotes,
        clearCart,
        getSaleData
    };
});