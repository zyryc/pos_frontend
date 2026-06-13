<template>
  <Modal v-model="show" title="Select Customer" size="md">
    <div class="space-y-4">
      <!-- Search -->
      <input
        v-model="searchQuery"
        type="text"
        placeholder="Search by name or phone..."
        class="input"
        @input="debouncedSearch"
      />

      <!-- Customer List -->
      <div class="max-h-96 overflow-y-auto space-y-2">
        <div
          v-for="customer in customers"
          :key="customer.id"
          @click="selectCustomer(customer)"
          class="p-3 border rounded-lg cursor-pointer hover:border-primary-500 hover:bg-primary-50 transition-colors"
        >
          <div class="font-medium">{{ customer.first_name }} {{ customer.last_name }}</div>
          <div class="text-sm text-gray-500">{{ customer.phone }}</div>
          <div class="text-xs text-gray-400 mt-1">
            Total Spent: {{ formatters.currency(customer.total_spent) }}
          </div>
        </div>

        <div v-if="customers.length === 0" class="text-center py-8 text-gray-500">
          No customers found
        </div>
      </div>

      <!-- Quick Add -->
      <button @click="showAddCustomer = true" class="w-full btn btn-secondary">
        + Add New Customer
      </button>
    </div>

    <template #footer>
      <div class="flex justify-end gap-3">
        <button @click="show = false" class="btn btn-secondary">
          Cancel
        </button>
        <button @click="selectCustomer(null)" class="btn btn-primary">
          Continue Without Customer
        </button>
      </div>
    </template>
  </Modal>

  <!-- Add Customer Modal -->
  <Modal v-model="showAddCustomer" title="Add New Customer" size="md">
    <form @submit.prevent="addCustomer" class="space-y-4">
      <div class="grid grid-cols-2 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">First Name</label>
          <input v-model="newCustomer.first_name" type="text" required class="input" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Last Name</label>
          <input v-model="newCustomer.last_name" type="text" required class="input" />
        </div>
      </div>
      
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Phone</label>
        <input v-model="newCustomer.phone" type="tel" required class="input" />
      </div>
      
      <div>
        <label class="block text-sm font-medium text-gray-700 mb-1">Email (Optional)</label>
        <input v-model="newCustomer.email" type="email" class="input" />
      </div>
    </form>

    <template #footer>
      <div class="flex justify-end gap-3">
        <button @click="showAddCustomer = false" class="btn btn-secondary">
          Cancel
        </button>
        <button @click="addCustomer" class="btn btn-primary">
          Add Customer
        </button>
      </div>
    </template>
  </Modal>
</template>

<script setup>
import { ref, computed } from 'vue';
import { customersService } from '@/services/customers.service';
import { useToast } from '@/composables/useToast';
import { formatters } from '@/utils/formatters';
import { helpers } from '@/utils/helpers';
import Modal from '@/components/common/Modal.vue';

const props = defineProps({
  modelValue: Boolean
});

const emit = defineEmits(['update:modelValue', 'selected']);

const show = computed({
  get: () => props.modelValue,
  set: (value) => emit('update:modelValue', value)
});

const { success, error } = useToast();
const customers = ref([]);
const searchQuery = ref('');
const showAddCustomer = ref(false);
const newCustomer = ref({
  first_name: '',
  last_name: '',
  phone: '',
  email: ''
});

const debouncedSearch = helpers.debounce(searchCustomers, 300);

async function searchCustomers() {
  try {
    const response = await customersService.getCustomers({
      search: searchQuery.value,
      limit: 50
    });
    customers.value = response.data;
  } catch (err) {
    error('Failed to load customers');
  }
}

function selectCustomer(customer) {
  emit('selected', customer);
  show.value = false;
}

async function addCustomer() {
  try {
    const response = await customersService.createCustomer(newCustomer.value);
    success('Customer added successfully');
    customers.value.unshift(response.data);
    showAddCustomer.value = false;
    newCustomer.value = { first_name: '', last_name: '', phone: '', email: '' };
  } catch (err) {
    error('Failed to add customer');
  }
}

// Load customers when modal opens
watch(show, (newVal) => {
  if (newVal) {
    searchCustomers();
  }
});
</script>
