<template>
  <Modal
    v-model="show"
    title="Process Payment"
    size="lg"
    :close-on-backdrop="false"
  >
    <div class="space-y-6">
      <!-- Cart Summary -->
      <div class="bg-gray-50 rounded-lg p-4">
        <div class="flex justify-between items-center mb-2">
          <span class="text-gray-600">Total Amount</span>
          <span class="text-3xl font-bold text-primary-600">
            {{ formatters.currency(cartStore.total) }}
          </span>
        </div>
        <div class="text-sm text-gray-500">
          {{ cartStore.itemCount }} items
        </div>
      </div>

      <!-- Payment Methods -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Payment Method
        </label>
        <div class="grid grid-cols-3 gap-3">
          <button
            v-for="method in PAYMENT_METHODS"
            :key="method.value"
            @click="addPaymentMethod(method.value)"
            class="border-2 rounded-lg p-4 text-center hover:border-primary-500 transition-colors"
          >
            <div class="text-3xl mb-2">{{ method.icon }}</div>
            <div class="text-sm font-medium">{{ method.label }}</div>
          </button>
        </div>
      </div>

      <!-- Payment Entries -->
      <div v-if="payments.length > 0" class="space-y-3">
        <label class="block text-sm font-medium text-gray-700">
          Payment Details
        </label>
        <div
          v-for="(payment, index) in payments"
          :key="index"
          class="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
        >
          <div class="flex-1">
            <div class="text-sm font-medium">{{ getPaymentLabel(payment.payment_method) }}</div>
            <input
              v-model.number="payment.amount"
              type="number"
              step="0.01"
              placeholder="Amount"
              class="input mt-1"
            />
            
            <!-- Additional fields based on payment method -->
            <input
              v-if="payment.payment_method === 'mpesa'"
              v-model="payment.mpesa_receipt"
              type="text"
              placeholder="M-Pesa Receipt Number"
              class="input mt-2"
            />
            
            <input
              v-if="payment.payment_method === 'card'"
              v-model="payment.card_last_four"
              type="text"
              maxlength="4"
              placeholder="Last 4 digits"
              class="input mt-2"
            />
          </div>
          
          <button
            @click="removePayment(index)"
            class="text-red-600 hover:text-red-700"
          >
            <TrashIcon class="w-5 h-5" />
          </button>
        </div>
      </div>

      <!-- Payment Summary -->
      <div class="border-t pt-4 space-y-2">
        <div class="flex justify-between text-sm">
          <span class="text-gray-600">Total</span>
          <span class="font-medium">{{ formatters.currency(cartStore.total) }}</span>
        </div>
        <div class="flex justify-between text-sm">
          <span class="text-gray-600">Paid</span>
          <span class="font-medium">{{ formatters.currency(totalPaid) }}</span>
        </div>
        <div class="flex justify-between text-lg font-semibold">
          <span :class="remaining > 0 ? 'text-red-600' : 'text-green-600'">
            {{ remaining > 0 ? 'Remaining' : 'Change' }}
          </span>
          <span :class="remaining > 0 ? 'text-red-600' : 'text-green-600'">
            {{ formatters.currency(Math.abs(remaining)) }}
          </span>
        </div>
      </div>

      <!-- Notes -->
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Notes (Optional)
        </label>
        <textarea
          v-model="notes"
          rows="2"
          class="input"
          placeholder="Add any notes about this sale..."
        ></textarea>
      </div>
    </div>

    <template #footer>
      <div class="flex justify-end gap-3">
        <button @click="cancel" class="btn btn-secondary">
          Cancel
        </button>
        <button
          @click="completeSale"
          :disabled="remaining > 0 || isProcessing"
          class="btn btn-success"
        >
          <LoadingSpinner v-if="isProcessing" size="sm" color="white" :centered="false" />
          <span v-else>Complete Sale</span>
        </button>
      </div>
    </template>
  </Modal>
</template>

<script setup>
import { ref, computed, watch } from 'vue';
import { useCartStore } from '@/stores/cart';
import { useSalesStore } from '@/stores/sales';
import { useCashRegisterStore } from '@/stores/cashRegister';
import { useToast } from '@/composables/useToast';
import { formatters } from '@/utils/formatters';
import { PAYMENT_METHODS } from '@/utils/constants';
import Modal from '@/components/common/Modal.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';
import { TrashIcon } from '@heroicons/vue/24/outline';

const props = defineProps({
  modelValue: Boolean
});

const emit = defineEmits(['update:modelValue', 'completed']);

const cartStore = useCartStore();
const salesStore = useSalesStore();
const cashRegisterStore = useCashRegisterStore();
const { error } = useToast();

const show = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
});

const payments = ref([]);
const notes = ref('');
const isProcessing = ref(false);

const totalPaid = computed(() => {
  return payments.value.reduce((sum, p) => sum + (parseFloat(p.amount) || 0), 0);
});

const remaining = computed(() => {
  return cartStore.total - totalPaid.value;
});

function addPaymentMethod(method) {
  // Auto-fill amount if first payment
  const amount = payments.value.length === 0 ? cartStore.total : 0;
  
  payments.value.push({
    payment_method: method,
    amount: amount,
    reference_number: '',
    mpesa_receipt: '',
    card_last_four: '',
    card_type: ''
  });
}

function removePayment(index) {
  payments.value.splice(index, 1);
}

function getPaymentLabel(method) {
  return PAYMENT_METHODS.find(m => m.value === method)?.label || method;
}

async function completeSale() {
  if (remaining.value > 0) {
    error('Payment amount is less than total');
    return;
  }

  if (payments.value.length === 0) {
    error('Please add at least one payment method');
    return;
  }

  isProcessing.value = true;

  try {
    const saleData = cartStore.getSaleData(
      payments.value,
      cashRegisterStore.sessionId
    );
    
    saleData.notes = notes.value;

    const response = await salesStore.createSale(saleData);
    
    emit('completed', response.data);
    resetForm();
  } catch (err) {
    error(err.response?.data?.message || 'Failed to process sale');
  } finally {
    isProcessing.value = false;
  }
}

function cancel() {
  show.value = false;
  resetForm();
}

function resetForm() {
  payments.value = [];
  notes.value = '';
}

// Auto-add cash payment when modal opens
watch(show, (newVal) => {
  if (newVal && payments.value.length === 0) {
    addPaymentMethod('cash');
  }
});
</script>

