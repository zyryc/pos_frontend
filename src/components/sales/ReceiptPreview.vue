<template>
  <Modal v-model="show" title="Sale Receipt" size="md">
    <div id="receipt-content" class="print-content bg-white p-6">
      <div class="text-center mb-6">
        <h2 class="text-2xl font-bold">{{ organizationName }}</h2>
        <p class="text-sm text-gray-600">{{ branchAddress }}</p>
        <p class="text-sm text-gray-600">Tel: {{ branchPhone }}</p>
      </div>

      <div class="border-t border-b border-gray-300 py-4 mb-4">
        <div class="flex justify-between text-sm mb-1">
          <span>Receipt #:</span>
          <span class="font-medium">{{ sale?.receipt_number }}</span>
        </div>
        <div class="flex justify-between text-sm mb-1">
          <span>Date:</span>
          <span>{{ formatters.date(sale?.sale_date, 'datetime') }}</span>
        </div>
        <div class="flex justify-between text-sm mb-1">
          <span>Cashier:</span>
          <span>{{ sale?.cashier?.username }}</span>
        </div>
        <div v-if="sale?.customer" class="flex justify-between text-sm">
          <span>Customer:</span>
          <span>{{ sale.customer.first_name }} {{ sale.customer.last_name }}</span>
        </div>
      </div>

      <table class="w-full mb-4">
        <thead class="border-b border-gray-300">
          <tr class="text-sm">
            <th class="text-left py-2">Item</th>
            <th class="text-right py-2">Qty</th>
            <th class="text-right py-2">Price</th>
            <th class="text-right py-2">Total</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="item in sale?.items" :key="item.id" class="text-sm border-b border-gray-200">
            <td class="py-2">{{ item.product_name }}</td>
            <td class="text-right">{{ item.quantity }}</td>
            <td class="text-right">{{ formatters.currency(item.unit_price) }}</td>
            <td class="text-right font-medium">{{ formatters.currency(item.line_total) }}</td>
          </tr>
        </tbody>
      </table>

      <div class="border-t border-gray-300 pt-4 space-y-2">
        <div class="flex justify-between text-sm">
          <span>Subtotal:</span>
          <span>{{ formatters.currency(sale?.subtotal) }}</span>
        </div>
        <div v-if="sale?.discount_amount > 0" class="flex justify-between text-sm text-red-600">
          <span>Discount:</span>
          <span>-{{ formatters.currency(sale?.discount_amount) }}</span>
        </div>
        <div class="flex justify-between text-sm">
          <span>Tax (16%):</span>
          <span>{{ formatters.currency(sale?.tax_amount) }}</span>
        </div>
        <div class="flex justify-between text-lg font-bold border-t border-gray-300 pt-2">
          <span>TOTAL:</span>
          <span>{{ formatters.currency(sale?.total) }}</span>
        </div>
        <div class="flex justify-between text-sm">
          <span>Paid:</span>
          <span>{{ formatters.currency(sale?.amount_paid) }}</span>
        </div>
        <div v-if="sale?.change_amount > 0" class="flex justify-between text-sm font-medium">
          <span>Change:</span>
          <span>{{ formatters.currency(sale?.change_amount) }}</span>
        </div>
      </div>

      <div class="text-center mt-6 pt-4 border-t border-gray-300">
        <p class="text-sm">Thank you for your business!</p>
        <p class="text-xs text-gray-500 mt-2">{{ sale?.transaction_id }}</p>
      </div>
    </div>

    <template #footer>
      <div class="flex justify-end gap-3">
        <button @click="printReceipt" class="btn btn-primary">
          Print Receipt
        </button>
        <button @click="show = false" class="btn btn-secondary">
          Close
        </button>
      </div>
    </template>
  </Modal>
</template>

<script setup>
import { computed } from 'vue';
import { formatters } from '@/utils/formatters';
import { helpers } from '@/utils/helpers';
import Modal from '@/components/common/Modal.vue';

const props = defineProps({
  modelValue: Boolean,
  sale: Object
});

const emit = defineEmits(['update:modelValue']);

const show = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
});

const organizationName = 'Your Store Name';
const branchAddress = '123 Main Street, Nairobi';
const branchPhone = '+254 712 345 678';

function printReceipt() {
  window.print();
}
</script>