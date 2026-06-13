<template>
  <AppLayout>
    <div class="flex justify-between items-center mb-6">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Inventory Management</h1>
        <p class="text-gray-600">Track and manage stock levels</p>
      </div>
      <button @click="showAdjustModal = true" class="btn btn-primary">
        Adjust Stock
      </button>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
      <div class="card">
        <p class="text-sm text-gray-600">Total Inventory Value</p>
        <p class="text-2xl font-bold">{{ formatters.currency(850000) }}</p>
      </div>
      <div class="card">
        <p class="text-sm text-gray-600">Low Stock Items</p>
        <p class="text-2xl font-bold text-orange-600">12</p>
      </div>
      <div class="card">
        <p class="text-sm text-gray-600">Out of Stock</p>
        <p class="text-2xl font-bold text-red-600">3</p>
      </div>
    </div>

    <!-- Inventory Table -->
    <div class="card">
      <div class="mb-4">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search inventory..."
          class="input max-w-md"
        />
      </div>

      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">SKU</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">On Hand</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Reserved</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Available</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Value</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="i in 10" :key="i">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">Product {{ i }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">SKU-{{ 1000 + i }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">{{ 100 - i * 5 }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">{{ i * 2 }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">{{ 100 - i * 7 }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">{{ formatters.currency(50000 + i * 1000) }}</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span :class="i > 7 ? 'badge badge-danger' : i > 5 ? 'badge badge-warning' : 'badge badge-success'">
                  {{ i > 7 ? 'Low Stock' : i > 5 ? 'Warning' : 'Good' }}
                </span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <button class="text-primary-600 hover:text-primary-900">Adjust</button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref } from 'vue';
import { formatters } from '@/utils/formatters';
import AppLayout from '@/components/common/AppLayout.vue';

const searchQuery = ref('');
const showAdjustModal = ref(false);
</script>