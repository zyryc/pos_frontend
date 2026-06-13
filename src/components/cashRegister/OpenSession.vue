<template>
  <Modal v-model="show" title="Open Cash Register Session" size="md">
    <form @submit.prevent="openSession" class="space-y-4">
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Select Cash Register *
        </label>
        <select v-model="form.cash_register_id" required class="input">
          <option value="">Choose a register...</option>
          <option v-for="register in cashRegisterStore.cashRegisters" :key="register.id" :value="register.id">
            {{ register.name }} ({{ register.register_number }})
          </option>
        </select>
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Opening Amount (Cash Float) *
        </label>
        <input
          v-model.number="form.opening_amount"
          type="number"
          step="0.01"
          min="0"
          required
          class="input text-2xl text-center"
          placeholder="5000.00"
        />
      </div>

      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">
          Notes (Optional)
        </label>
        <textarea
          v-model="form.notes"
          rows="2"
          class="input"
          placeholder="Any notes about this session..."
        ></textarea>
      </div>
    </form>

    <template #footer>
      <div class="flex justify-end gap-3">
        <button @click="show = false" class="btn btn-secondary">
          Cancel
        </button>
        <button @click="openSession" :disabled="isLoading" class="btn btn-success">
          <LoadingSpinner v-if="isLoading" size="sm" color="white" :centered="false" />
          <span v-else>Open Session</span>
        </button>
      </div>
    </template>
  </Modal>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { useCashRegisterStore } from '@/stores/cashRegister';
import { useToast } from '@/composables/useToast';
import Modal from '@/components/common/Modal.vue';
import LoadingSpinner from '@/components/common/LoadingSpinner.vue';

const props = defineProps({
  modelValue: Boolean
});

const emit = defineEmits(['update:modelValue', 'opened']);

const show = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
});

const cashRegisterStore = useCashRegisterStore();
const { success, error } = useToast();

const form = ref({
  cash_register_id: '',
  opening_amount: 5000,
  notes: ''
});
const isLoading = ref(false);

async function openSession() {
  if (!form.value.cash_register_id) {
    error('Please select a cash register');
    return;
  }

  isLoading.value = true;
  try {
    await cashRegisterStore.openSession(form.value);
    success('Session opened successfully');
    emit('opened');
    show.value = false;
    form.value = { cash_register_id: '', opening_amount: 5000, notes: '' };
  } catch (err) {
    error(err.response?.data?.message || 'Failed to open session');
  } finally {
    isLoading.value = false;
  }
}

onMounted(async () => {
  await cashRegisterStore.fetchCashRegisters();
});
</script>