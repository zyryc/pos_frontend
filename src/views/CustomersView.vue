<template>
  <AppLayout>
    <div class="flex justify-between items-center mb-6">
      <div>
        <h1 class="text-2xl font-bold text-gray-900">Customers</h1>
        <p class="text-gray-600">Manage your customer database</p>
      </div>
      <button @click="showAddModal = true" class="btn btn-primary">
        <PlusIcon class="w-5 h-5 mr-2" />
        Add Customer
      </button>
    </div>

    <!-- Stats -->
    <div class="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
      <div class="card">
        <p class="text-sm text-gray-600">Total Customers</p>
        <p class="text-2xl font-bold">1,234</p>
      </div>
      <div class="card">
        <p class="text-sm text-gray-600">New This Month</p>
        <p class="text-2xl font-bold text-green-600">56</p>
      </div>
      <div class="card">
        <p class="text-sm text-gray-600">Total Revenue</p>
        <p class="text-2xl font-bold">{{ formatters.currency(5600000) }}</p>
      </div>
      <div class="card">
        <p class="text-sm text-gray-600">Avg. Spent</p>
        <p class="text-2xl font-bold">{{ formatters.currency(4537) }}</p>
      </div>
    </div>

    <!-- Search & Filters -->
    <div class="card mb-6">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <input
          v-model="searchQuery"
          type="text"
          placeholder="Search by name, phone, or email..."
          class="input"
        />
        <select v-model="filterGroup" class="input">
          <option value="">All Groups</option>
          <option value="vip">VIP</option>
          <option value="regular">Regular</option>
          <option value="new">New</option>
        </select>
        <button class="btn btn-secondary">
          <MagnifyingGlassIcon class="w-5 h-5 mr-2" />
          Search
        </button>
      </div>
    </div>

    <!-- Customers Table -->
    <div class="card">
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Phone</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Email</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Spent</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Purchases</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Last Visit</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="i in 10" :key="i">
              <td class="px-6 py-4 whitespace-nowrap">
                <div class="flex items-center">
                  <div class="w-10 h-10 flex-shrink-0 bg-primary-100 rounded-full flex items-center justify-center">
                    <span class="text-primary-600 font-medium">C{{ i }}</span>
                  </div>
                  <div class="ml-4">
                    <div class="text-sm font-medium text-gray-900">Customer {{ i }}</div>
                    <div class="text-sm text-gray-500">CUST-{{ 1000 + i }}</div>
                  </div>
                </div>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">+254 712 345 {{ 600 + i }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">customer{{ i }}@email.com</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">
                {{ formatters.currency(10000 * i) }}
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">{{ i * 3 }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ i }} days ago</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">
                <button class="text-primary-600 hover:text-primary-900 mr-3">
                  <EyeIcon class="w-5 h-5" />
                </button>
                <button class="text-gray-600 hover:text-gray-900">
                  <PencilIcon class="w-5 h-5" />
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>

    <!-- Add Customer Modal -->
    <Modal v-model="showAddModal" title="Add New Customer" size="md">
      <form class="space-y-4">
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">First Name *</label>
            <input type="text" required class="input" />
          </div>
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-1">Last Name *</label>
            <input type="text" required class="input" />
          </div>
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
          <input type="tel" required class="input" placeholder="+254 712 345 678" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Email</label>
          <input type="email" class="input" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Address</label>
          <textarea rows="2" class="input"></textarea>
        </div>
      </form>

      <template #footer>
        <div class="flex justify-end gap-3">
          <button @click="showAddModal = false" class="btn btn-secondary">Cancel</button>
          <button class="btn btn-primary">Save Customer</button>
        </div>
      </template>
    </Modal>
  </AppLayout>
</template>

<script setup>
import { ref } from 'vue';
import { formatters } from '@/utils/formatters';
import AppLayout from '@/components/common/AppLayout.vue';
import Modal from '@/components/common/Modal.vue';
import { PlusIcon, MagnifyingGlassIcon, EyeIcon, PencilIcon } from '@heroicons/vue/24/outline';

const searchQuery = ref('');
const filterGroup = ref('');
const showAddModal = ref(false);
</script>