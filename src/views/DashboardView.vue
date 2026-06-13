<template>
  <AppLayout>
    <div class="mb-6">
      <h1 class="text-2xl font-bold text-gray-900">Dashboard</h1>
      <p class="text-gray-600">Welcome back, {{ authStore.userName }}!</p>
    </div>

    <!-- Stats Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Today's Sales</p>
            <p class="text-2xl font-bold text-gray-900">
              {{ formatters.currency(stats.todaySales) }}
            </p>
            <p class="text-xs text-green-600 mt-1">+12.5% from yesterday</p>
          </div>
          <div class="p-3 bg-green-100 rounded-lg">
            <CurrencyDollarIcon class="w-8 h-8 text-green-600" />
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Transactions</p>
            <p class="text-2xl font-bold text-gray-900">{{ stats.transactions }}</p>
            <p class="text-xs text-blue-600 mt-1">{{ stats.customers }} customers</p>
          </div>
          <div class="p-3 bg-blue-100 rounded-lg">
            <ShoppingCartIcon class="w-8 h-8 text-blue-600" />
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Low Stock Items</p>
            <p class="text-2xl font-bold text-gray-900">{{ stats.lowStock }}</p>
            <p class="text-xs text-orange-600 mt-1">Needs attention</p>
          </div>
          <div class="p-3 bg-orange-100 rounded-lg">
            <ExclamationTriangleIcon class="w-8 h-8 text-orange-600" />
          </div>
        </div>
      </div>

      <div class="card">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-gray-600">Active Users</p>
            <p class="text-2xl font-bold text-gray-900">{{ stats.activeUsers }}</p>
            <p class="text-xs text-purple-600 mt-1">Currently online</p>
          </div>
          <div class="p-3 bg-purple-100 rounded-lg">
            <UsersIcon class="w-8 h-8 text-purple-600" />
          </div>
        </div>
      </div>
    </div>

    <!-- Charts Row -->
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <div class="card">
        <h3 class="text-lg font-semibold mb-4">Sales Overview (Last 7 Days)</h3>
        <div class="h-64 flex items-center justify-center text-gray-400">
          📊 Chart Coming Soon (Use Chart.js)
        </div>
      </div>

      <div class="card">
        <h3 class="text-lg font-semibold mb-4">Top Products</h3>
        <div class="space-y-3">
          <div v-for="i in 5" :key="i" class="flex items-center justify-between py-2 border-b">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-gray-200 rounded"></div>
              <div>
                <p class="font-medium">Product {{ i }}</p>
                <p class="text-xs text-gray-500">{{ 100 - i * 10 }} sold</p>
              </div>
            </div>
            <span class="font-semibold">{{ formatters.currency(5000 * i) }}</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Recent Activity -->
    <div class="card">
      <h3 class="text-lg font-semibold mb-4">Recent Sales</h3>
      <div class="overflow-x-auto">
        <table class="min-w-full divide-y divide-gray-200">
          <thead class="bg-gray-50">
            <tr>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Receipt</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Customer</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Items</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              <th class="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Time</th>
            </tr>
          </thead>
          <tbody class="bg-white divide-y divide-gray-200">
            <tr v-for="i in 5" :key="i">
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">RCP-2024-{{ 1000 + i }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">Customer {{ i }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm">{{ i + 2 }}</td>
              <td class="px-6 py-4 whitespace-nowrap text-sm font-medium">{{ formatters.currency(Math.random() * 10000) }}</td>
              <td class="px-6 py-4 whitespace-nowrap">
                <span class="badge badge-success">Completed</span>
              </td>
              <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{{ i }} min ago</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </AppLayout>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useAuthStore } from '@/stores/auth';
import { formatters } from '@/utils/formatters';
import AppLayout from '@/components/common/AppLayout.vue';
import {
  CurrencyDollarIcon,
  ShoppingCartIcon,
  ExclamationTriangleIcon,
  UsersIcon
} from '@heroicons/vue/24/outline';

const authStore = useAuthStore();

const stats = ref({
  todaySales: 125450,
  transactions: 48,
  customers: 35,
  lowStock: 12,
  activeUsers: 5
});

onMounted(async () => {
  // Load dashboard data
  // await dashboardService.getStats();
});
</script>
