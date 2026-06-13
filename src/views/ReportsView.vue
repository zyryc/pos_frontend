<template>
  <AppLayout>
    <h1 class="text-2xl font-bold text-gray-900 mb-6">Reports & Analytics</h1>

    <!-- Date Range Filter -->
    <div class="card mb-6">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">From Date</label>
          <input v-model="dateRange.from" type="date" class="input" />
        </div>
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">To Date</label>
          <input v-model="dateRange.to" type="date" class="input" />
        </div>
        <div class="flex items-end">
          <button class="btn btn-primary w-full">Generate Report</button>
        </div>
        <div class="flex items-end">
          <button class="btn btn-secondary w-full">Export CSV</button>
        </div>
      </div>
    </div>

    <!-- Report Tabs -->
    <div class="card">
      <div class="border-b border-gray-200 mb-6">
        <nav class="flex space-x-8">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            @click="activeTab = tab.id"
            :class="[
              'py-4 px-1 border-b-2 font-medium text-sm transition-colors',
              activeTab === tab.id
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700'
            ]"
          >
            {{ tab.name }}
          </button>
        </nav>
      </div>

      <!-- Sales Report -->
      <div v-if="activeTab === 'sales'" class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div class="border rounded-lg p-4">
            <p class="text-sm text-gray-600">Total Revenue</p>
            <p class="text-2xl font-bold">{{ formatters.currency(1250000) }}</p>
            <p class="text-xs text-green-600 mt-1">+15.3% vs last period</p>
          </div>
          <div class="border rounded-lg p-4">
            <p class="text-sm text-gray-600">Total Transactions</p>
            <p class="text-2xl font-bold">425</p>
            <p class="text-xs text-green-600 mt-1">+8.2% vs last period</p>
          </div>
          <div class="border rounded-lg p-4">
            <p class="text-sm text-gray-600">Average Sale</p>
            <p class="text-2xl font-bold">{{ formatters.currency(2941) }}</p>
            <p class="text-xs text-red-600 mt-1">-2.1% vs last period</p>
          </div>
        </div>

        <div class="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
          📊 Sales Chart (Add Chart.js)
        </div>
      </div>

      <!-- Product Performance -->
      <div v-if="activeTab === 'products'">
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Product</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Qty Sold</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Revenue</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Profit</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Margin</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="i in 10" :key="i">
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">Product {{ i }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm">{{ 100 - i * 5 }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm">{{ formatters.currency(50000 * i) }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-green-600">{{ formatters.currency(15000 * i) }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm">30%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Inventory Report -->
      <div v-if="activeTab === 'inventory'">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          <div class="border rounded-lg p-4">
            <p class="text-sm text-gray-600">Total Value</p>
            <p class="text-2xl font-bold">{{ formatters.currency(850000) }}</p>
          </div>
          <div class="border rounded-lg p-4">
            <p class="text-sm text-gray-600">Items in Stock</p>
            <p class="text-2xl font-bold">1,245</p>
          </div>
          <div class="border rounded-lg p-4">
            <p class="text-sm text-gray-600">Stock Turnover</p>
            <p class="text-2xl font-bold">6.5x</p>
          </div>
        </div>
      </div>

      <!-- Cashier Performance -->
      <div v-if="activeTab === 'cashiers'">
        <div class="overflow-x-auto">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Cashier</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Transactions</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total Sales</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Avg. Sale</th>
                <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Hours</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-200">
              <tr v-for="i in 5" :key="i">
                <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">Cashier {{ i }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm">{{ 80 + i * 10 }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm">{{ formatters.currency(200000 + i * 50000) }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm">{{ formatters.currency(2500 + i * 200) }}</td>
                <td class="px-6 py-4 whitespace-nowrap text-sm">{{ 40 + i * 2 }}h</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref } from 'vue';
import { formatters } from '@/utils/formatters';
import AppLayout from '@/components/common/AppLayout.vue';

const activeTab = ref('sales');
const dateRange = ref({
  from: new Date().toISOString().split('T')[0],
  to: new Date().toISOString().split('T')[0]
});

const tabs = [
  { id: 'sales', name: 'Sales Report' },
  { id: 'products', name: 'Product Performance' },
  { id: 'inventory', name: 'Inventory Report' },
  { id: 'cashiers', name: 'Cashier Performance' }
];
</script>