<template>
  <Modal v-model="show" title="Apply Discount" size="sm">
    <div class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          Discount Type
        </label>
        <div class="grid grid-cols-2 gap-3">
          <button
            @click="discountType = 'percentage'"
            :class="[
              'p-3 border-2 rounded-lg font-medium transition-colors',
              discountType === 'percentage'
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-300'
            ]"
          >
            Percentage (%)
          </button>
          <button
            @click="discountType = 'fixed'"
            :class="[
              'p-3 border-2 rounded-lg font-medium transition-colors',
              discountType === 'fixed'
                ? 'border-primary-500 bg-primary-50'
                : 'border-gray-300'
            ]"
          >
            Fixed Amount
          </button>
        </div>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-2">
          {{ discountType === 'percentage' ? 'Percentage (%)' : 'Amount (KES)' }}
        </label>
        <input
          v-model.number="discountValue"
          type="number"
          step="0.01"
          min="0"
          :max="discountType === 'percentage' ? 100 : cartStore.subtotal"
          class="input text-2xl text-center"
          placeholder="0"
        />
      </div>

      <div class="bg-gray-50 rounded-lg p-4">
        <div class="flex justify-between mb-2">
          <span class="text-gray-600">Subtotal</span>
          <span class="font-medium">{{ formatters.currency(cartStore.subtotal) }}</span>
        </div>
        <div class="flex justify-between mb-2">
          <span class="text-gray-600">Discount</span>
          <span class="font-medium text-red-600">-{{ formatters.currency(discountAmount) }}</span>
        </div>
        <div class="border-t pt-2 flex justify-between">
          <span class="font-semibold">New Total</span>
          <span class="font-bold text-primary-600">{{ formatters.currency(newTotal) }}</span>
        </div>
      </div>
    </div>

    <template #footer>
      <div class="flex justify-end gap-3">
        <button @click="show = false" class="btn btn-secondary">
          Cancel
        </button>
        <button @click="applyDiscount" class="btn btn-primary">
          Apply Discount
        </button>
      </div>
    </template>
  </Modal>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useCartStore } from '@/stores/cart';
import { formatters } from '@/utils/formatters';
import { helpers } from '@/utils/helpers';
import Modal from '@/components/common/Modal.vue';

const props = defineProps({
  modelValue: Boolean
});

const emit = defineEmits(['update:modelValue', 'applied']);

const show = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
});

const cartStore = useCartStore();
const discountType = ref('percentage');
const discountValue = ref(0);

const discountAmount = computed(() => {
  return helpers.calculateDiscount(cartStore.subtotal, discountValue.value, discountType.value);
});

const newTotal = computed(() => {
  return cartStore.subtotal - discountAmount.value + cartStore.taxAmount;
});

function applyDiscount() {
  emit('applied', {
    type: discountType.value,
    value: discountValue.value
  });
  show.value = false;
}
</script>